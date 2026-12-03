import { Buffer } from "buffer";
import { Address } from "@stellar/stellar-sdk";
import {
  AssembledTransaction,
  Client as ContractClient,
  ClientOptions as ContractClientOptions,
  MethodOptions,
  Result,
  Spec as ContractSpec,
} from "@stellar/stellar-sdk/contract";
import type {
  u32,
  i32,
  u64,
  i64,
  u128,
  i128,
  u256,
  i256,
  Option,
  Timepoint,
  Duration,
} from "@stellar/stellar-sdk/contract";
export * from "@stellar/stellar-sdk";
export * as contract from "@stellar/stellar-sdk/contract";
export * as rpc from "@stellar/stellar-sdk/rpc";

if (typeof window !== "undefined") {
  //@ts-ignore Buffer exists
  window.Buffer = window.Buffer || Buffer;
}




/**
 * Storage keys for persistent contract state.
 * 
 * Each external dependency has exactly one canonical key:
 * - `Admin` — contract administrator
 * - `LendingPool` — lending pool / debt source
 * - `Oracle` — price oracle adapter
 * - `LiquidationEngine` — authorized liquidation engine
 * - `Paused` — circuit-breaker flag
 */
export type DataKey = {tag: "Admin", values: void} | {tag: "LendingPool", values: void} | {tag: "SupportedAsset", values: readonly [string]} | {tag: "AssetConfig", values: readonly [string]} | {tag: "SupportedAssets", values: void} | {tag: "Position", values: readonly [string, string]} | {tag: "PositionIndex", values: void} | {tag: "PositionCount", values: void} | {tag: "PositionSlot", values: readonly [u32]} | {tag: "UserSlot", values: readonly [string]} | {tag: "AssetHolders", values: readonly [string]} | {tag: "IndexCursor", values: void} | {tag: "PendingUpgrade", values: void} | {tag: "UserAssets", values: readonly [string]} | {tag: "Oracle", values: void} | {tag: "LiquidationEngine", values: void} | {tag: "ContractVersion", values: void} | {tag: "StorageSchemaVersion", values: void} | {tag: "PauseMask", values: void};

/**
 * Identifies which operation category to pause or unpause.
 * Each variant maps to a single bit in the pause bitmask stored in persistent
 * storage, making the system compact and extensible for future operations.
 */
export type PauseFlag = {tag: "Deposit", values: void} | {tag: "Borrow", values: void} | {tag: "Withdraw", values: void} | {tag: "Liquidation", values: void} | {tag: "Recovery", values: void};

export const VaultError = {
  1: {message:"InvalidInputs"},
  2: {message:"VaultPaused"},
  3: {message:"UnsupportedAsset"},
  4: {message:"AlreadySupported"},
  5: {message:"AssetNotFound"},
  6: {message:"NoPosition"},
  7: {message:"StalePrice"},
  8: {message:"Unauthorized"},
  9: {message:"NotInitialized"},
  10: {message:"BelowMinCollateralRatio"},
  11: {message:"AlreadyAdmin"},
  12: {message:"AlreadyPaused"},
  13: {message:"NotPaused"},
  14: {message:"AlreadyInitialized"},
  15: {message:"InvalidAddress"},
  16: {message:"UpgradeUnauthorized"},
  17: {message:"MigrationAlreadyApplied"},
  18: {message:"MigrationSkipped"},
  19: {message:"MigrationOutOfOrder"},
  20: {message:"InvalidAmount"},
  21: {message:"InsufficientCollateral"},
  22: {message:"InvalidAssetConfig"},
  23: {message:"ImmutableMetadata"},
  24: {message:"NotImplemented"},
  25: {message:"AssetHasOpenPositions"},
  26: {message:"NotLiquidatable"},
  27: {message:"OutstandingDebt"},
  28: {message:"IndexMigrationRequired"}
}

















export interface Debt {
  accrued_interest: i128;
  interest_rate_bps: u32;
  last_accrual_at: u64;
  principal: i128;
}


/**
 * Represents a user's collateral position across all assets.
 */
export interface Position {
  collateral: Array<CollateralAsset>;
  user: string;
}


export interface PriceData {
  price: i128;
  timestamp: u64;
  write_timestamp: u64;
}


