<p align="center">
  <img width="1000" height="350" alt="Alien Protocol banner" src="https://github.com/user-attachments/assets/bc7ea0ff-7278-4b15-9f3e-f204861116cf" />
</p>


<p align="center">
  <strong>Open-source RWA lending infrastructure built on Stellar and Soroban.</strong>
</p>

<p align="center">
  Deposit tokenized real-world assets, access on-chain liquidity, and manage risk through a modular smart-contract architecture.
</p>

<!-- <p align="center">
  <a href="https://github.com/Alien-Protocol/Alien_Protocol/commits/main">
    <img alt="Last commit" src="https://img.shields.io/github/last-commit/Alien-Protocol/Alien_Protocol?branch=main&style=for-the-badge" />
  </a>
  <a href="https://github.com/Alien-Protocol/Alien_Protocol/issues">
    <img alt="Open issues" src="https://img.shields.io/github/issues/Alien-Protocol/Alien_Protocol?style=for-the-badge" />
  </a>
  <a href="LICENSE">
    <img alt="License: Apache 2.0" src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" />
  </a>
</p> -->

<p align="center">
  <img alt="Rust 2021" src="https://img.shields.io/badge/Rust-2021-000000?style=flat-square&logo=rust&logoColor=white" />
  <img alt="Soroban SDK 23" src="https://img.shields.io/badge/Soroban%20SDK-23-7C3AED?style=flat-square&logo=stellar&logoColor=white" />
  <a href="caatinga.config.ts"><img alt="Caatinga 3.14.1" src="https://img.shields.io/badge/Caatinga-3.14.1-28734F?style=flat-square" /></a>
  <img alt="Network: Stellar Testnet" src="https://img.shields.io/badge/network-Stellar%20Testnet-blue" />
  <a href="https://github.com/Alien-Protocol/Alien_Protocol/blob/main/LICENSE"><img alt="License: Apache 2.0" src="https://img.shields.io/badge/License-Apache%202.0-blue.svg"></a>
  <img alt="Contributions welcome" src="https://img.shields.io/badge/Contributions-Welcome-22C55E?style=flat-square" />
</p>

<p align="center">
  <a href="#-about">About</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-how-each-contract-works">Contracts</a> •
  <a href="docs/contracts/">Contract deep-dives</a> •
  <a href="#-getting-started">Getting started</a> •
  <a href="#test-coverage">Test coverage</a> •
  <a href="#-contributing">Contributing</a> •
  <a href="#-license">License</a> •
  <a href="https://youtu.be/PHatrAXizTw">🎬 Demo video</a>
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

