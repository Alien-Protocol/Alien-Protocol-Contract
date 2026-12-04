# Migration and initialization

Vault schema and contract upgrades, and the initialization order required for a fresh or upgraded deployment.

## Initialization order

1. Deploy the oracle. Initialize with the admin, a positive freshness window (seconds), and the provider map.
2. Deploy the vault. Initialize with admin, pool, oracle, and engine addresses.
3. Deploy the pool. Initialize with admin, vault, oracle, borrow token (7 decimals), and annual rate in basis points.
4. Deploy the engine. Initialize with admin, vault, pool, and oracle.
5. Verify all four configurations before supplying liquidity. See the [deployment guide](deployment.md).

The factory can perform deployment and initialization atomically; the Caatinga workflow deploys the instances directly.

## Contract upgrades

Authorize `upgrade(wasm_hash, expected_version)`, then call `finalize_upgrade()`. Finalization verifies the installed executable hash and the running code's version before publishing the upgrade event. The expected version must be the running version (emergency redeploy) or exactly one ahead.

`get_contract_version()` reports the running binary. Upgrade the vault, pool, engine, and oracle as a tested compatibility set. Regenerate client bindings from the release WASMs after any upgrade.

## Vault storage schema

Fresh vaults start at schema 3. Legacy vaults (schema 2) migrate in order:

1. Call `migrate_position_index(32)` repeatedly until it returns zero. Each call indexes up to 32 users and records its cursor. Balance mutations are blocked until completion.
2. Call `migrate(3)`.

Paged reads include legacy users throughout. Closing a position moves the final user into the vacated slot.

## Dependency rotation

- Switching the vault to a new pool requires the old pool to report zero outstanding principal.
- A pool with outstanding principal rejects a vault change.
- Verify every dependency address before and after rotation; simulate with zero-debt and active-position cases.
