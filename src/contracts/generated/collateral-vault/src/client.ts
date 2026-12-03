import {VaultError, CollateralAsset, Position, PauseFlag, AssetConfig, ContractEvent} from './types.js';
import {Result, Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address, xdr} from '@stellar/stellar-sdk';

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export interface Client {
  deposit({ user, asset, amount }: { user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  migrate({ target_storage_schema_version }: { target_storage_schema_version: number }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  upgrade({ wasm_hash, expected_version }: { wasm_hash: Uint8Array; expected_version: number }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  withdraw({ user, asset, amount }: { user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_admin(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  set_admin({ new_admin }: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_oracle(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  initialize({ admin, lending_pool, oracle, liquidation_engine }: { admin: string | Address; lending_pool: string | Address; oracle: string | Address; liquidation_engine: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  set_oracle({ oracle }: { oracle: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  seize_batch({ liquidation_engine, user, pool, oracle, basket }: { liquidation_engine: string | Address; user: string | Address; pool: string | Address; oracle: string | Address; basket: Array<CollateralAsset> }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_position({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Position>>;
  can_originate({ pool }: { pool: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  pause_operation({ operation, reason }: { operation: PauseFlag; reason: string }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  finalize_upgrade(options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_asset_config({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<AssetConfig, VaultError>>>;
  get_lending_pool(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  seize_collateral({ liquidation_engine, user, asset, amount }: { liquidation_engine: string | Address; user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  set_asset_config({ asset, token_decimals, oracle_price_decimals, max_ltv_bps, liquidation_threshold_bps }: { asset: string | Address; token_decimals: number; oracle_price_decimals: number; max_ltv_bps: number; liquidation_threshold_bps: number }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  set_lending_pool({ lending_pool }: { lending_pool: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_all_positions(options?: MethodOptions): Promise<AssembledTransaction<Array<Position>>>;
  get_health_factor({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  unpause_operation({ operation }: { operation: PauseFlag }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_position_index(options?: MethodOptions): Promise<AssembledTransaction<Array<string>>>;
  /**
   * Reads up to 64 positions from the active index at the current ledger.
   */
  get_positions_page({ offset, limit }: { offset: number; limit: number }, options?: MethodOptions): Promise<AssembledTransaction<Array<Position>>>;
  is_supported_asset({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  is_withdrawal_safe({ user, asset, amount }: { user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  add_supported_asset({ asset, config }: { asset: string | Address; config: AssetConfig }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  /**
   * Returns `true` if `operation` is currently paused on this vault.
   *
   * Read-only and callable by anyone; the liquidation engine uses it to
   * refuse liquidations while `PauseFlag::Liquidation` is set.
   */
  is_operation_paused({ operation }: { operation: PauseFlag }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  get_collateral_value({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_contract_version(options?: MethodOptions): Promise<AssembledTransaction<number>>;
  get_position_balance({ user, asset }: { user: string | Address; asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_liquidation_engine(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  /**
   * Quotes health for a supplied debt without calling back into the pool.
   */
  health_factor_for_debt({ user, debt }: { user: string | Address; debt: bigint }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  migrate_position_index({ limit }: { limit: number }, options?: MethodOptions): Promise<AssembledTransaction<number>>;
  remove_supported_asset({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  set_liquidation_engine({ engine }: { engine: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], VaultError>>>;
  get_storage_schema_version(options?: MethodOptions): Promise<AssembledTransaction<number>>;
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAAAAAAAAAAAHZGVwb3NpdAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAA", "AAAAAAAAAAAAAAAHbWlncmF0ZQAAAAABAAAAAAAAAB10YXJnZXRfc3RvcmFnZV9zY2hlbWFfdmVyc2lvbgAAAAAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAAAAAAAHdXBncmFkZQAAAAACAAAAAAAAAAl3YXNtX2hhc2gAAAAAAAPuAAAAIAAAAAAAAAAQZXhwZWN0ZWRfdmVyc2lvbgAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAAAAAAAId2l0aGRyYXcAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAA", "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==", "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAxsZW5kaW5nX3Bvb2wAAAATAAAAAAAAAAZvcmFjbGUAAAAAABMAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==", "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAALc2VpemVfYmF0Y2gAAAAABQAAAAAAAAASbGlxdWlkYXRpb25fZW5naW5lAAAAAAATAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAEcG9vbAAAABMAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAGYmFza2V0AAAAAAPqAAAH0AAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAAMZ2V0X3Bvc2l0aW9uAAAAAQAAAAAAAAAEdXNlcgAAABMAAAABAAAH0AAAAAhQb3NpdGlvbg==", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAANY2FuX29yaWdpbmF0ZQAAAAAAAAEAAAAAAAAABHBvb2wAAAATAAAAAQAAAAE=", "AAAAAAAAAAAAAAAPcGF1c2Vfb3BlcmF0aW9uAAAAAAIAAAAAAAAACW9wZXJhdGlvbgAAAAAAB9AAAAAJUGF1c2VGbGFnAAAAAAAAAAAAAAZyZWFzb24AAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAAAAAAAQZmluYWxpemVfdXBncmFkZQAAAAAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAAAAAAAQZ2V0X2Fzc2V0X2NvbmZpZwAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAPpAAAH0AAAAAtBc3NldENvbmZpZwAAAAfQAAAAClZhdWx0RXJyb3IAAA==", "AAAAAAAAAAAAAAAQZ2V0X2xlbmRpbmdfcG9vbAAAAAAAAAABAAAD6AAAABM=", "AAAAAAAAAAAAAAAQc2VpemVfY29sbGF0ZXJhbAAAAAQAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAAAAAAEdXNlcgAAABMAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAAQc2V0X2Fzc2V0X2NvbmZpZwAAAAUAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQAAAAAAAAAFW9yYWNsZV9wcmljZV9kZWNpbWFscwAAAAAAAAQAAAAAAAAAC21heF9sdHZfYnBzAAAAAAQAAAAAAAAAGWxpcXVpZGF0aW9uX3RocmVzaG9sZF9icHMAAAAAAAAEAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAAQc2V0X2xlbmRpbmdfcG9vbAAAAAEAAAAAAAAADGxlbmRpbmdfcG9vbAAAABMAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAAAAAAARZ2V0X2FsbF9wb3NpdGlvbnMAAAAAAAAAAAAAAQAAA+oAAAfQAAAACFBvc2l0aW9u", "AAAAAAAAAAAAAAARZ2V0X2hlYWx0aF9mYWN0b3IAAAAAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAAL", "AAAAAAAAAAAAAAARdW5wYXVzZV9vcGVyYXRpb24AAAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==", "AAAAAAAAAAAAAAASZ2V0X3Bvc2l0aW9uX2luZGV4AAAAAAAAAAAAAQAAA+oAAAAT", "AAAAAAAAAEVSZWFkcyB1cCB0byA2NCBwb3NpdGlvbnMgZnJvbSB0aGUgYWN0aXZlIGluZGV4IGF0IHRoZSBjdXJyZW50IGxlZGdlci4AAAAAAAASZ2V0X3Bvc2l0aW9uc19wYWdlAAAAAAACAAAAAAAAAAZvZmZzZXQAAAAAAAQAAAAAAAAABWxpbWl0AAAAAAAABAAAAAEAAAPqAAAH0AAAAAhQb3NpdGlvbg==", "AAAAAAAAAAAAAAASaXNfc3VwcG9ydGVkX2Fzc2V0AAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAQ==", "AAAAAAAAAAAAAAASaXNfd2l0aGRyYXdhbF9zYWZlAAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAAAQ==", "AAAAAAAAAAAAAAATYWRkX3N1cHBvcnRlZF9hc3NldAAAAAACAAAAAAAAAAVhc3NldAAAAAAAABMAAAAAAAAABmNvbmZpZwAAAAAH0AAAAAtBc3NldENvbmZpZwAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=", "AAAAAAAAAMBSZXR1cm5zIGB0cnVlYCBpZiBgb3BlcmF0aW9uYCBpcyBjdXJyZW50bHkgcGF1c2VkIG9uIHRoaXMgdmF1bHQuCgpSZWFkLW9ubHkgYW5kIGNhbGxhYmxlIGJ5IGFueW9uZTsgdGhlIGxpcXVpZGF0aW9uIGVuZ2luZSB1c2VzIGl0IHRvCnJlZnVzZSBsaXF1aWRhdGlvbnMgd2hpbGUgYFBhdXNlRmxhZzo6TGlxdWlkYXRpb25gIGlzIHNldC4AAAATaXNfb3BlcmF0aW9uX3BhdXNlZAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAAB", "AAAAAAAAAAAAAAAUZ2V0X2NvbGxhdGVyYWxfdmFsdWUAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAAL", "AAAAAAAAAAAAAAAUZ2V0X2NvbnRyYWN0X3ZlcnNpb24AAAAAAAAAAQAAAAQ=", "AAAAAAAAAAAAAAAUZ2V0X3Bvc2l0aW9uX2JhbGFuY2UAAAACAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAs=", "AAAAAAAAAAAAAAAWZ2V0X2xpcXVpZGF0aW9uX2VuZ2luZQAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAEVRdW90ZXMgaGVhbHRoIGZvciBhIHN1cHBsaWVkIGRlYnQgd2l0aG91dCBjYWxsaW5nIGJhY2sgaW50byB0aGUgcG9vbC4AAAAAAAAWaGVhbHRoX2ZhY3Rvcl9mb3JfZGVidAAAAAAAAgAAAAAAAAAEdXNlcgAAABMAAAAAAAAABGRlYnQAAAALAAAAAQAAAAs=", "AAAAAAAAAAAAAAAWbWlncmF0ZV9wb3NpdGlvbl9pbmRleAAAAAAAAQAAAAAAAAAFbGltaXQAAAAAAAAEAAAAAQAAAAQ=", "AAAAAAAAAAAAAAAWcmVtb3ZlX3N1cHBvcnRlZF9hc3NldAAAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAAWc2V0X2xpcXVpZGF0aW9uX2VuZ2luZQAAAAAAAQAAAAAAAAAGZW5naW5lAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA", "AAAAAAAAAAAAAAAaZ2V0X3N0b3JhZ2Vfc2NoZW1hX3ZlcnNpb24AAAAAAAAAAAABAAAABA==", "AAAAAgAAAThTdG9yYWdlIGtleXMgZm9yIHBlcnNpc3RlbnQgY29udHJhY3Qgc3RhdGUuCgpFYWNoIGV4dGVybmFsIGRlcGVuZGVuY3kgaGFzIGV4YWN0bHkgb25lIGNhbm9uaWNhbCBrZXk6Ci0gYEFkbWluYCDigJQgY29udHJhY3QgYWRtaW5pc3RyYXRvcgotIGBMZW5kaW5nUG9vbGAg4oCUIGxlbmRpbmcgcG9vbCAvIGRlYnQgc291cmNlCi0gYE9yYWNsZWAg4oCUIHByaWNlIG9yYWNsZSBhZGFwdGVyCi0gYExpcXVpZGF0aW9uRW5naW5lYCDigJQgYXV0aG9yaXplZCBsaXF1aWRhdGlvbiBlbmdpbmUKLSBgUGF1c2VkYCDigJQgY2lyY3VpdC1icmVha2VyIGZsYWcAAAAAAAAAB0RhdGFLZXkAAAAAEwAAAAAAAAARQWRtaW4gYWRkcmVzcyBrZXkAAAAAAAAFQWRtaW4AAAAAAAAAAAAAHkNhbm9uaWNhbCBsZW5kaW5nIHBvb2wgYWRkcmVzcwAAAAAAC0xlbmRpbmdQb29sAAAAAAEAAABBU3VwcG9ydGVkIGFzc2V0IGtleTogc3RvcmVzIHdoZXRoZXIgYSBzcGVjaWZpYyBhc3NldCBpcyBzdXBwb3J0ZWQAAAAAAAAOU3VwcG9ydGVkQXNzZXQAAAAAAAEAAAATAAAAAQAAADJBc3NldCBjb25maWd1cmF0aW9uIGZvciBhIHNwZWNpZmljIHN1cHBvcnRlZCBhc3NldAAAAAAAC0Fzc2V0Q29uZmlnAAAAAAEAAAATAAAAAAAAABxMaXN0IG9mIGFsbCBzdXBwb3J0ZWQgYXNzZXRzAAAAD1N1cHBvcnRlZEFzc2V0cwAAAAABAAAAPlBvc2l0aW9uIGtleTogc3RvcmVzIGJhbGFuY2UgZm9yIGEgdXNlcidzIHBvc2l0aW9uIGluIGFuIGFzc2V0AAAAAAAIUG9zaXRpb24AAAACAAAAEwAAABMAAAAAAAAAOlBvc2l0aW9uIGluZGV4IGtleTogdHJhY2tzIGFsbCB1c2VycyB3aXRoIGFjdGl2ZSBwb3NpdGlvbnMAAAAAAA1Qb3NpdGlvbkluZGV4AAAAAAAAAAAAAAAAAAANUG9zaXRpb25Db3VudAAAAAAAAAEAAAAAAAAADFBvc2l0aW9uU2xvdAAAAAEAAAAEAAAAAQAAAAAAAAAIVXNlclNsb3QAAAABAAAAEwAAAAEAAAAAAAAADEFzc2V0SG9sZGVycwAAAAEAAAATAAAAAAAAAAAAAAALSW5kZXhDdXJzb3IAAAAAAAAAAAAAAAAOUGVuZGluZ1VwZ3JhZGUAAAAAAAEAAAAyVHJhY2tzIHdoaWNoIGFzc2V0cyBhIHVzZXIgaGFzIGV2ZXIgZGVwb3NpdGVkIGludG8AAAAAAApVc2VyQXNzZXRzAAAAAAABAAAAEwAAAAAAAAAWT3JhY2xlIGFkYXB0ZXIgYWRkcmVzcwAAAAAABk9yYWNsZQAAAAAAAAAAABpMaXF1aWRhdGlvbiBlbmdpbmUgYWRkcmVzcwAAAAAAEUxpcXVpZGF0aW9uRW5naW5lAAAAAAAAAAAAABRDb250cmFjdCB2ZXJzaW9uIGtleQAAAA9Db250cmFjdFZlcnNpb24AAAAAAAAAABpTdG9yYWdlIHNjaGVtYSB2ZXJzaW9uIGtleQAAAAAAFFN0b3JhZ2VTY2hlbWFWZXJzaW9uAAAAAAAAAC1CaXRtYXNrIG9mIHBhdXNlZCBvcGVyYXRpb25zIChncmFudWxhciBwYXVzZSkAAAAAAAAJUGF1c2VNYXNrAAAA", "AAAAAgAAAM1JZGVudGlmaWVzIHdoaWNoIG9wZXJhdGlvbiBjYXRlZ29yeSB0byBwYXVzZSBvciB1bnBhdXNlLgpFYWNoIHZhcmlhbnQgbWFwcyB0byBhIHNpbmdsZSBiaXQgaW4gdGhlIHBhdXNlIGJpdG1hc2sgc3RvcmVkIGluIHBlcnNpc3RlbnQKc3RvcmFnZSwgbWFraW5nIHRoZSBzeXN0ZW0gY29tcGFjdCBhbmQgZXh0ZW5zaWJsZSBmb3IgZnV0dXJlIG9wZXJhdGlvbnMuAAAAAAAAAAAAAAlQYXVzZUZsYWcAAAAAAAAFAAAAAAAAAAAAAAAHRGVwb3NpdAAAAAAAAAAAAAAAAAZCb3Jyb3cAAAAAAAAAAAAAAAAACFdpdGhkcmF3AAAAAAAAAAAAAAALTGlxdWlkYXRpb24AAAAAAAAAAAAAAAAIUmVjb3Zlcnk=", "AAAABAAAAAAAAAAAAAAAClZhdWx0RXJyb3IAAAAAABwAAAAAAAAADUludmFsaWRJbnB1dHMAAAAAAAABAAAAAAAAAAtWYXVsdFBhdXNlZAAAAAACAAAAAAAAABBVbnN1cHBvcnRlZEFzc2V0AAAAAwAAAAAAAAAQQWxyZWFkeVN1cHBvcnRlZAAAAAQAAAAAAAAADUFzc2V0Tm90Rm91bmQAAAAAAAAFAAAAAAAAAApOb1Bvc2l0aW9uAAAAAAAGAAAAAAAAAApTdGFsZVByaWNlAAAAAAAHAAAAAAAAAAxVbmF1dGhvcml6ZWQAAAAIAAAAAAAAAA5Ob3RJbml0aWFsaXplZAAAAAAACQAAAAAAAAAXQmVsb3dNaW5Db2xsYXRlcmFsUmF0aW8AAAAACgAAAAAAAAAMQWxyZWFkeUFkbWluAAAACwAAAAAAAAANQWxyZWFkeVBhdXNlZAAAAAAAAAwAAAAAAAAACU5vdFBhdXNlZAAAAAAAAA0AAAAAAAAAEkFscmVhZHlJbml0aWFsaXplZAAAAAAADgAAAAAAAAAOSW52YWxpZEFkZHJlc3MAAAAAAA8AAAAAAAAAE1VwZ3JhZGVVbmF1dGhvcml6ZWQAAAAAEAAAAAAAAAAXTWlncmF0aW9uQWxyZWFkeUFwcGxpZWQAAAAAEQAAAAAAAAAQTWlncmF0aW9uU2tpcHBlZAAAABIAAAAAAAAAE01pZ3JhdGlvbk91dE9mT3JkZXIAAAAAEwAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAABQAAAAAAAAAFkluc3VmZmljaWVudENvbGxhdGVyYWwAAAAAABUAAAAAAAAAEkludmFsaWRBc3NldENvbmZpZwAAAAAAFgAAAAAAAAARSW1tdXRhYmxlTWV0YWRhdGEAAAAAAAAXAAAAAAAAAA5Ob3RJbXBsZW1lbnRlZAAAAAAAGAAAAAAAAAAVQXNzZXRIYXNPcGVuUG9zaXRpb25zAAAAAAAAGQAAAAAAAAAPTm90TGlxdWlkYXRhYmxlAAAAABoAAAAAAAAAD091dHN0YW5kaW5nRGVidAAAAAAbAAAAAAAAABZJbmRleE1pZ3JhdGlvblJlcXVpcmVkAAAAAAAc", "AAAABQAAAAAAAAAAAAAACURlcG9zaXRlZAAAAAAAAAEAAAAJZGVwb3NpdGVkAAAAAAAAAwAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAACVdpdGhkcmF3bgAAAAAAAAEAAAAJd2l0aGRyYXduAAAAAAAAAwAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAACkFzc2V0QWRkZWQAAAAAAAEAAAALYXNzZXRfYWRkZWQAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAI=", "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAAMbGVuZGluZ19wb29sAAAAEwAAAAAAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAAAAAAC", "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADEFzc2V0UmVtb3ZlZAAAAAEAAAANYXNzZXRfcmVtb3ZlZAAAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAAC", "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAPoAAAAEwAAAAAAAAAAAAAACm5ld19vcmFjbGUAAAAAABMAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAD09wZXJhdGlvblBhdXNlZAAAAAABAAAAEG9wZXJhdGlvbl9wYXVzZWQAAAADAAAAAAAAAAJieQAAAAAAEwAAAAEAAAAAAAAACW9wZXJhdGlvbgAAAAAAABEAAAABAAAAAAAAAAZyZWFzb24AAAAAABEAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAD1N0b3JhZ2VNaWdyYXRlZAAAAAABAAAAEHN0b3JhZ2VfbWlncmF0ZWQAAAADAAAAAAAAAAVhY3RvcgAAAAAAABMAAAAAAAAAAAAAABpvbGRfc3RvcmFnZV9zY2hlbWFfdmVyc2lvbgAAAAAABAAAAAAAAAAAAAAAGm5ld19zdG9yYWdlX3NjaGVtYV92ZXJzaW9uAAAAAAAEAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAAEENvbGxhdGVyYWxTZWl6ZWQAAAABAAAAEWNvbGxhdGVyYWxfc2VpemVkAAAAAAAABAAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAAAAABJsaXF1aWRhdGlvbl9lbmdpbmUAAAAAABMAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAEENvbnRyYWN0VXBncmFkZWQAAAABAAAAEWNvbnRyYWN0X3VwZ3JhZGVkAAAAAAAABAAAAAAAAAAFYWN0b3IAAAAAAAATAAAAAAAAAAAAAAAUb2xkX2NvbnRyYWN0X3ZlcnNpb24AAAAEAAAAAAAAAAAAAAAUbmV3X2NvbnRyYWN0X3ZlcnNpb24AAAAEAAAAAAAAAAAAAAAJd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAEU9wZXJhdGlvblVucGF1c2VkAAAAAAAAAQAAABJvcGVyYXRpb25fdW5wYXVzZWQAAAAAAAIAAAAAAAAAAmJ5AAAAAAATAAAAAQAAAAAAAAAJb3BlcmF0aW9uAAAAAAAAEQAAAAEAAAAC", "AAAABQAAAAAAAAAAAAAAEkFzc2V0Q29uZmlnVXBkYXRlZAAAAAAAAQAAABRhc3NldF9jb25maWdfdXBkYXRlZAAAAAUAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAAAAAADnRva2VuX2RlY2ltYWxzAAAAAAAEAAAAAAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAAAAAAC21heF9sdHZfYnBzAAAAAAQAAAAAAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAAC", "AAAABQAAAAAAAAAAAAAAEkxlbmRpbmdQb29sVXBkYXRlZAAAAAAAAQAAABRsZW5kaW5nX3Bvb2xfdXBkYXRlZAAAAAIAAAAAAAAACG9sZF9wb29sAAAD6AAAABMAAAAAAAAAAAAAAAhuZXdfcG9vbAAAABMAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAGExpcXVpZGF0aW9uRW5naW5lVXBkYXRlZAAAAAEAAAAabGlxdWlkYXRpb25fZW5naW5lX3VwZGF0ZWQAAAAAAAIAAAAAAAAACm9sZF9lbmdpbmUAAAAAA+gAAAATAAAAAAAAAAAAAAAKbmV3X2VuZ2luZQAAAAAAEwAAAAAAAAAC", "AAAAAQAAAAAAAAAAAAAABERlYnQAAAAEAAAAAAAAABBhY2NydWVkX2ludGVyZXN0AAAACwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAAAAAA9sYXN0X2FjY3J1YWxfYXQAAAAABgAAAAAAAAAJcHJpbmNpcGFsAAAAAAAACw==", "AAAAAQAAADpSZXByZXNlbnRzIGEgdXNlcidzIGNvbGxhdGVyYWwgcG9zaXRpb24gYWNyb3NzIGFsbCBhc3NldHMuAAAAAAAAAAAACFBvc2l0aW9uAAAAAgAAAAAAAAAKY29sbGF0ZXJhbAAAAAAD6gAAB9AAAAAPQ29sbGF0ZXJhbEFzc2V0AAAAAAAAAAAEdXNlcgAAABM=", "AAAAAQAAAAAAAAAAAAAACVByaWNlRGF0YQAAAAAAAAMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=", "AAAAAQAAADJQcm90b2NvbC13aWRlIGNvbmZpZ3VyYXRpb24gZm9yIGEgc3VwcG9ydGVkIGFzc2V0LgAAAAAAAAAAAAtBc3NldENvbmZpZwAAAAAEAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAALbWF4X2x0dl9icHMAAAAABAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQ=", "AAAAAQAAADRSZXByZXNlbnRzIGEgc2luZ2xlIGNvbGxhdGVyYWwgYXNzZXQgaGVsZCBieSBhIHVzZXIuAAAAAAAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAgAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAVhc3NldAAAAAAAABM=", "AAAABAAAAAAAAAAAAAAAC1NoYXJlZEVycm9yAAAAAAUAAAAAAAAACE92ZXJmbG93AAAAAQAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAIAAAAAAAAACkludmFsaWRCcHMAAAAAAAMAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAEAAAAAAAAAA5EaXZpc2lvbkJ5WmVybwAAAAAABQ=="]),
      options
    );
  }

   static deploy<T = Client>({ admin }: { admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({ admin }, options);
  }
  public readonly fromJson = {
    deposit : this.txFromJson<void>,  migrate : this.txFromJson<Result<[], VaultError>>,  upgrade : this.txFromJson<Result<[], VaultError>>,  withdraw : this.txFromJson<void>,  get_admin : this.txFromJson<string | null>,  set_admin : this.txFromJson<Result<[], VaultError>>,  get_oracle : this.txFromJson<string | null>,  initialize : this.txFromJson<Result<[], VaultError>>,  set_oracle : this.txFromJson<Result<[], VaultError>>,  seize_batch : this.txFromJson<Result<[], VaultError>>,  get_position : this.txFromJson<Position>,  can_originate : this.txFromJson<boolean>,  pause_operation : this.txFromJson<Result<[], VaultError>>,  finalize_upgrade : this.txFromJson<Result<[], VaultError>>,  get_asset_config : this.txFromJson<Result<AssetConfig, VaultError>>,  get_lending_pool : this.txFromJson<string | null>,  seize_collateral : this.txFromJson<Result<[], VaultError>>,  set_asset_config : this.txFromJson<Result<[], VaultError>>,  set_lending_pool : this.txFromJson<Result<[], VaultError>>,  get_all_positions : this.txFromJson<Array<Position>>,  get_health_factor : this.txFromJson<bigint>,  unpause_operation : this.txFromJson<Result<[], VaultError>>,  get_position_index : this.txFromJson<Array<string>>,  get_positions_page : this.txFromJson<Array<Position>>,  is_supported_asset : this.txFromJson<boolean>,  is_withdrawal_safe : this.txFromJson<boolean>,  add_supported_asset : this.txFromJson<Result<[], VaultError>>,  is_operation_paused : this.txFromJson<boolean>,  get_collateral_value : this.txFromJson<bigint>,  get_contract_version : this.txFromJson<number>,  get_position_balance : this.txFromJson<bigint>,  get_liquidation_engine : this.txFromJson<string | null>,  health_factor_for_debt : this.txFromJson<bigint>,  migrate_position_index : this.txFromJson<number>,  remove_supported_asset : this.txFromJson<Result<[], VaultError>>,  set_liquidation_engine : this.txFromJson<Result<[], VaultError>>,  get_storage_schema_version : this.txFromJson<number>
  };

  /** @deprecated Use fromJson instead. */
  public readonly fromJSON = this.fromJson;

  /**
   * Parse a raw contract event (topics + data) into a typed {@link ContractEvent}.
   */
  parseEvent(topics: xdr.ScVal[] | string[], data: xdr.ScVal | string): ContractEvent | undefined {
    return this.spec.parseEvent(topics, data) as ContractEvent | undefined;
  }
  /**
   * Build a topics filter row for the "Deposited" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  depositedEventFilter(topicValues?: { user?: string | Address; asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Deposited", topicValues);
  }
  /**
   * Build a topics filter row for the "Withdrawn" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  withdrawnEventFilter(topicValues?: { user?: string | Address; asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Withdrawn", topicValues);
  }
  /**
   * Build a topics filter row for the "AssetAdded" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  assetAddedEventFilter(topicValues?: { asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("AssetAdded", topicValues);
  }
  /**
   * Build a topics filter row for the "Initialized" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  initializedEventFilter(): string[] {
    return this.spec.eventTopicFilter("Initialized");
  }
  /**
   * Build a topics filter row for the "AdminChanged" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  adminChangedEventFilter(): string[] {
    return this.spec.eventTopicFilter("AdminChanged");
  }
  /**
   * Build a topics filter row for the "AssetRemoved" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  assetRemovedEventFilter(topicValues?: { asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("AssetRemoved", topicValues);
  }
  /**
   * Build a topics filter row for the "OracleUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  oracleUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("OracleUpdated");
  }
  /**
   * Build a topics filter row for the "OperationPaused" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  operationPausedEventFilter(topicValues?: { by?: string | Address; operation?: string }): string[] {
    return this.spec.eventTopicFilter("OperationPaused", topicValues);
  }
  /**
   * Build a topics filter row for the "StorageMigrated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  storageMigratedEventFilter(): string[] {
    return this.spec.eventTopicFilter("StorageMigrated");
  }
  /**
   * Build a topics filter row for the "CollateralSeized" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  collateralSeizedEventFilter(topicValues?: { user?: string | Address; asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("CollateralSeized", topicValues);
  }
  /**
   * Build a topics filter row for the "ContractUpgraded" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  contractUpgradedEventFilter(): string[] {
    return this.spec.eventTopicFilter("ContractUpgraded");
  }
  /**
   * Build a topics filter row for the "OperationUnpaused" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  operationUnpausedEventFilter(topicValues?: { by?: string | Address; operation?: string }): string[] {
    return this.spec.eventTopicFilter("OperationUnpaused", topicValues);
  }
  /**
   * Build a topics filter row for the "AssetConfigUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  assetConfigUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("AssetConfigUpdated");
  }
  /**
   * Build a topics filter row for the "LendingPoolUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  lendingPoolUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("LendingPoolUpdated");
  }
  /**
   * Build a topics filter row for the "LiquidationEngineUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  liquidationEngineUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("LiquidationEngineUpdated");
  }
}