| Component | Responsibility | Status | Contract address |
| --- | --- | :---: | :---:
| [`collateral-vault`](contracts/collateral-vault) | Collateral deposits, withdrawals, asset support, position valuation, and seizure | 🟢 Deployed | [CC4JKW…XJGBT5](https://stellar.expert/explorer/testnet/contract/CC4JKWPOQSNMYPQMUS5YERHLMQNFNAYLR6GMYHQVD5KEOJ3WOPXJGBT5) |
| [`oracle-adapter`](contracts/oracle-adapter) | Asset prices, freshness checks, authorized feeders, and RedStone push/pull models | 🟢 Deployed | [CBTU75…CCYWMS](https://stellar.expert/explorer/testnet/contract/CBTU75D5CP5QMUNEFNWMELOSK5XEFAG7JQT3OUTUTCBQCDIPJPCCYWMS) |
| [`lending-pool`](contracts/lending-pool) | Liquidity, borrowing, repayment, and debt accounting | 🟢 Deployed | [CAIGCO…M4R35](https://stellar.expert/explorer/testnet/contract/CAIGCOPKADGVBJISTVQRXSTKY74LLUIFPID5CHDHOT4QHUCL3NWM4R35) |
| [`liquidation-engine`](contracts/liquidation-engine) | Position health monitoring and liquidation execution | 🟢 Deployed | [CAROBY…USAZG](https://stellar.expert/explorer/testnet/contract/CAROBYX72CRA2SYRKEL6TQANOJ5VYGJTWK7C6PESCEKVY3M5NLTUSAZG) |
| [`deployment-factory`](contracts/deployment-factory) | Atomic deployment and initialization helper | 🟢 Deployed | [CBIZ…RINHU](https://stellar.expert/explorer/testnet/contract/CBIZZJCCZKYIZX5IDGYNTETVKWYSKRO4JFLGCLPSO2EZVNQHZFFRINHU) |

## 🧩 How each contract works

Each contract owns one job. Diagrams below show the flow inside each.

### 1. Collateral Vault

Holds collateral tokens and enforces risk rules. Withdrawals pass a health check.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"background": "#0B1020", "fontFamily": "Inter, ui-sans-serif, system-ui", "lineColor": "#A78BFA", "textColor": "#F8FAFC"}}}%%
flowchart LR
    User([User]) v1@-->|deposit| Vault[Collateral Vault]
    Vault v2@-->|"withdraw: fresh price needed"| Oracle[Oracle Adapter]
    Oracle v3@-->|price| Vault
    Vault v4@-->|tokens out, only if position stays healthy| User

    classDef user fill:#0891B2,stroke:#67E8F9,stroke-width:2px,color:#FFFFFF
    classDef vault fill:#7C3AED,stroke:#C4B5FD,stroke-width:2px,color:#FFFFFF
    classDef oracle fill:#D97706,stroke:#FDE68A,stroke-width:2px,color:#FFFFFF
    classDef flow stroke-dasharray: 8\,5,stroke-dashoffset: 600,animation: dash 30s linear infinite

    class User user
    class Vault vault
    class Oracle oracle
    class v1,v2,v3,v4 flow
```

Key entries: `deposit` · `withdraw` · `get_position` · `seize_batch`

📄 **More details: [Collateral Vault deep-dive](docs/contracts/collateral-vault.md)**

### 2. Lending Pool

Holds USDC liquidity, tracks lender shares, and records borrower debt with linear APR.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"background": "#0B1020", "fontFamily": "Inter, ui-sans-serif, system-ui", "lineColor": "#A78BFA", "textColor": "#F8FAFC"}}}%%
flowchart LR
    Lender([Lender]) p1@-->|supply| Pool[Lending Pool]
    Borrower([Borrower]) p2@-->|borrow| Pool
    Pool p3@-->|health check| Vault[Collateral Vault]
    Vault p4@-->|limit / health| Pool
    Pool p5@-->|USDC out| Borrower
    Borrower p6@-->|repay, interest first| Pool
    Lender p7@-->|withdraw shares| Pool

    classDef user fill:#0891B2,stroke:#67E8F9,stroke-width:2px,color:#FFFFFF
    classDef pool fill:#2563EB,stroke:#93C5FD,stroke-width:2px,color:#FFFFFF
    classDef vault fill:#7C3AED,stroke:#C4B5FD,stroke-width:2px,color:#FFFFFF
    classDef flow stroke-dasharray: 8\,5,stroke-dashoffset: 600,animation: dash 30s linear infinite

    class Lender,Borrower user
    class Pool pool
    class Vault vault
    class p1,p2,p3,p4,p5,p6,p7 flow
```

Key entries: `supply` · `withdraw_liquidity` · `borrow` · `repay` · `get_user_debt`

📄 **More details: [Lending Pool deep-dive](docs/contracts/lending-pool.md)**

### 3. Oracle Adapter

Fetches a fresh price per asset from RedStone or Reflector, with fallback ordering. Reads fail closed on staleness.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"background": "#0B1020", "fontFamily": "Inter, ui-sans-serif, system-ui", "lineColor": "#A78BFA", "textColor": "#F8FAFC"}}}%%
flowchart LR
    Caller([Caller]) o1@-->|get_price_or_fail| OA[Oracle Adapter]
    OA o2@-->|1st| RS[RedStone]
    OA o3@-->|2nd fallback| RF[Reflector]
    RS o4@-->|"price + timestamp"| OA
    RF o5@-->|"price + timestamp"| OA
    OA o6@-->|scaled price| Caller
    OA o7@-->|"stale / missing: error"| X[Fail closed]

    classDef caller fill:#0891B2,stroke:#67E8F9,stroke-width:2px,color:#FFFFFF
    classDef oracle fill:#D97706,stroke:#FDE68A,stroke-width:2px,color:#FFFFFF
    classDef feed fill:#0EA5E9,stroke:#BAE6FD,stroke-width:2px,color:#FFFFFF
    classDef fail fill:#DC2626,stroke:#FCA5A5,stroke-width:2px,color:#FFFFFF
    classDef flow stroke-dasharray: 8\,5,stroke-dashoffset: 600,animation: dash 30s linear infinite

    class Caller caller
    class OA oracle
    class RS,RF feed
    class X fail
    class o1,o2,o3,o4,o5,o6,o7 flow
