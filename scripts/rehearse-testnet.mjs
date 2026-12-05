import { spawnSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  copyFileSync,
  symlinkSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { contract, rpc, Networks, StrKey } from "@stellar/stellar-sdk";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const source = process.argv[2];
if (!source || !/^[A-Za-z0-9_-]+$/.test(source))
  throw new Error("Usage: node scripts/rehearse-testnet.mjs <identity> [--lifecycle]");
const lifecycle = process.argv.includes("--lifecycle");
const cwd = mkdtempSync(join(tmpdir(), "alien-testnet-rehearsal-"));
const env = {
  ...process.env,
  STELLAR_RPC_URL: "https://soroban-testnet.stellar.org",
  STELLAR_NETWORK_PASSPHRASE: Networks.TESTNET,
};
const ctg = join(root, "node_modules/.bin/ctg");
const logs = [];
function run(command, args, directory = cwd) {
  const label = `${command === process.execPath ? "ctg" : command} ${args.filter((a) => a !== ctg).join(" ")}`;
  console.log(`Running ${label}`);
  const result = spawnSync(command, args, {
    cwd: directory,
    env,
    encoding: "utf8",
    timeout: 240_000,
    maxBuffer: 20_000_000,
  });
  const output = (result.stdout || "") + (result.stderr || "");
  logs.push(`$ ${label}\n${output}`);
  writeFileSync(join(cwd, "rehearsal.log"), logs.join("\n"));
  if (result.status !== 0) throw new Error(`${output}\nFailed; retained workspace: ${cwd}`);
  console.log(output.trim());
  return (result.stdout || "").trim();
}
const caatinga = (...args) => run(process.execPath, [ctg, ...args]);
console.log(`Isolated rehearsal directory: ${cwd}`);
copyFileSync(join(root, "caatinga.config.ts"), join(cwd, "caatinga.config.ts"));
copyFileSync(join(root, "rust-toolchain.toml"), join(cwd, "rust-toolchain.toml"));
mkdirSync(join(cwd, ".cargo"), { recursive: true });
copyFileSync(join(root, ".cargo/config.toml"), join(cwd, ".cargo/config.toml"));
for (const name of ["contracts", "target", "node_modules"])
  symlinkSync(join(root, name), join(cwd, name), "dir");
writeFileSync(join(cwd, "package.json"), readFileSync(join(root, "package.json")));
writeFileSync(
  join(cwd, "caatinga.artifacts.json"),
  JSON.stringify(
    {
      project: "Alien_Protocol",
      version: 2,
      networks: { testnet: { contracts: {}, dependencyGraph: {} } },
    },
    null,
    2,
  ),
);
const admin = run("stellar", ["keys", "address", source]);
if (!StrKey.isValidEd25519PublicKey(admin)) throw new Error("Invalid admin identity");
const borrowAsset =
  env.ALIEN_BORROW_ASSET || "CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA";
const collateral = "CC72F57YTPX76HAA64JQOEGHQAPSADQWSY5DWVBR66JINPFDLNCQYHIC";
const options = { rpcUrl: env.STELLAR_RPC_URL, networkPassphrase: Networks.TESTNET };
async function read(id, method, args) {
  const client = await contract.Client.from({ ...options, contractId: id });
  const tx = await client[method](args);
  const value = tx.result;
  return value && typeof value.unwrap === "function" ? value.unwrap() : value;
}
if (Number(await read(borrowAsset, "decimals")) !== 7)
  throw new Error("The pool requires a seven-decimal quote token");
if (lifecycle) {
  if ((await read(borrowAsset, "balance", { id: admin })) < 20_000_000n)
    throw new Error("Lifecycle requires at least 2 quote tokens");
  if ((await read(collateral, "balance", { id: admin })) < 1_000_000_000n)
    throw new Error("Lifecycle requires at least 100 Testnet CETES");
}
// The workspace starts without artifacts, so deploy creates new instances without --force.
caatinga("deploy", "--network", "testnet", "--source", source, "--no-wire", "--no-generate");
caatinga("wire", "--network", "testnet", "--source", source);
caatinga("smoke", "--network", "testnet", "--source", source);
caatinga("generate", "--network", "testnet");
const status = caatinga("status", "--network", "testnet");
const artifacts = JSON.parse(readFileSync(join(cwd, "caatinga.artifacts.json"), "utf8"));
const contracts = artifacts.networks.testnet.contracts;
const server = new rpc.Server(options.rpcUrl);
for (const [name, entry] of Object.entries(contracts)) {
  const wasm = await server.getContractWasmByContractId(entry.contractId);
  if (createHash("sha256").update(wasm).digest("hex") !== entry.wasmHash)
    throw new Error(`${name}: WASM hash mismatch`);
}
let lifecycleResult = null;
if (lifecycle) {
  const invoke = (target, args) =>
    caatinga(
      "invoke",
      target,
      "--network",
      "testnet",
      "--source",
      source,
      "--no-resolve-aliases",
      "--",
      ...Object.entries(args).flatMap(([key, value]) => [
        "--" + key.replaceAll("_", "-"),
        String(value),
      ]),
    );
  const pool = contracts["lending-pool"].contractId;
  const vault = contracts["collateral-vault"].contractId;
  invoke("collateral-vault.add_supported_asset", {
    asset: collateral,
    config: JSON.stringify({
      token_decimals: 7,
      oracle_price_decimals: 7,
      max_ltv_bps: 7000,
      liquidation_threshold_bps: 8000,
    }),
  });
  // An illustrative Testnet-only price; this is not a live RWA market quote.
  invoke("oracle-adapter.set_price", {
    caller: admin,
    asset: collateral,
    price: "600000",
    timestamp: Math.floor(Date.now() / 1000) - 30,
  });
  invoke("lending-pool.supply", { user: admin, amount: "10000000" });
  invoke("collateral-vault.deposit", { user: admin, asset: collateral, amount: "1000000000" });
  invoke("lending-pool.borrow", { user: admin, asset: borrowAsset, amount: "10000000" });
  const debtAfterBorrow = await read(pool, "get_user_debt", { user: admin });
  if (debtAfterBorrow < 10_000_000n) throw new Error("Borrowed debt was not recorded");
  invoke("lending-pool.repay", { user: admin, asset: borrowAsset, amount: "10100000" });
  invoke("collateral-vault.withdraw", { user: admin, asset: collateral, amount: "1000000000" });
  const supply = await read(pool, "get_user_supply", { user: admin });
  invoke("lending-pool.withdraw_liquidity", { user: admin, amount: supply.toString() });
  const debt = await read(pool, "get_user_debt", { user: admin });
  const balance = await read(vault, "get_position_balance", { user: admin, asset: collateral });
  const remainingSupply = await read(pool, "get_user_supply", { user: admin });
  if (debt !== 0n || balance !== 0n || remainingSupply !== 0n)
    throw new Error("Lifecycle did not fully settle");
  lifecycleResult = {
    quoteAsset: borrowAsset,
    collateralAsset: collateral,
    supplied: "1",
    collateralDeposited: "100",
    borrowed: "1",
    collateralPrice: "0.06",
    priceSource: "admin-published illustrative Testnet price",
    debtAfterBorrow: debtAfterBorrow.toString(),
    finalDebt: "0",
    finalCollateral: "0",
    finalSupply: "0",
  };
}
const output = join(root, "docs/evidence");
mkdirSync(output, { recursive: true });
copyFileSync(join(cwd, "caatinga.artifacts.json"), join(output, "rehearsal.artifacts.json"));
writeFileSync(join(output, "rehearsal-status.txt"), status + "\n");
writeFileSync(
  join(output, "rehearsal.json"),
  JSON.stringify(
    {
      verifiedAt: new Date().toISOString(),
      network: "testnet",
      admin,
      procedure:
        "fresh artifacts → deploy --no-wire --no-generate → wire → smoke → generate → status → verify WASM hashes",
      smokeChecks: 15,
      lifecycle: lifecycleResult,
    },
    null,
    2,
  ) + "\n",
);
copyFileSync(join(cwd, "rehearsal.log"), join(output, "rehearsal.log"));
console.log(
  "Rehearsal passed. Evidence saved to docs/evidence; root artifacts and .env unchanged.",
);