/**
 * Protocol-wide configuration for a supported asset.
 */
export interface AssetConfig {
  liquidation_threshold_bps: u32;
  max_ltv_bps: u32;
  oracle_price_decimals: u32;
  token_decimals: u32;
}


/**
 * Represents a single collateral asset held by a user.
 */
export interface CollateralAsset {
  amount: i128;
  asset: string;
}

export const SharedError = {
  1: {message:"Overflow"},
  2: {message:"InvalidAmount"},
  3: {message:"InvalidBps"},
  4: {message:"NotImplemented"},
  5: {message:"DivisionByZero"}
}

export interface Client {
  /**
   * Construct and simulate a deposit transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  deposit: ({user, asset, amount}: {user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a migrate transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  migrate: ({target_storage_schema_version}: {target_storage_schema_version: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a upgrade transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  upgrade: ({wasm_hash, expected_version}: {wasm_hash: Buffer, expected_version: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a withdraw transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  withdraw: ({user, asset, amount}: {user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a get_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_admin: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a set_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_admin: ({new_admin}: {new_admin: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_oracle transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_oracle: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  initialize: ({admin, lending_pool, oracle, liquidation_engine}: {admin: string, lending_pool: string, oracle: string, liquidation_engine: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_oracle transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_oracle: ({oracle}: {oracle: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a seize_batch transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  seize_batch: ({liquidation_engine, user, pool, oracle, basket}: {liquidation_engine: string, user: string, pool: string, oracle: string, basket: Array<CollateralAsset>}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_position transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_position: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<Position>>

  /**
   * Construct and simulate a can_originate transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  can_originate: ({pool}: {pool: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a pause_operation transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  pause_operation: ({operation, reason}: {operation: PauseFlag, reason: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a finalize_upgrade transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  finalize_upgrade: (options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_asset_config transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_asset_config: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<AssetConfig>>>

  /**
   * Construct and simulate a get_lending_pool transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_lending_pool: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a seize_collateral transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  seize_collateral: ({liquidation_engine, user, asset, amount}: {liquidation_engine: string, user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_asset_config transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_asset_config: ({asset, token_decimals, oracle_price_decimals, max_ltv_bps, liquidation_threshold_bps}: {asset: string, token_decimals: u32, oracle_price_decimals: u32, max_ltv_bps: u32, liquidation_threshold_bps: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_lending_pool transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_lending_pool: ({lending_pool}: {lending_pool: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_all_positions transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_all_positions: (options?: MethodOptions) => Promise<AssembledTransaction<Array<Position>>>

  /**
   * Construct and simulate a get_health_factor transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_health_factor: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a unpause_operation transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  unpause_operation: ({operation}: {operation: PauseFlag}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_position_index transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_position_index: (options?: MethodOptions) => Promise<AssembledTransaction<Array<string>>>

  /**
   * Construct and simulate a get_positions_page transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Reads up to 64 positions from the active index at the current ledger.
   */
  get_positions_page: ({offset, limit}: {offset: u32, limit: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Array<Position>>>

  /**
   * Construct and simulate a is_supported_asset transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_supported_asset: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a is_withdrawal_safe transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_withdrawal_safe: ({user, asset, amount}: {user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a add_supported_asset transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  add_supported_asset: ({asset, config}: {asset: string, config: AssetConfig}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a is_operation_paused transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Returns `true` if `operation` is currently paused on this vault.
   * 
   * Read-only and callable by anyone; the liquidation engine uses it to
   * refuse liquidations while `PauseFlag::Liquidation` is set.
   */
  is_operation_paused: ({operation}: {operation: PauseFlag}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a get_collateral_value transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_collateral_value: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a get_contract_version transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_contract_version: (options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a get_position_balance transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_position_balance: ({user, asset}: {user: string, asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a get_liquidation_engine transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_liquidation_engine: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a health_factor_for_debt transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Quotes health for a supplied debt without calling back into the pool.
   */
  health_factor_for_debt: ({user, debt}: {user: string, debt: i128}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a migrate_position_index transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  migrate_position_index: ({limit}: {limit: u32}, options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a remove_supported_asset transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  remove_supported_asset: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_liquidation_engine transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_liquidation_engine: ({engine}: {engine: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_storage_schema_version transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_storage_schema_version: (options?: MethodOptions) => Promise<AssembledTransaction<u32>>

}
export class Client extends ContractClient {
  static async deploy<T = Client>(
        /** Constructor/Initialization Args for the contract's `__constructor` method */
        {admin}: {admin: string},
    /** Options for initializing a Client as well as for calling a method, with extras specific to deploying. */
    options: MethodOptions &
      Omit<ContractClientOptions, "contractId"> & {
        /** The hash of the Wasm blob, which must already be installed on-chain. */
        wasmHash: Buffer | string;
        /** Salt used to generate the contract's ID. Passed through to {@link Operation.createCustomContract}. Default: random. */
        salt?: Buffer | Uint8Array;
        /** The format used to decode `wasmHash`, if it's provided as a string. */
        format?: "hex" | "base64";
      }
  ): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({admin}, options)
  }
  constructor(public readonly options: ContractClientOptions) {
    super(
      new ContractSpec([ "AAAAAAAAAAAAAAAHZGVwb3NpdAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAA",
        "AAAAAAAAAAAAAAAHbWlncmF0ZQAAAAABAAAAAAAAAB10YXJnZXRfc3RvcmFnZV9zY2hlbWFfdmVyc2lvbgAAAAAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAAAAAAAHdXBncmFkZQAAAAACAAAAAAAAAAl3YXNtX2hhc2gAAAAAAAPuAAAAIAAAAAAAAAAQZXhwZWN0ZWRfdmVyc2lvbgAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAAAAAAAId2l0aGRyYXcAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAA",
        "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==",
        "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAxsZW5kaW5nX3Bvb2wAAAATAAAAAAAAAAZvcmFjbGUAAAAAABMAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==",
        "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAALc2VpemVfYmF0Y2gAAAAABQAAAAAAAAASbGlxdWlkYXRpb25fZW5naW5lAAAAAAATAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAEcG9vbAAAABMAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAGYmFza2V0AAAAAAPqAAAH0AAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAAMZ2V0X3Bvc2l0aW9uAAAAAQAAAAAAAAAEdXNlcgAAABMAAAABAAAH0AAAAAhQb3NpdGlvbg==",
        "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAANY2FuX29yaWdpbmF0ZQAAAAAAAAEAAAAAAAAABHBvb2wAAAATAAAAAQAAAAE=",
        "AAAAAAAAAAAAAAAPcGF1c2Vfb3BlcmF0aW9uAAAAAAIAAAAAAAAACW9wZXJhdGlvbgAAAAAAB9AAAAAJUGF1c2VGbGFnAAAAAAAAAAAAAAZyZWFzb24AAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAAAAAAAQZmluYWxpemVfdXBncmFkZQAAAAAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAAAAAAAQZ2V0X2Fzc2V0X2NvbmZpZwAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAPpAAAH0AAAAAtBc3NldENvbmZpZwAAAAfQAAAAClZhdWx0RXJyb3IAAA==",
        "AAAAAAAAAAAAAAAQZ2V0X2xlbmRpbmdfcG9vbAAAAAAAAAABAAAD6AAAABM=",
        "AAAAAAAAAAAAAAAQc2VpemVfY29sbGF0ZXJhbAAAAAQAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAAAAAAEdXNlcgAAABMAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAAQc2V0X2Fzc2V0X2NvbmZpZwAAAAUAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQAAAAAAAAAFW9yYWNsZV9wcmljZV9kZWNpbWFscwAAAAAAAAQAAAAAAAAAC21heF9sdHZfYnBzAAAAAAQAAAAAAAAAGWxpcXVpZGF0aW9uX3RocmVzaG9sZF9icHMAAAAAAAAEAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAAQc2V0X2xlbmRpbmdfcG9vbAAAAAEAAAAAAAAADGxlbmRpbmdfcG9vbAAAABMAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAAAAAAARZ2V0X2FsbF9wb3NpdGlvbnMAAAAAAAAAAAAAAQAAA+oAAAfQAAAACFBvc2l0aW9u",
        "AAAAAAAAAAAAAAARZ2V0X2hlYWx0aF9mYWN0b3IAAAAAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAAL",
        "AAAAAAAAAAAAAAARdW5wYXVzZV9vcGVyYXRpb24AAAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAClZhdWx0RXJyb3IAAA==",
        "AAAAAAAAAAAAAAASZ2V0X3Bvc2l0aW9uX2luZGV4AAAAAAAAAAAAAQAAA+oAAAAT",
        "AAAAAAAAAEVSZWFkcyB1cCB0byA2NCBwb3NpdGlvbnMgZnJvbSB0aGUgYWN0aXZlIGluZGV4IGF0IHRoZSBjdXJyZW50IGxlZGdlci4AAAAAAAASZ2V0X3Bvc2l0aW9uc19wYWdlAAAAAAACAAAAAAAAAAZvZmZzZXQAAAAAAAQAAAAAAAAABWxpbWl0AAAAAAAABAAAAAEAAAPqAAAH0AAAAAhQb3NpdGlvbg==",
        "AAAAAAAAAAAAAAASaXNfc3VwcG9ydGVkX2Fzc2V0AAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAQ==",
        "AAAAAAAAAAAAAAASaXNfd2l0aGRyYXdhbF9zYWZlAAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAAAQ==",
        "AAAAAAAAAAAAAAATYWRkX3N1cHBvcnRlZF9hc3NldAAAAAACAAAAAAAAAAVhc3NldAAAAAAAABMAAAAAAAAABmNvbmZpZwAAAAAH0AAAAAtBc3NldENvbmZpZwAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAApWYXVsdEVycm9yAAA=",
        "AAAAAAAAAMBSZXR1cm5zIGB0cnVlYCBpZiBgb3BlcmF0aW9uYCBpcyBjdXJyZW50bHkgcGF1c2VkIG9uIHRoaXMgdmF1bHQuCgpSZWFkLW9ubHkgYW5kIGNhbGxhYmxlIGJ5IGFueW9uZTsgdGhlIGxpcXVpZGF0aW9uIGVuZ2luZSB1c2VzIGl0IHRvCnJlZnVzZSBsaXF1aWRhdGlvbnMgd2hpbGUgYFBhdXNlRmxhZzo6TGlxdWlkYXRpb25gIGlzIHNldC4AAAATaXNfb3BlcmF0aW9uX3BhdXNlZAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAAB",
        "AAAAAAAAAAAAAAAUZ2V0X2NvbGxhdGVyYWxfdmFsdWUAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAAL",
        "AAAAAAAAAAAAAAAUZ2V0X2NvbnRyYWN0X3ZlcnNpb24AAAAAAAAAAQAAAAQ=",
        "AAAAAAAAAAAAAAAUZ2V0X3Bvc2l0aW9uX2JhbGFuY2UAAAACAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAWZ2V0X2xpcXVpZGF0aW9uX2VuZ2luZQAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAEVRdW90ZXMgaGVhbHRoIGZvciBhIHN1cHBsaWVkIGRlYnQgd2l0aG91dCBjYWxsaW5nIGJhY2sgaW50byB0aGUgcG9vbC4AAAAAAAAWaGVhbHRoX2ZhY3Rvcl9mb3JfZGVidAAAAAAAAgAAAAAAAAAEdXNlcgAAABMAAAAAAAAABGRlYnQAAAALAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAWbWlncmF0ZV9wb3NpdGlvbl9pbmRleAAAAAAAAQAAAAAAAAAFbGltaXQAAAAAAAAEAAAAAQAAAAQ=",
        "AAAAAAAAAAAAAAAWcmVtb3ZlX3N1cHBvcnRlZF9hc3NldAAAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAAWc2V0X2xpcXVpZGF0aW9uX2VuZ2luZQAAAAAAAQAAAAAAAAAGZW5naW5lAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAKVmF1bHRFcnJvcgAA",
        "AAAAAAAAAAAAAAAaZ2V0X3N0b3JhZ2Vfc2NoZW1hX3ZlcnNpb24AAAAAAAAAAAABAAAABA==",
        "AAAAAgAAAThTdG9yYWdlIGtleXMgZm9yIHBlcnNpc3RlbnQgY29udHJhY3Qgc3RhdGUuCgpFYWNoIGV4dGVybmFsIGRlcGVuZGVuY3kgaGFzIGV4YWN0bHkgb25lIGNhbm9uaWNhbCBrZXk6Ci0gYEFkbWluYCDigJQgY29udHJhY3QgYWRtaW5pc3RyYXRvcgotIGBMZW5kaW5nUG9vbGAg4oCUIGxlbmRpbmcgcG9vbCAvIGRlYnQgc291cmNlCi0gYE9yYWNsZWAg4oCUIHByaWNlIG9yYWNsZSBhZGFwdGVyCi0gYExpcXVpZGF0aW9uRW5naW5lYCDigJQgYXV0aG9yaXplZCBsaXF1aWRhdGlvbiBlbmdpbmUKLSBgUGF1c2VkYCDigJQgY2lyY3VpdC1icmVha2VyIGZsYWcAAAAAAAAAB0RhdGFLZXkAAAAAEwAAAAAAAAARQWRtaW4gYWRkcmVzcyBrZXkAAAAAAAAFQWRtaW4AAAAAAAAAAAAAHkNhbm9uaWNhbCBsZW5kaW5nIHBvb2wgYWRkcmVzcwAAAAAAC0xlbmRpbmdQb29sAAAAAAEAAABBU3VwcG9ydGVkIGFzc2V0IGtleTogc3RvcmVzIHdoZXRoZXIgYSBzcGVjaWZpYyBhc3NldCBpcyBzdXBwb3J0ZWQAAAAAAAAOU3VwcG9ydGVkQXNzZXQAAAAAAAEAAAATAAAAAQAAADJBc3NldCBjb25maWd1cmF0aW9uIGZvciBhIHNwZWNpZmljIHN1cHBvcnRlZCBhc3NldAAAAAAAC0Fzc2V0Q29uZmlnAAAAAAEAAAATAAAAAAAAABxMaXN0IG9mIGFsbCBzdXBwb3J0ZWQgYXNzZXRzAAAAD1N1cHBvcnRlZEFzc2V0cwAAAAABAAAAPlBvc2l0aW9uIGtleTogc3RvcmVzIGJhbGFuY2UgZm9yIGEgdXNlcidzIHBvc2l0aW9uIGluIGFuIGFzc2V0AAAAAAAIUG9zaXRpb24AAAACAAAAEwAAABMAAAAAAAAAOlBvc2l0aW9uIGluZGV4IGtleTogdHJhY2tzIGFsbCB1c2VycyB3aXRoIGFjdGl2ZSBwb3NpdGlvbnMAAAAAAA1Qb3NpdGlvbkluZGV4AAAAAAAAAAAAAAAAAAANUG9zaXRpb25Db3VudAAAAAAAAAEAAAAAAAAADFBvc2l0aW9uU2xvdAAAAAEAAAAEAAAAAQAAAAAAAAAIVXNlclNsb3QAAAABAAAAEwAAAAEAAAAAAAAADEFzc2V0SG9sZGVycwAAAAEAAAATAAAAAAAAAAAAAAALSW5kZXhDdXJzb3IAAAAAAAAAAAAAAAAOUGVuZGluZ1VwZ3JhZGUAAAAAAAEAAAAyVHJhY2tzIHdoaWNoIGFzc2V0cyBhIHVzZXIgaGFzIGV2ZXIgZGVwb3NpdGVkIGludG8AAAAAAApVc2VyQXNzZXRzAAAAAAABAAAAEwAAAAAAAAAWT3JhY2xlIGFkYXB0ZXIgYWRkcmVzcwAAAAAABk9yYWNsZQAAAAAAAAAAABpMaXF1aWRhdGlvbiBlbmdpbmUgYWRkcmVzcwAAAAAAEUxpcXVpZGF0aW9uRW5naW5lAAAAAAAAAAAAABRDb250cmFjdCB2ZXJzaW9uIGtleQAAAA9Db250cmFjdFZlcnNpb24AAAAAAAAAABpTdG9yYWdlIHNjaGVtYSB2ZXJzaW9uIGtleQAAAAAAFFN0b3JhZ2VTY2hlbWFWZXJzaW9uAAAAAAAAAC1CaXRtYXNrIG9mIHBhdXNlZCBvcGVyYXRpb25zIChncmFudWxhciBwYXVzZSkAAAAAAAAJUGF1c2VNYXNrAAAA",
        "AAAAAgAAAM1JZGVudGlmaWVzIHdoaWNoIG9wZXJhdGlvbiBjYXRlZ29yeSB0byBwYXVzZSBvciB1bnBhdXNlLgpFYWNoIHZhcmlhbnQgbWFwcyB0byBhIHNpbmdsZSBiaXQgaW4gdGhlIHBhdXNlIGJpdG1hc2sgc3RvcmVkIGluIHBlcnNpc3RlbnQKc3RvcmFnZSwgbWFraW5nIHRoZSBzeXN0ZW0gY29tcGFjdCBhbmQgZXh0ZW5zaWJsZSBmb3IgZnV0dXJlIG9wZXJhdGlvbnMuAAAAAAAAAAAAAAlQYXVzZUZsYWcAAAAAAAAFAAAAAAAAAAAAAAAHRGVwb3NpdAAAAAAAAAAAAAAAAAZCb3Jyb3cAAAAAAAAAAAAAAAAACFdpdGhkcmF3AAAAAAAAAAAAAAALTGlxdWlkYXRpb24AAAAAAAAAAAAAAAAIUmVjb3Zlcnk=",
        "AAAABAAAAAAAAAAAAAAAClZhdWx0RXJyb3IAAAAAABwAAAAAAAAADUludmFsaWRJbnB1dHMAAAAAAAABAAAAAAAAAAtWYXVsdFBhdXNlZAAAAAACAAAAAAAAABBVbnN1cHBvcnRlZEFzc2V0AAAAAwAAAAAAAAAQQWxyZWFkeVN1cHBvcnRlZAAAAAQAAAAAAAAADUFzc2V0Tm90Rm91bmQAAAAAAAAFAAAAAAAAAApOb1Bvc2l0aW9uAAAAAAAGAAAAAAAAAApTdGFsZVByaWNlAAAAAAAHAAAAAAAAAAxVbmF1dGhvcml6ZWQAAAAIAAAAAAAAAA5Ob3RJbml0aWFsaXplZAAAAAAACQAAAAAAAAAXQmVsb3dNaW5Db2xsYXRlcmFsUmF0aW8AAAAACgAAAAAAAAAMQWxyZWFkeUFkbWluAAAACwAAAAAAAAANQWxyZWFkeVBhdXNlZAAAAAAAAAwAAAAAAAAACU5vdFBhdXNlZAAAAAAAAA0AAAAAAAAAEkFscmVhZHlJbml0aWFsaXplZAAAAAAADgAAAAAAAAAOSW52YWxpZEFkZHJlc3MAAAAAAA8AAAAAAAAAE1VwZ3JhZGVVbmF1dGhvcml6ZWQAAAAAEAAAAAAAAAAXTWlncmF0aW9uQWxyZWFkeUFwcGxpZWQAAAAAEQAAAAAAAAAQTWlncmF0aW9uU2tpcHBlZAAAABIAAAAAAAAAE01pZ3JhdGlvbk91dE9mT3JkZXIAAAAAEwAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAABQAAAAAAAAAFkluc3VmZmljaWVudENvbGxhdGVyYWwAAAAAABUAAAAAAAAAEkludmFsaWRBc3NldENvbmZpZwAAAAAAFgAAAAAAAAARSW1tdXRhYmxlTWV0YWRhdGEAAAAAAAAXAAAAAAAAAA5Ob3RJbXBsZW1lbnRlZAAAAAAAGAAAAAAAAAAVQXNzZXRIYXNPcGVuUG9zaXRpb25zAAAAAAAAGQAAAAAAAAAPTm90TGlxdWlkYXRhYmxlAAAAABoAAAAAAAAAD091dHN0YW5kaW5nRGVidAAAAAAbAAAAAAAAABZJbmRleE1pZ3JhdGlvblJlcXVpcmVkAAAAAAAc",
        "AAAABQAAAAAAAAAAAAAACURlcG9zaXRlZAAAAAAAAAEAAAAJZGVwb3NpdGVkAAAAAAAAAwAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAACVdpdGhkcmF3bgAAAAAAAAEAAAAJd2l0aGRyYXduAAAAAAAAAwAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAACkFzc2V0QWRkZWQAAAAAAAEAAAALYXNzZXRfYWRkZWQAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAI=",
        "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAAMbGVuZGluZ19wb29sAAAAEwAAAAAAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAAAAAAEmxpcXVpZGF0aW9uX2VuZ2luZQAAAAAAEwAAAAAAAAAC",
        "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADEFzc2V0UmVtb3ZlZAAAAAEAAAANYXNzZXRfcmVtb3ZlZAAAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAAC",
        "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAPoAAAAEwAAAAAAAAAAAAAACm5ld19vcmFjbGUAAAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAD09wZXJhdGlvblBhdXNlZAAAAAABAAAAEG9wZXJhdGlvbl9wYXVzZWQAAAADAAAAAAAAAAJieQAAAAAAEwAAAAEAAAAAAAAACW9wZXJhdGlvbgAAAAAAABEAAAABAAAAAAAAAAZyZWFzb24AAAAAABEAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAD1N0b3JhZ2VNaWdyYXRlZAAAAAABAAAAEHN0b3JhZ2VfbWlncmF0ZWQAAAADAAAAAAAAAAVhY3RvcgAAAAAAABMAAAAAAAAAAAAAABpvbGRfc3RvcmFnZV9zY2hlbWFfdmVyc2lvbgAAAAAABAAAAAAAAAAAAAAAGm5ld19zdG9yYWdlX3NjaGVtYV92ZXJzaW9uAAAAAAAEAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAAEENvbGxhdGVyYWxTZWl6ZWQAAAABAAAAEWNvbGxhdGVyYWxfc2VpemVkAAAAAAAABAAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAAAAAAAAZhbW91bnQAAAAAAAsAAAAAAAAAAAAAABJsaXF1aWRhdGlvbl9lbmdpbmUAAAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAEENvbnRyYWN0VXBncmFkZWQAAAABAAAAEWNvbnRyYWN0X3VwZ3JhZGVkAAAAAAAABAAAAAAAAAAFYWN0b3IAAAAAAAATAAAAAAAAAAAAAAAUb2xkX2NvbnRyYWN0X3ZlcnNpb24AAAAEAAAAAAAAAAAAAAAUbmV3X2NvbnRyYWN0X3ZlcnNpb24AAAAEAAAAAAAAAAAAAAAJd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAEU9wZXJhdGlvblVucGF1c2VkAAAAAAAAAQAAABJvcGVyYXRpb25fdW5wYXVzZWQAAAAAAAIAAAAAAAAAAmJ5AAAAAAATAAAAAQAAAAAAAAAJb3BlcmF0aW9uAAAAAAAAEQAAAAEAAAAC",
        "AAAABQAAAAAAAAAAAAAAEkFzc2V0Q29uZmlnVXBkYXRlZAAAAAAAAQAAABRhc3NldF9jb25maWdfdXBkYXRlZAAAAAUAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAAAAAADnRva2VuX2RlY2ltYWxzAAAAAAAEAAAAAAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAAAAAAC21heF9sdHZfYnBzAAAAAAQAAAAAAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAAC",
        "AAAABQAAAAAAAAAAAAAAEkxlbmRpbmdQb29sVXBkYXRlZAAAAAAAAQAAABRsZW5kaW5nX3Bvb2xfdXBkYXRlZAAAAAIAAAAAAAAACG9sZF9wb29sAAAD6AAAABMAAAAAAAAAAAAAAAhuZXdfcG9vbAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAGExpcXVpZGF0aW9uRW5naW5lVXBkYXRlZAAAAAEAAAAabGlxdWlkYXRpb25fZW5naW5lX3VwZGF0ZWQAAAAAAAIAAAAAAAAACm9sZF9lbmdpbmUAAAAAA+gAAAATAAAAAAAAAAAAAAAKbmV3X2VuZ2luZQAAAAAAEwAAAAAAAAAC",
        "AAAAAQAAAAAAAAAAAAAABERlYnQAAAAEAAAAAAAAABBhY2NydWVkX2ludGVyZXN0AAAACwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAAAAAA9sYXN0X2FjY3J1YWxfYXQAAAAABgAAAAAAAAAJcHJpbmNpcGFsAAAAAAAACw==",
        "AAAAAQAAADpSZXByZXNlbnRzIGEgdXNlcidzIGNvbGxhdGVyYWwgcG9zaXRpb24gYWNyb3NzIGFsbCBhc3NldHMuAAAAAAAAAAAACFBvc2l0aW9uAAAAAgAAAAAAAAAKY29sbGF0ZXJhbAAAAAAD6gAAB9AAAAAPQ29sbGF0ZXJhbEFzc2V0AAAAAAAAAAAEdXNlcgAAABM=",
        "AAAAAQAAAAAAAAAAAAAACVByaWNlRGF0YQAAAAAAAAMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=",
        "AAAAAQAAADJQcm90b2NvbC13aWRlIGNvbmZpZ3VyYXRpb24gZm9yIGEgc3VwcG9ydGVkIGFzc2V0LgAAAAAAAAAAAAtBc3NldENvbmZpZwAAAAAEAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAALbWF4X2x0dl9icHMAAAAABAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQ=",
        "AAAAAQAAADRSZXByZXNlbnRzIGEgc2luZ2xlIGNvbGxhdGVyYWwgYXNzZXQgaGVsZCBieSBhIHVzZXIuAAAAAAAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAgAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAVhc3NldAAAAAAAABM=",
        "AAAABAAAAAAAAAAAAAAAC1NoYXJlZEVycm9yAAAAAAUAAAAAAAAACE92ZXJmbG93AAAAAQAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAIAAAAAAAAACkludmFsaWRCcHMAAAAAAAMAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAEAAAAAAAAAA5EaXZpc2lvbkJ5WmVybwAAAAAABQ==" ]),
      options
    )
  }
  public readonly fromJSON = {
    deposit: this.txFromJSON<null>,
        migrate: this.txFromJSON<Result<void>>,
        upgrade: this.txFromJSON<Result<void>>,
        withdraw: this.txFromJSON<null>,
        get_admin: this.txFromJSON<Option<string>>,
        set_admin: this.txFromJSON<Result<void>>,
        get_oracle: this.txFromJSON<Option<string>>,
        initialize: this.txFromJSON<Result<void>>,
        set_oracle: this.txFromJSON<Result<void>>,
        seize_batch: this.txFromJSON<Result<void>>,
        get_position: this.txFromJSON<Position>,
        can_originate: this.txFromJSON<boolean>,
        pause_operation: this.txFromJSON<Result<void>>,
        finalize_upgrade: this.txFromJSON<Result<void>>,
        get_asset_config: this.txFromJSON<Result<AssetConfig>>,
        get_lending_pool: this.txFromJSON<Option<string>>,
        seize_collateral: this.txFromJSON<Result<void>>,
        set_asset_config: this.txFromJSON<Result<void>>,
        set_lending_pool: this.txFromJSON<Result<void>>,
        get_all_positions: this.txFromJSON<Array<Position>>,
        get_health_factor: this.txFromJSON<i128>,
        unpause_operation: this.txFromJSON<Result<void>>,
        get_position_index: this.txFromJSON<Array<string>>,
        get_positions_page: this.txFromJSON<Array<Position>>,
        is_supported_asset: this.txFromJSON<boolean>,
        is_withdrawal_safe: this.txFromJSON<boolean>,
        add_supported_asset: this.txFromJSON<Result<void>>,
        is_operation_paused: this.txFromJSON<boolean>,
        get_collateral_value: this.txFromJSON<i128>,
        get_contract_version: this.txFromJSON<u32>,
        get_position_balance: this.txFromJSON<i128>,
        get_liquidation_engine: this.txFromJSON<Option<string>>,
        health_factor_for_debt: this.txFromJSON<i128>,
        migrate_position_index: this.txFromJSON<u32>,
        remove_supported_asset: this.txFromJSON<Result<void>>,
        set_liquidation_engine: this.txFromJSON<Result<void>>,
        get_storage_schema_version: this.txFromJSON<u32>
  }
}