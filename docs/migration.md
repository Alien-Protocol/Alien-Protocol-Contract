# Repository integration

The Rust workspace, five deployable Soroban contracts, shared library, Next.js application, and generated clients live in this repository. The [deployment guide](deployment.md) is the current reproducible procedure.

## Deployment and initialization

`caatinga.config.ts` defines an acyclic deployment graph: oracle → vault → pool → liquidation engine, plus the independent factory. Constructors bind initialization to the signing identity. Once every instance exists, four `postDeploy` hooks use Caatinga placeholders to initialize the protocol and resolve its cyclic runtime references without copying IDs.

Run `ctg deploy --no-wire` followed by `ctg wire` once on fresh instances. A normal full deployment runs wiring automatically. Never replay initialization on an already initialized deployment. Use the isolated rehearsal command in the deployment guide when verifying a clean setup.

| Contract | Initializer settings after admin |
| --- | --- |
| Oracle | Freshness threshold and named providers |
| Vault | Pool, oracle, and liquidation engine |
| Pool | Vault, oracle, seven-decimal borrow token, and interest rate |
| Liquidation engine | Vault, pool, and oracle |

Per-asset feeds and collateral risk parameters are separate configuration steps. The optional rehearsal lifecycle configures one collateral token and an illustrative Testnet price; it does not configure production price feeds.

## Frontend and deployment records

The application reads contract IDs only from environment settings. `ctg sync-env --network testnet` exports the selected artifact IDs into `.env`; it is an explicit deployment operation, not a runtime JSON fallback. Existing `.env.local` values can override `.env`, so keep them aligned. Database and email credentials are independent of contract bindings.

`ctg generate` creates deployment-bound TypeScript clients and provenance markers under `src/contracts/generated`. Local `npm run contracts:generate` uses built WASMs and removes the markers because local generation cannot establish which on-chain deployment they match. Do not hand-edit generated files.

The root artifacts preserve the existing application deployment and its version history. The separate [rehearsal artifacts](evidence/rehearsal.artifacts.json) record newly deployed instances. Their oracle hashes differ because the historical application oracle is not byte-identical to the current local build; this distinction must not be hidden by editing recorded hashes.
