<p align="center">
  <img width="1000" height="350" alt="Alien Protocol banner" src="https://github.com/user-attachments/assets/bc7ea0ff-7278-4b15-9f3e-f204861116cf" />
</p>


<p align="center">
  <strong>Open-source RWA lending infrastructure built on Stellar and Soroban.</strong>
</p>

<p align="center">
  Deposit tokenized real-world assets, access on-chain liquidity, and manage risk through a modular smart-contract architecture.
</p>

<p align="center">
  <a href="https://github.com/Alien-Protocol/Alien_Protocol/commits/main">
    <img alt="Last commit" src="https://img.shields.io/github/last-commit/Alien-Protocol/Alien_Protocol?branch=main&style=for-the-badge" />
  </a>
  <a href="https://github.com/Alien-Protocol/Alien_Protocol/issues">
    <img alt="Open issues" src="https://img.shields.io/github/issues/Alien-Protocol/Alien_Protocol?style=for-the-badge" />
  </a>
  <a href="LICENSE">
    <img alt="MIT License" src="https://img.shields.io/badge/License-MIT-8B5CF6?style=for-the-badge" />
  </a>
</p>

<p align="center">
  <img alt="Rust 2021" src="https://img.shields.io/badge/Rust-2021-000000?style=flat-square&logo=rust&logoColor=white" />
  <img alt="Soroban SDK 23" src="https://img.shields.io/badge/Soroban%20SDK-23-7C3AED?style=flat-square&logo=stellar&logoColor=white" />
  <a href="caatinga.config.ts"><img alt="Caatinga 3.14.1" src="https://img.shields.io/badge/Caatinga-3.14.1-28734F?style=flat-square" /></a>
  <img alt="Status: Local validation passed" src="https://img.shields.io/badge/Status-Local%20validation%20passed-22C55E?style=flat-square" />
  <img alt="Contributions welcome" src="https://img.shields.io/badge/Contributions-Welcome-22C55E?style=flat-square" />
</p>

<p align="center">
  <a href="#-about">About</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="docs/contract.md">Contract walkthrough</a> •
  <a href="#-getting-started">Getting started</a> •
  <a href="#test-coverage">Test coverage</a> •
  <a href="#-contributing">Contributing</a> •
  <a href="#-license">License</a>
</p>

> [!WARNING]
> These Testnet contracts have not been audited. Do not use these contracts with production funds.

## 👽 About

Alien Protocol is a modular credit layer for tokenized real-world assets on Stellar. It is designed to make RWA-backed borrowing transparent, programmable, and easier for applications to integrate.

The protocol separates collateral custody, liquidity, pricing, and liquidation into focused Soroban contracts. This keeps responsibilities clear and allows each part of the lending lifecycle to evolve independently.

### Why Alien Protocol?

- **RWA-focused** — lending primitives designed around tokenized real-world collateral.
- **Built on Stellar** — fast settlement and Soroban-native smart contracts.
- **Modular by design** — isolated contracts for collateral, liquidity, prices, and liquidations.
- **Transparent risk controls** — on-chain positions, price freshness checks, pause controls, and liquidation paths.
- **Open source** — public development with community issues and pull requests welcome.

## 🛸 Architecture

```mermaid
%%{init: {"theme": "base", "themeVariables": {"background": "#0B1020", "fontFamily": "Inter, ui-sans-serif, system-ui", "lineColor": "#A78BFA", "textColor": "#F8FAFC"}}}%%
flowchart LR
    User([Users]) e1@-->|deposit / withdraw| Vault[Collateral Vault]
    User e2@-->|borrow / repay| Pool[Lending Pool]
    Oracle[Oracle Adapter] e3@-->|asset prices| Vault
    Oracle e4@-->|health data| Engine[Liquidation Engine]
    Pool e5@-->|liquidity| Vault
    Vault e6@-->|debt| Pool
    Engine e7@-->|seize unhealthy collateral| Vault

    classDef user fill:#0891B2,stroke:#67E8F9,stroke-width:2px,color:#FFFFFF
    classDef vault fill:#7C3AED,stroke:#C4B5FD,stroke-width:2px,color:#FFFFFF
    classDef pool fill:#2563EB,stroke:#93C5FD,stroke-width:2px,color:#FFFFFF
    classDef oracle fill:#D97706,stroke:#FDE68A,stroke-width:2px,color:#FFFFFF
    classDef engine fill:#DC2626,stroke:#FCA5A5,stroke-width:2px,color:#FFFFFF

    class User user
    class Vault vault
    class Pool pool
    class Oracle oracle
    class Engine engine
    linkStyle default stroke:#A78BFA,stroke-width:2px

    classDef flow stroke-dasharray: 8\,5,stroke-dashoffset: 600,animation: dash 30s linear infinite
    class e1,e2,e3,e4,e5,e6,e7 flow
```

