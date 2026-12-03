import { Networks } from "@stellar/stellar-sdk";
import type { CaatingaArtifacts } from "@caatinga/core/browser";
import artifactsJson from "../../caatinga.artifacts.json";

export function resolveDeployment(
  env: NodeJS.ProcessEnv,
  artifacts: CaatingaArtifacts = artifactsJson as CaatingaArtifacts,
) {
  const configured =
    env.NEXT_PUBLIC_CAATINGA_NETWORK || env.NEXT_PUBLIC_STELLAR_NETWORK || "testnet";
  const network = configured === "public" ? "mainnet" : configured;
  if (network !== "testnet" && network !== "mainnet")
    throw new Error("Unsupported Stellar network: " + network);
  const contracts = Object.fromEntries(
    Object.entries(artifacts.networks?.[network]?.contracts ?? {}).map(([name, record]) => [
      name,
      record.contractId,
    ]),
  );
  for (const name of [
    "collateral-vault",
    "lending-pool",
    "oracle-adapter",
    "liquidation-engine",
    "deployment-factory",
  ]) {
    const override = env[name.toUpperCase().replaceAll("-", "_") + "_ID"]?.trim();
    if (override) contracts[name] = override;
  }
  const rpcUrl =
    env.STELLAR_RPC_URL ||
    env.NEXT_PUBLIC_CAATINGA_RPC_URL ||
    (network === "mainnet"
      ? "https://mainnet.sorobanrpc.com"
      : "https://soroban-testnet.stellar.org");
  const networkPassphrase =
    env.STELLAR_NETWORK_PASSPHRASE ||
    env.NEXT_PUBLIC_CAATINGA_NETWORK_PASSPHRASE ||
    (network === "mainnet" ? Networks.PUBLIC : Networks.TESTNET);
  if (networkPassphrase !== (network === "mainnet" ? Networks.PUBLIC : Networks.TESTNET)) {
    throw new Error(
      "Stellar network and passphrase do not match. Check the Caatinga and wallet network settings.",
    );
  }
  return { network, rpcUrl, networkPassphrase, contracts };
}
