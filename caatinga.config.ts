import { defineConfig } from "@caatinga/core";

export default defineConfig({
  project: "Alien_Protocol",
  defaultNetwork: "testnet",
  buildRoot: ".",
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
      path: "./contracts/collateral-vault",
      wasm: "./target/wasm32v1-none/release/collateral_vault.wasm",
      deployArgs: { admin: "${source.address}" },
    },
    "lending-pool": {
      path: "./contracts/lending-pool",
      wasm: "./target/wasm32v1-none/release/lending_pool.wasm",
      deployArgs: { admin: "${source.address}" },
    },
    "liquidation-engine": {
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
    envFile: ".env.local",
    env: {
      network: "NEXT_PUBLIC_CAATINGA_NETWORK",
      rpcUrl: "NEXT_PUBLIC_CAATINGA_RPC_URL",
      networkPassphrase: "NEXT_PUBLIC_CAATINGA_NETWORK_PASSPHRASE",
    },
    bindingsOutput: "./src/contracts/generated",
  },
  // Initialization requires protocol-specific token and oracle settings; see docs/migration.md.
});