The workspace contains five deployable contracts and one shared library. All are included in the local test suite.

| Component | Responsibility | Status |
| --- | --- | :---: |
| [`collateral-vault`](contracts/collateral-vault) | Collateral deposits, withdrawals, asset support, position valuation, and seizure | 🟢 Tests passed |
| [`oracle-adapter`](contracts/oracle-adapter) | Asset prices, freshness checks, authorized feeders, and RedStone push/pull models | 🟢 Tests passed |
| [`lending-pool`](contracts/lending-pool) | Liquidity, borrowing, repayment, and debt accounting | 🟢 Tests passed |
| [`liquidation-engine`](contracts/liquidation-engine) | Position health monitoring and liquidation execution | 🟢 Tests passed |
| [`deployment-factory`](contracts/deployment-factory) | Atomic deployment and initialization helper | 🟢 Tests passed |
| [`shared`](contracts/shared) | Shared protocol types, errors, constants, and math | 🟢 Tests passed |

### Follow a borrowing limit across three contracts

```mermaid
flowchart LR
    App[App] -->|calculate_limit| Pool[Lending pool]
    Pool -->|get_collateral_value| Vault[Collateral vault]
    Vault -->|get_price_or_fail| Oracle[Oracle adapter]
    Oracle -->|CETES quote| RedStone
    Oracle -->|USDC or EURC quote| Reflector
    Engine[Liquidation engine] -->|price collateral| Oracle
    Engine -->|repay debt| Pool
    Engine -->|seize collateral| Vault
```

A missing or expired price prevents the contract from approving new borrowing against that collateral. During liquidation, repayment and collateral seizure occur in one transaction. If the final payment fails, the collateral movements roll back. The integration suite exercises both outcomes. [Architecture and trust boundaries](docs/arch.md) · [Settlement tests](contracts/liquidation-engine/src/tests/test_engine_integration.rs)

## 🌵 Caatinga workflow

This repository runs Caatinga from the project root. [caatinga.config.ts](caatinga.config.ts) registers all five deployable contracts and builds the Rust workspace once. The `shared` crate is a library, not a separate deployment.

```bash
npm ci
npm run doctor
npm run contracts:build
npm run contracts:status
```

| What to inspect | Where to find it |
| --- | --- |
| Contract paths, WASM outputs, networks, and constructor arguments | [Caatinga configuration](caatinga.config.ts) |
| Recorded contract IDs, WASM hashes, and deployment history | [Generated artifacts](caatinga.artifacts.json) |
| Migration boundaries and initialization requirements | [Migration guide](docs/migration.md) |
| Authorization boundary for collateral seizure | [Vault authorization tests](contracts/collateral-vault/src/tests/test_liquidation.rs) |

No testnet deployment was performed as part of this migration, and no previous deployment addresses were imported. An empty artifacts file means this project has no deployment recorded.

## ✨ Current capabilities

- Soroban-native Rust workspace with optimized WASM release settings.
- Collateral asset allowlisting and per-user position tracking.
- Deposit, withdrawal, valuation, and collateral-seizure flows.
- Liquidity supply, borrowing, repayment, and debt accrual in the lending pool.
- Position health checks, `liquidate`/`is_liquidatable`, and a partial liquidation solver in the liquidation engine.
- Real cross-contract composition across the vault, lending pool, oracle adapter, liquidation engine, and token contracts.
- Administrative pause and role-transfer controls.
- Oracle price publication with staleness validation and fail-closed reads.
- RedStone pull- and push-model integrations with per-asset RedStone → Reflector fallback.
- SEP-0040-compatible Reflector and RedStone feed clients.
- Per-asset decimal normalization, timestamp validation, and provider response validation.
- Adversarial oracle tests covering stale/future data, malformed responses, fallback ordering, authorization, and invalid configurations.
- Native contract tests and automated formatting, linting, build, and test checks.

