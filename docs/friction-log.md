# Caatinga friction log

Observed while preparing this repository for the Multi-Contract & Composable DeFi challenge. The notes separate toolkit behavior, project integration, and environment restrictions.

| Step | Observed issue | Resolution |
| --- | --- | --- |
| Testnet deployment | A configured RPC URL without a corresponding passphrase caused Stellar CLI to reject deployment before submission. | Export both `STELLAR_RPC_URL` and `STELLAR_NETWORK_PASSPHRASE` explicitly. |
| Fresh artifacts | Deploying from an isolated directory with no artifacts file failed with `CAATINGA_ARTIFACT_NOT_FOUND`. | Initialize an empty version-2 artifacts file before the first deployment. The rehearsal script does this automatically. |
| Address arguments | Caatinga 3.14.1's alias detection recognizes G-addresses but treats C-addresses as identity-like strings. | Prefix resolved C-address hook values with a literal backslash; Caatinga removes it before passing the address to Stellar CLI. Use `--no-resolve-aliases` for explicit invocation arguments. |
| Cyclic composition | Vault and pool refer to each other, but a cyclic `dependsOn` graph cannot be topologically deployed. | Declare the acyclic deployment order and resolve runtime references through `postDeploy` after every ID exists. |
| Wiring replay | Contract initialization is one-time; `ctg wire` replays hooks rather than skipping already initialized contracts. | Use `deploy --no-wire` followed by one explicit `wire` on fresh instances. Inspect partial failures before retrying. |
| Smoke expectations | The freshness getter returns `3600`, not the JSON string `"3600"`. | Match the actual CLI representation. Smoke checks assert exact values and references, not merely reachability. |
| Copied artifacts | One imported oracle source/WASM path still used `../` from the older directory layout. | Corrected the two relative paths without changing contract IDs, hashes, or history. |
| Artifact/binding mismatch | Local generation and copied records produced `bindings unknown`. | Regenerate from the recorded deployment with `ctg generate`; never fabricate provenance markers. Local generation removes old markers. |
| SDK compatibility | Caatinga reports SDK 17.0.1 as newer than its last-tested SDK 16.0.1. The SDK generator omits error interfaces referenced by generated clients. | Caatinga's normalizer supplies those interfaces. The local generator mirrors that compatibility fix; run TypeScript and adapter checks after generation. |
| Next.js generated imports | SDK bindings use `.js` suffixes for sibling TypeScript files; the initial Turbopack build could not resolve them. | Use webpack extension aliases while leaving generated imports intact. |
| Build reproducibility | The original Google font loader required network access during build. | Bundled the same fonts locally. |
| Historical oracle hash | The application artifact records oracle hash `31a24f4b…`, while the current local build produces `1933cc1c…`. | Preserve the historical deployed hash; generate its bindings from that deployment. Record fresh local-build rehearsal contracts separately and verify their full on-chain hashes. |

The isolated rehearsal saves command output, status, addresses, and postconditions under `docs/evidence/`. Those records—not a manually edited status table—are the source of truth for its outcome.
