# Multi-Contract & Composable DeFi submission

- Repository: https://github.com/Alien-Protocol/Alien_Protocol
- Video demo: [Alien Protocol narrated demo](demo/Alien-Protocol-Narrated-Demo-HD.mp4)

The supplied recording is included in `docs/demo/`. Its MP4 metadata reports **3 minutes 26 seconds (206 seconds)**, exceeding the challenge's three-minute maximum by **26 seconds**. Replace it with a version of 180 seconds or less before submission. Duration was checked; the recording's visual and narrated content has not been reviewed. After pushing this file, its repository link will be publicly accessible. Repository visibility was verified through GitHub's unauthenticated API on 3 December 2026. Publish the completed local changes before sharing this checklist with judges.

## Requirement map

| Requirement | Evidence |
| --- | --- |
| At least three Soroban contracts with real cross-contract calls | [Pool borrowing](../contracts/lending-pool/src/borrow.rs), [vault pricing](../contracts/collateral-vault/src/risk.rs), [liquidation settlement](../contracts/liquidation-engine/src/liquidate.rs) |
| Architecture diagram | [README architecture](../README.md#-architecture) |
| Deployment order and wiring in configuration | [`dependsOn`, `postDeploy`, and smoke assertions](../caatinga.config.ts) |
| Multi-contract deployment and explicit `ctg wire` | [Clean deployment procedure](deployment.md), [rehearsal command log](evidence/rehearsal.log) |
| Generated, versioned deployment records | [Application artifacts](../caatinga.artifacts.json), [fresh rehearsal artifacts](evidence/rehearsal.artifacts.json) |
| Cross-contract authorization tests | [Unauthorized seizure tests](../contracts/collateral-vault/src/tests/test_liquidation.rs), [nested settlement and rollback tests](../contracts/liquidation-engine/src/tests/test_engine_integration.rs) |
| Dependency upgrades and reentrancy considerations | [Composability risks](arch.md#composability-and-upgrade-risks) |
| Consistent Testnet status | [Application status](evidence/application-status.txt), [rehearsal status](evidence/rehearsal-status.txt) |
| Testnet lending demonstration | [Rehearsal results and final balances](evidence/rehearsal.json) |
| Local validation | [Test and integration check results](evidence/validation.json) |
| Caatinga friction log | [Observed issues and resolutions](friction-log.md) |

## What the recorded rehearsal proves

The automated rehearsal starts with empty deployment artifacts in an isolated directory, deploys five new contract instances, runs `ctg wire`, checks 15 expected values, generates bindings, and checks status and on-chain WASM hashes. Its optional lifecycle uses real Testnet token transfers and pool → vault → oracle calls, then repays and withdraws to zero final debt, collateral, and supply. Testnet CETES is assigned an illustrative 0.06 price by the demo admin; this is not proof of a fresh external market feed.

The current application and rehearsal are distinct deployments. Root `.env` and application artifacts remain unchanged by the rehearsal. The evidence names both sets explicitly. The factory is a fifth deployable utility; it is not incorrectly counted as part of the lending call chain.

## Suggested video sequence (under three minutes)

1. Show the architecture and the actual pool → vault → oracle calls.
2. Show `dependsOn`, placeholder-based `postDeploy` initialization, and the completed `ctg wire` output.
3. Show the successful Testnet lending lifecycle or the recorded transaction output and postconditions.
4. Show `ctg status` with fresh bindings, authorization test results, and the repository/friction-log links.

Never show private keys, database URLs, or `.env` contents in the recording. A video recorded before the wiring changes should include updated orchestration evidence before submission.