## 🚀 Getting started

### Prerequisites

- Node.js 22 or later and npm
- [Rust](https://www.rust-lang.org/tools/install) with `rustup`; this workspace pins Rust **1.94.1**
- [Stellar CLI](https://developers.stellar.org/docs/tools/developer-tools/cli/stellar-cli)
- Git and the `wasm32v1-none` Rust target
- A local Stellar CLI identity with testnet funds when deploying

### 1. Clone and install

```bash
git clone https://github.com/Alien-Protocol/Alien_Protocol.git
cd Alien_Protocol
npm ci
rustup target add wasm32v1-none
stellar --version
npm run doctor
```

### 2. Build with Caatinga

```bash
# Build all five protocol contracts
npm run contracts:build

# Or build one contract
npx ctg build collateral-vault
```

Caatinga uses the root Cargo workspace and writes WASMs to `target/wasm32v1-none/release/`. The original Soroban SDK 23 dependencies, Cargo lockfile, and release profiles are preserved.

### 3. Run the tests

```bash
npm test
npm run contracts:test:wasm
```

`npm test` first builds the collateral-vault WASM needed by the upgrade and deployment-factory tests, then tests all six workspace crates. The WASM command builds the contracts through Caatinga and runs the settlement integration suite against their compiled artifacts.

### 4. Deploy to testnet

Use your local Stellar CLI identity alias in place of `alice`:

```bash
CAATINGA_SOURCE=alice npm run caatinga:deploy
npm run contracts:status
```

The four protocol constructors bind their initializer to the signing identity's public address through `${source.address}`. The factory has no constructor arguments. Deployment generates TypeScript bindings automatically; if generation fails, retry with:

```bash
npm run caatinga:generate
```

**Deployment does not initialize the lending protocol.** Initialize the oracle, vault, pool, and liquidation engine with the appropriate token addresses, provider mappings, freshness threshold, and interest rate. Configure collateral assets and feeds before using lending flows. These settings are not supplied by this repository, so automatic initialization hooks are not configured and `ctg wire` alone will not initialize the protocol.

See the [initialization guide](docs/migration.md#deployment-and-initialization), [operations guide](docs/arch.md), and [oracle source configuration](docs/oracle-sources.md).

### 5. Start the frontend

The original WebApp landing page and application now run here as a Next.js app. Its original fonts are bundled locally so builds do not depend on Google Fonts requests. Pages, CSS, animations, components, and images were copied into `src/app`, `src/components`, and `public`; the source WebApp folder is unchanged.

```bash
npm install
npm run dev
```

Open **http://localhost:3000** for the landing page, or **http://localhost:3000/app** for the dashboard. The app includes markets, vault, lending, borrowing, liquidation, activity, analytics, and administration routes.

For a visual demo without deployed contracts:

```bash
NEXT_PUBLIC_DATA_SOURCE=mock npm run dev
```

Mock mode uses demo balances and does not submit real contract transactions. For live mode, use `http` (the default), deploy and initialize the protocol, and connect a wallet on the selected Stellar network. The server resolves addresses from `caatinga.artifacts.json`; `.env.local` may override individual contract IDs for an existing deployment with a matching ABI. Copy `.env.example` for optional settings. Credentials from the original WebApp were not copied.

### Regenerating contracts without rewriting the UI

```bash
# Generate from freshly built local WASMs, without a deployment:
npm run contracts:generate

# Or generate from contracts recorded by Caatinga on testnet:
npm run caatinga:generate

# Check the integration after regeneration (frontend tests require Bun):
npm run typecheck
npm run test:frontend
npm run build
```

Generated files live only in `src/contracts/generated/<contract>/`. Local generation uses the same Stellar SDK generator as Caatinga, including its error-type and Buffer compatibility fixes. Do not hand-edit them. Next.js uses webpack with `.js` → TypeScript resolution so regenerated multi-file clients work without manual import edits. The stable registry in `src/contracts/registry.ts` imports their clients; the server adapter in `src/lib/stellar/server/protocol.ts` derives method arguments and serialization from their specifications. The existing WebApp HTTP adapter supplies the same UI view models and wallet-signing flow. Snapshot wire types also derive from generated types.

Changes that preserve method signatures and behavior need no UI changes. Renaming a method, changing required arguments, or changing units/meaning still requires an adapter update; no generator can infer those product decisions. Integration tests check the methods and arguments used by the UI. Restart the development server after regeneration or deployment; rebuild before production use.

Production preview:

```bash
npm run build
npm run start
```

Optional features retain their original service requirements: set `DATABASE_URL` and run `npm run db:migrate` for persistent history; set `GOOGLE_SCRIPT_URL` and `RESEND_API_KEY` for waitlist subscriptions. Without those settings, the site still renders, but those services are unavailable. No emails or transactions are sent during local validation.

## 🧪 Quality checks

| Command | Checks |
| --- | --- |
| `npm run contracts:fmt` | Rust workspace formatting |
| `npm run contracts:lint` | Clippy for all targets and features, with warnings treated as errors |
| `npm test` | Native tests, including the required WASM fixture build |
| `npm run contracts:test:wasm` | Settlement tests against compiled contracts |
| `npm run contracts:build` | All five WASMs through Caatinga |
| `npm run build` | Frontend TypeScript checks and production build |

### Test coverage

The migrated workspace passed **415 native tests** and **12 compiled-WASM settlement tests** during migration validation:

| Crate | Native tests passed |
| --- | ---: |
| `collateral-vault` | 174 |
| `lending-pool` | 72 |
| `liquidation-engine` | 61 |
| `oracle-adapter` | 80 |
| `deployment-factory` | 1 |
| `shared` | 27 |
| **Workspace total** | **415** |

The 12 settlement cases are also run separately against WASMs; they are not additional native test cases. Formatting, Clippy, all five WASM builds, and the frontend build passed. Line coverage has not been remeasured for this migration. To generate a report with `cargo-llvm-cov` installed:

```bash
npm run contracts:test:fixture
cargo llvm-cov --workspace --all-features --summary-only
```

The [fuzz targets](fuzz/fuzz_targets) are preserved in a separate workspace for use with cargo-fuzz and nightly Rust; they were not exercised by migration validation.

## 📁 Repository structure

```text
Alien_Protocol/
├── contracts/
│   ├── deployment-factory/   # Atomic deployment helper
│   ├── collateral-vault/     # Collateral custody and positions
│   ├── lending-pool/         # Borrowing and liquidity
│   ├── liquidation-engine/   # Position health and settlement
│   ├── oracle-adapter/       # RedStone/Reflector feeds
│   └── shared/               # Shared protocol library
├── docs/
│   ├── arch.md               # Architecture and operations
│   ├── contract.md           # Contract walkthrough
│   ├── migration.md          # Migration and initialization notes
│   └── oracle-sources.md     # Feed configuration and freshness
├── fuzz/                     # Standalone fuzz workspace
├── src/                      # Next.js WebApp, API adapters, generated clients
├── caatinga.config.ts         # Build, deployment, and bindings configuration
├── caatinga.artifacts.json    # Caatinga deployment records
├── Cargo.toml                # Protocol Rust workspace
├── Cargo.lock                # Preserved protocol dependencies
├── rust-toolchain.toml       # Pinned Rust toolchain
├── package.json              # Caatinga, frontend, and test commands
└── README.md
```

The original local `Alien-Protocol/` folder remains a Git-ignored migration backup. It is not needed to build this repository.

## 🤝 Contributing

Contributions of all sizes are welcome. Run the quality checks above before opening a pull request, and describe the contract behavior changed and tests performed.

A good first step is to browse the [open issues](https://github.com/Alien-Protocol/Alien_Protocol/issues). For larger features or protocol changes, open an issue before implementation so the approach can be discussed with the maintainers.

## 🔐 Security

If you discover a security vulnerability, do not open a public issue that
exposes it. Follow the private reporting instructions in our
[Security Policy](SECURITY.md).

## 📄 License

Alien Protocol is open-source software licensed under the [MIT License](LICENSE).

---

<p align="center">
  <strong>Building the credit layer for tokenized assets on Stellar.</strong>
</p>

<p align="center">
  If this project interests you, consider giving it a ⭐ and joining the conversation.
</p>