```

Key entries: `get_price_or_fail` · `get_display_price` · `set_price` · `set_price_sources`

📄 **More details: [Oracle Adapter deep-dive](docs/contracts/oracle-adapter.md)**

### 4. Liquidation Engine

Watches position health. When a position drops below a health factor of 1.0, a liquidator can repay debt and take collateral plus an 8% bonus.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"background": "#0B1020", "fontFamily": "Inter, ui-sans-serif, system-ui", "lineColor": "#A78BFA", "textColor": "#F8FAFC"}}}%%
flowchart LR
    Liquidator([Liquidator]) l1@-->|liquidate| Engine[Liquidation Engine]
    Engine l2@-->|is position unhealthy?| Vault[Collateral Vault]
    Vault l3@-->|"health factor < 1.0"| Engine
    Engine l4@-->|repay borrower debt| Pool[Lending Pool]
    Engine l5@-->|"seize collateral, up to repay + 8% bonus"| Vault
    Vault l6@-->|collateral tokens| Liquidator

    classDef liquidator fill:#0891B2,stroke:#67E8F9,stroke-width:2px,color:#FFFFFF
    classDef engine fill:#DC2626,stroke:#FCA5A5,stroke-width:2px,color:#FFFFFF
    classDef vault fill:#7C3AED,stroke:#C4B5FD,stroke-width:2px,color:#FFFFFF
    classDef pool fill:#2563EB,stroke:#93C5FD,stroke-width:2px,color:#FFFFFF
    classDef flow stroke-dasharray: 8\,5,stroke-dashoffset: 600,animation: dash 30s linear infinite

    class Liquidator liquidator
    class Engine engine
    class Vault vault
    class Pool pool
    class l1,l2,l3,l4,l5,l6 flow
```

Key entries: `liquidate` · `is_liquidatable` · `calculate_partial_repayment`

📄 **More details: [Liquidation Engine deep-dive](docs/contracts/liquidation-engine.md)**

All deep-dives: [docs/contracts/](docs/contracts/) · [docs/arch.md](docs/arch.md)

## 🌵 Caatinga workflow

This repository runs Caatinga from the project root, with the Rust workspace rooted in `contracts/`. [caatinga.config.ts](caatinga.config.ts) registers all five deployable contracts and builds the workspace once. The `shared` crate is a library, not a separate deployment.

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

The application deployment is recorded in the root artifacts. See the [clean deployment guide](docs/deployment.md), [friction log](docs/friction-log.md), and [submission checklist](docs/submission.md) for wiring, verification, and separate fresh-deployment evidence.

## ✅ Challenge requirements and how this repo meets them

Built for the **Multi-Contract & Composable DeFi Challenge**. Every rule and deliverable, and where to verify it.

### Rules

