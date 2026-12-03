# Alien Protocol — Caatinga workspace

Alien Protocol's Soroban contracts, migrated from the local `Alien-Protocol/` checkout into this Caatinga project. Contract source and tests are preserved, using the original Rust 1.94.1 toolchain, Soroban SDK 23, and Cargo dependency lockfile.

## Contracts

| Crate | Purpose |
| --- | --- |
| `collateral-vault` | Collateral custody, asset configuration, and positions |
| `lending-pool` | Liquidity, borrowing, repayment, and debt accounting |
| `oracle-adapter` | RedStone/Reflector prices and freshness checks |
| `liquidation-engine` | Position health and liquidation settlement |
| `deployment-factory` | Atomic deployment and initialization helper |
| `shared` | Shared library; not a deployable contract |

## Development

Install Node.js 22+, npm, rustup, and Stellar CLI. Rustup selects the pinned toolchain from `rust-toolchain.toml`.

```bash
npm ci
npm run contracts:build
npm test
npm run contracts:test:wasm
npm run contracts:fmt
npm run contracts:lint
npm run build
```

Caatinga builds the protocol workspace once and resolves its five WASMs from `target/wasm32v1-none/release/`. `npm test` first builds the vault WASM required by the upgrade and factory tests, then runs all six crates' tests. `npm run contracts:test:wasm` runs the settlement integration suite against compiled WASMs.

## Caatinga

```bash
npx ctg build collateral-vault
npm run contracts:status
# When ready to create testnet instances:
CAATINGA_SOURCE=alice npm run caatinga:deploy
npm run caatinga:generate
```

Deployment binds each protocol contract's initializer to the source identity's public address. Deployment alone does **not** initialize or wire the lending protocol. Token addresses, provider mappings, freshness settings, and asset configuration must be selected before initialization. See [migration and initialization notes](docs/migration.md), [contract architecture](docs/arch.md), and [oracle configuration](docs/oracle-sources.md).

No deployment has been performed by this migration, and no old deployment addresses have been imported.

## Frontend

`npm run dev` starts the React/Vite Alien Protocol overview with wallet connection and deployment status for the five contracts. Lending interactions are not implemented yet. Protocol bindings can be generated after deployment.

The counter contract, generated stubs, UI, and scripts have been removed. The earlier `contracts/alien_protocol` starter remains outside the protocol workspace and Caatinga configuration. The original local `Alien-Protocol/` checkout is untouched and ignored by Git as a migration backup.

The upstream contracts are unaudited; see [SECURITY.md](SECURITY.md). npm currently reports two high-severity dependency findings inherited from the Caatinga template.
