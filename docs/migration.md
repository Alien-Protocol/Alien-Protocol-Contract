# Migration into Caatinga

## What moved

All six directories under the source checkout's `contracts/` were copied into the root `contracts/` directory without changing contract source or tests. The Rust toolchain pin, lockfile, release profiles, shared path dependencies, protocol documentation, fuzz targets, security policy, and MIT license were retained. The fuzz package now declares its own workspace, so it can be run separately with cargo-fuzz and nightly Rust.

The root workspace explicitly lists the six protocol crates and excludes the remaining starter crate, fuzz package, and original checkout. This keeps the original SDK 23 protocol separate from the SDK 27 starter. The source checkout remains untouched and is ignored in this repository.

## Build and test

Use `npm run contracts:build` for Caatinga's workspace build. All deployable WASM paths are rooted at `target/wasm32v1-none/release/`, preserving the relative paths used by the upgrade and factory tests. `shared` is linked into the protocol contracts and does not have a deployable WASM.

Use `npm test` for the complete native test suite and `npm run contracts:test:wasm` for the compiled-WASM settlement tests. Formatting and lint commands are documented in the root README.

## Deployment and initialization

The configured constructors for the vault, pool, oracle, and engine receive `${source.address}` as `admin`. The deployment factory has no constructor arguments. There are no constructor-time cross-contract dependencies: all addresses are wired after instances have been deployed. The vault/pool/engine references are cyclic, so declaring those runtime references as a deployment dependency graph would be incorrect.

The source checkout mentions a `caatinga/` directory, but that directory was not present in the provided files. No previous configuration, deployment records, initialization values, or Makefile were available to transfer. The root Caatinga configuration is new and uses the actual migrated contract interfaces.

Before use, deploy all instances and initialize each as the same admin bound at construction:

| Contract | Initialization arguments after admin |
| --- | --- |
| `oracle-adapter` | `staleness_threshold`, `providers` |
| `collateral-vault` | `lending_pool`, `oracle`, `liquidation_engine` |
| `lending-pool` | `vault`, `oracle`, `borrow_asset`, `interest_rate_bps` |
| `liquidation-engine` | `vault`, `pool`, `oracle` |

Choose real token/provider addresses and protocol settings, then configure collateral assets and price feeds according to [arch.md](arch.md) and [oracle-sources.md](oracle-sources.md). The factory may be used separately for atomic deployment and initialization; ordinary `ctg deploy` does not invoke the factory.

Automatic initialization hooks and protocol smoke reads are intentionally absent until these deployment settings are supplied. `ctg wire` alone will not initialize this configuration. Empty artifacts are not evidence of an existing on-chain deployment.

## Frontend boundary

The React UI provides an Alien Protocol overview, wallet connection, and deployment status read from Caatinga artifacts. The counter contract, generated bindings, components, and scripts have been removed. No protocol bindings or on-chain addresses have been fabricated. Use `npm run caatinga:generate` after deployment to generate bindings for all five configured protocol contracts, then integrate the required lending flows into the UI.
