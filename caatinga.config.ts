import { defineConfig } from "@caatinga/core";

const borrowAsset =
  process.env.ALIEN_BORROW_ASSET || "CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA";
const providers =
  process.env.ALIEN_ORACLE_PROVIDERS ||
  JSON.stringify({
    redstone: "CBIHT4HVRIT5OMVLSXZ44J2ZAXYBDDGOSCN3LTN2DOC6SWHDS5IP6BK3",
    reflector: "CCYOZJCOPG34LLQQ7N24YXBM7LL62R7ONMZ3G6WZAAYPB5OYKOMJRN63",
  });
const protocolContracts = [
  "oracle-adapter",
  "collateral-vault",
  "lending-pool",
  "liquidation-engine",
];

export default defineConfig({
  project: "Alien_Protocol",
  defaultNetwork: "testnet",
  buildRoot: "./contracts",
  contracts: {
    "deployment-factory": {
      path: "./contracts/deployment-factory",
      wasm: "./target/wasm32v1-none/release/deployment_factory.wasm",
    },
    "oracle-adapter": {
      path: "./contracts/oracle-adapter",
      wasm: "./target/wasm32v1-none/release/oracle_adapter.wasm",
      deployArgs: { admin: "${source.address}" },
    },
    "collateral-vault": {
      dependsOn: ["oracle-adapter"],
      path: "./contracts/collateral-vault",
      wasm: "./target/wasm32v1-none/release/collateral_vault.wasm",
      deployArgs: { admin: "${source.address}" },
    },
    "lending-pool": {
      dependsOn: ["oracle-adapter", "collateral-vault"],
      path: "./contracts/lending-pool",
      wasm: "./target/wasm32v1-none/release/lending_pool.wasm",
      deployArgs: { admin: "${source.address}" },
    },
    "liquidation-engine": {
      dependsOn: ["oracle-adapter", "collateral-vault", "lending-pool"],
      path: "./contracts/liquidation-engine",
      wasm: "./target/wasm32v1-none/release/liquidation_engine.wasm",
      deployArgs: { admin: "${source.address}" },
    },
  },
  networks: {
    testnet: {
      rpcUrl: "https://soroban-testnet.stellar.org",
      networkPassphrase: "Test SDF Network ; September 2015",
    },
    mainnet: {
      rpcUrl: "https://mainnet.sorobanrpc.com",
      networkPassphrase: "Public Global Stellar Network ; September 2015",
    },
  },
  frontend: {
    // Caatinga 3.x uses this schema label for frontend binding output, including Next.js.
    framework: "vite-react",
    // Written on deploy/sync-env; consumed by the Next.js deployment adapter.
    envFile: ".env",
    env: {
      network: "NEXT_PUBLIC_CAATINGA_NETWORK",
      rpcUrl: "NEXT_PUBLIC_CAATINGA_RPC_URL",
      networkPassphrase: "NEXT_PUBLIC_CAATINGA_NETWORK_PASSPHRASE",
      "deployment-factory": "DEPLOYMENT_FACTORY_ID",
      "oracle-adapter": "ORACLE_ADAPTER_ID",
      "collateral-vault": "COLLATERAL_VAULT_ID",
      "lending-pool": "LENDING_POOL_ID",
      "liquidation-engine": "LIQUIDATION_ENGINE_ID",
    },
    bindingsOutput: "./src/contracts/generated",
  },
  // Deployment is a DAG; cyclic runtime references are resolved only after all IDs exist.
  postDeploy: [
    {
      contract: "oracle-adapter",
      method: "initialize",
      args: {
        admin: "${source.address}",
        staleness_threshold: 3600,
        providers,
      },
    },
    {
      contract: "collateral-vault",
      method: "initialize",
      args: {
        admin: "${source.address}",
        lending_pool: "\\${contracts.lending-pool.contractId}",
        oracle: "\\${contracts.oracle-adapter.contractId}",
        liquidation_engine: "\\${contracts.liquidation-engine.contractId}",
      },
    },
    {
      contract: "lending-pool",
      method: "initialize",
      args: {
        admin: "${source.address}",
        vault: "\\${contracts.collateral-vault.contractId}",
        oracle: "\\${contracts.oracle-adapter.contractId}",
        borrow_asset: "\\" + borrowAsset,
        interest_rate_bps: 500,
      },
    },
    {
      contract: "liquidation-engine",
      method: "initialize",
      args: {
        admin: "${source.address}",
        vault: "\\${contracts.collateral-vault.contractId}",
        pool: "\\${contracts.lending-pool.contractId}",
        oracle: "\\${contracts.oracle-adapter.contractId}",
      },
    },
  ],
  smoke: {
    reads: [
      ...protocolContracts.map((contract) => ({
        contract,
        method: "get_admin",
        expect: '\"${source.address}\"',
      })),
      ...[
        ["collateral-vault", "get_lending_pool", "lending-pool"],
        ["collateral-vault", "get_oracle", "oracle-adapter"],
        ["collateral-vault", "get_liquidation_engine", "liquidation-engine"],
        ["lending-pool", "get_vault", "collateral-vault"],
        ["lending-pool", "get_oracle", "oracle-adapter"],
        ["liquidation-engine", "get_vault", "collateral-vault"],
        ["liquidation-engine", "get_pool", "lending-pool"],
        ["liquidation-engine", "get_oracle", "oracle-adapter"],
      ].map(([contract, method, dependency]) => ({
        contract,
        method,
        expect: '"${contracts.' + dependency + '.contractId}"',
      })),
      { contract: "lending-pool", method: "get_borrow_asset", expect: JSON.stringify(borrowAsset) },
      { contract: "lending-pool", method: "get_interest_rate_bps", expect: "500" },
      { contract: "oracle-adapter", method: "get_staleness_threshold", expect: "3600" },
    ],
  },
});
