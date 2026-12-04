# Submission checklist

Everything required for the Multi-Contract & Composable DeFi Challenge, in one place.

## Required links

| Deliverable | Link |
| --- | --- |
| Repository | https://github.com/Alien-Protocol/Alien_Protocol |
| Demo video (≤3 min) | https://youtu.be/PHatrAXizTw |

## Rules compliance

- [x] Three or more Soroban contracts with real cross-contract calls (vault, pool, oracle, engine, factory)
- [x] Deployment order and wiring defined in [caatinga.config.ts](../caatinga.config.ts)
- [x] Multi-contract deployment via `ctg deploy` and wiring via `ctg wire`
- [x] Cross-contract authorization tests: [pool integration](../contracts/collateral-vault/src/tests/test_pool_integration.rs), [engine integration](../contracts/liquidation-engine/src/tests/test_engine_integration.rs), [unauthorized engine rejection](../contracts/collateral-vault/src/tests/test_liquidation.rs)
- [x] Composability risks documented: [arch.md — Composability and upgrade risks](arch.md#composability-and-upgrade-risks)

## Deliverables

- [x] Public repository
- [x] Architecture diagram: [README — Architecture](../README.md#-architecture) and per-contract diagrams in [contracts/](contracts/)
- [x] caatinga.config.ts and generated artifacts ([caatinga.artifacts.json](../caatinga.artifacts.json))
- [x] Reproducible clean deployment procedure: [deployment.md](deployment.md)
- [x] Testnet demonstration with consistent `ctg status` output: `npm run contracts:status`
- [x] Demo video
- [x] Friction log: [friction-log.md](friction-log.md)

## Pre-submission verification

```bash
npm ci
npm run doctor
npm run contracts:build
npm test
npm run contracts:status
```

All five contracts must report deployed on Testnet and the workspace tests must pass before submitting.