| Requirement | How it is met | Verify |
| --- | --- | --- |
| ≥3 Soroban contracts with real cross-contract calls | Five contracts compose: pool→vault health checks, engine→pool repayment, engine→vault seizure, vault→oracle price reads, all through real `try_` clients | [Engine integration tests](contracts/liquidation-engine/src/tests/test_engine_integration.rs) |
| Deployment order and wiring in the Caatinga configuration | `caatinga.config.ts` registers all five contracts with explicit order, WASM outputs, networks, and constructor arguments | [caatinga.config.ts](caatinga.config.ts) |
| Multi-contract deployment and `ctg wire` | `ctg deploy --no-wire` then `ctg wire` resolves dependencies and initializes the protocol without copying contract IDs | [Deployment guide](docs/deployment.md) |
| Tests covering cross-contract authorization | Unauthorized engine rejection, liquidator auth required, feeder authorization, admin transfer, pause enforcement across contracts | [Vault liquidation tests](contracts/collateral-vault/src/tests/test_liquidation.rs) · [Pool integration](contracts/collateral-vault/src/tests/test_pool_integration.rs) |
| Composability risks documented (dependency upgrades, reentrancy) | Dedicated section on trust boundaries, dependency rotation, upgrade sets, and Soroban rollback semantics | [arch.md — Composability and upgrade risks](docs/arch.md) |

### Deliverables

| Deliverable | Where |
| --- | --- |
| Public GitHub repository | This repository |
| Architecture diagram | [Architecture](#-architecture) · per-contract diagrams in [docs/contracts/](docs/contracts/) |
| Caatinga configuration and generated artifacts | [caatinga.config.ts](caatinga.config.ts) · [caatinga.artifacts.json](caatinga.artifacts.json) |
| Reproducible clean deployment procedure | [Deployment guide](docs/deployment.md) · [Reproduce the deployment](#reproduce-the-deployment) below |
| Testnet demonstration with consistent `ctg status` | `npm run contracts:status` · five contracts deployed on Testnet |
| Demo video (≤3 min) | [https://youtu.be/PHatrAXizTw](https://youtu.be/PHatrAXizTw) |
| Caatinga friction log | [Friction log](docs/friction-log.md) |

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

### 2. Build and test

```bash
npm run contracts:build
npm test
npm run contracts:test:wasm
```

### 3. Deploy to testnet

Use your funded Stellar CLI identity in place of `admin`:

```bash
export STELLAR_RPC_URL=https://soroban-testnet.stellar.org
export STELLAR_NETWORK_PASSPHRASE='Test SDF Network ; September 2015'
npx ctg deploy --network testnet --source admin --no-wire --no-generate
npx ctg wire --network testnet --source admin
npx ctg smoke --network testnet --source admin
npm run caatinga:generate
npm run contracts:status
```

Run this sequence only for fresh instances. Wiring initializes the protocol once and resolves IDs automatically; feeds and collateral settings are separate. For a clean clone or an existing deployment, follow the [deployment guide](docs/deployment.md).

### Reproduce the deployment

Everything a reviewer needs to reproduce the Testnet state end to end:

```bash
# 1. Install and verify the toolchain
npm ci && npm run doctor

# 2. Build all five WASMs
npm run contracts:build

# 3. Run the full test suite (415 native + 12 WASM settlement tests)
npm test
npm run contracts:test:wasm

# 4. Deploy to Testnet (fresh instance)
export STELLAR_RPC_URL=https://soroban-testnet.stellar.org
export STELLAR_NETWORK_PASSPHRASE='Test SDF Network ; September 2015'
npx ctg deploy --network testnet --source admin --no-wire --no-generate
npx ctg wire --network testnet --source admin
npx ctg smoke --network testnet --source admin

# 5. Regenerate bindings and confirm status
npm run caatinga:generate
npm run contracts:status
```

Expected result: `ctg status` reports all five contracts deployed on Testnet with IDs matching [caatinga.artifacts.json](caatinga.artifacts.json). The recorded deployment used for the demo is already live — step 4 is only for a fresh instance.

### 4. Run the frontend

Export the recorded deployment addresses with `npm run caatinga:sync-env`; the app prefers IDs in `.env` and falls back to the selected network in [caatinga.artifacts.json](caatinga.artifacts.json). Review `.env.example` for optional settings, then run:

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the [dashboard](http://localhost:3000/app). Contract IDs come from environment settings when present, with Caatinga artifacts as the fallback.

For demo data without transactions: `NEXT_PUBLIC_DATA_SOURCE=mock npm run dev`.

### 5. Regenerate bindings

```bash
npm run contracts:generate  # From local contracts
# Or, from deployments recorded in caatinga.artifacts.json:
npm run caatinga:generate

npm run typecheck
npm run test:frontend       # Requires Bun
```

Keep `.env` addresses aligned with the deployment used for generation. Do not hand-edit `src/contracts/generated/`. Compatible changes need no UI edits; changed methods or arguments may require adapter updates. Restart the app after regeneration.

For production:

```bash
npm run build
npm run start
```

Optional services: configure `DATABASE_URL` and run `npm run db:migrate` for persistent history; configure `GOOGLE_SCRIPT_URL` and `RESEND_API_KEY` for waitlist subscriptions.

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

| Crate | Native tests | Regions | Functions | Lines |
| --- | ---: | ---: | ---: | ---: |
| `collateral-vault` | 174 | 93.82% | 91.06% | 94.13% |
| `lending-pool` | 72 | 93.93% | 96.47% | 95.53% |
| `liquidation-engine` | 61 | 91.55% | 86.84% | 93.03% |
| `oracle-adapter` | 80 | 94.16% | 90.24% | 96.10% |
| `deployment-factory` | 1 | 100.00% | 100.00% | 100.00% |
| `shared` | 27 | 93.88% | 80.00% | 95.51% |
| **Workspace total** | **415** | **93.67%** | **90.99%** | **94.89%** |

The 12 settlement cases are also run separately against WASMs; they are not additional native test cases. Formatting, Clippy, all five WASM builds, and the frontend build passed.

Coverage percentages are from `cargo llvm-cov --manifest-path contracts/Cargo.toml --workspace --all-features`.

To generate a report with `cargo-llvm-cov` installed:

```bash
npm run contracts:test:fixture
cargo llvm-cov --manifest-path contracts/Cargo.toml --workspace --all-features --summary-only
```

The [fuzz targets](fuzz/fuzz_targets) are preserved in a separate workspace for use with cargo-fuzz and nightly Rust; they were not exercised by migration validation.

## 📁 Repository structure

```text
Alien_Protocol/
├── contracts/
│   ├── Cargo.toml             # Protocol Rust workspace
│   ├── Cargo.lock             # Preserved protocol dependencies
│   ├── deployment-factory/   # Atomic deployment helper
│   ├── collateral-vault/     # Collateral custody and positions
│   ├── lending-pool/         # Borrowing and liquidity
│   ├── liquidation-engine/   # Position health and settlement
│   ├── oracle-adapter/       # RedStone/Reflector feeds
│   └── shared/               # Shared protocol library
├── docs/
│   ├── arch.md               # Architecture and operations
│   ├── contracts/            # Per-contract deep-dives
│   ├── migration.md          # Migration and initialization notes
│   └── oracle-sources.md     # Feed configuration and freshness
├── fuzz/                     # Standalone fuzz workspace
├── src/                      # Next.js WebApp, API adapters, generated clients
├── caatinga.config.ts         # Build, deployment, and bindings configuration
├── caatinga.artifacts.json    # Caatinga deployment records
├── rust-toolchain.toml       # Pinned Rust toolchain
├── package.json              # Caatinga, frontend, and test commands
└── README.md
```

The original local `Alien-Protocol/` folder remains a Git-ignored migration backup. It is not needed to build this repository.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, quality checks, and guidelines by area.

A good first step is to browse the [open issues](https://github.com/Alien-Protocol/Alien_Protocol/issues). For larger features or protocol changes, open an issue before implementation so the approach can be discussed with the maintainers.

## 🔐 Security

If you discover a security vulnerability, do not open a public issue that
exposes it. Follow the private reporting instructions in our
[Security Policy](SECURITY.md).

## 📄 License

Alien Protocol is open-source software licensed under the [Apache License, Version 2.0](LICENSE).

---

<p align="center">
  <strong>Building the credit layer for tokenized assets on Stellar.</strong>
</p>

<p align="center">
  If this project interests you, consider giving it a ⭐ and joining the conversation.
</p>
