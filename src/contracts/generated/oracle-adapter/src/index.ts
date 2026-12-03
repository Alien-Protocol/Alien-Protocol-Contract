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




export type DataKey = {tag: "Providers", values: void} | {tag: "Price", values: readonly [string]} | {tag: "Admin", values: void} | {tag: "StalenessThreshold", values: void} | {tag: "AuthorizedFeeder", values: readonly [string]} | {tag: "AssetFeed", values: readonly [string]} | {tag: "FeedAssets", values: readonly [string]} | {tag: "SourceConfig", values: readonly [string]};

export type Sep40Asset = {tag: "Stellar", values: readonly [string]} | {tag: "Other", values: readonly [string]};

export type PriceSource = {tag: "RedStone", values: readonly [RedStoneFeed]} | {tag: "Reflector", values: readonly [Sep40Asset]};

export type RedStoneFeed = {tag: "Sep40", values: readonly [Sep40Asset]} | {tag: "MultiFeed", values: readonly [string, u32]};


export interface SourceConfig {
  sources: Array<PriceSource>;
  target_decimals: u32;
}


export interface Sep40PriceData {
  price: i128;
  timestamp: u64;
}


/**
 * Wire format from RedStone's official Stellar connector. Times are milliseconds.
 */
export interface RedStonePriceData {
  package_timestamp: u64;
  price: u256;
  write_timestamp: u64;
}

export const OracleError = {
  1: {message:"NotInitialized"},
  2: {message:"AlreadyInitialized"},
  3: {message:"AlreadyAdmin"},
  6: {message:"FeederNotFound"},
  8: {message:"AlreadyAuthorized"},
  9: {message:"Unauthorized"},
  10: {message:"UnknownFeed"},
  11: {message:"InvalidPayload"},
  12: {message:"FeedNotWritten"},
  13: {message:"PriceNotFound"},
  14: {message:"StalePrice"},
  15: {message:"InvalidPrice"},
  16: {message:"InvalidTimestamp"},
  17: {message:"InvalidThreshold"},
  18: {message:"AssetFeedNotFound"},
  19: {message:"InvalidSigner"},
  20: {message:"MappedAsset"},
  21: {message:"InvalidSourceConfig"}
}








export type OracleDataKey = {tag: "FeedPrice", values: readonly [string]} | {tag: "RedStoneSigners", values: void} | {tag: "RedStoneSignerThreshold", values: void};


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
   * Construct and simulate a get_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_admin: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a get_price transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_price: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Option<PriceData>>>

  /**
   * Construct and simulate a set_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_admin: ({new_admin}: {new_admin: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a set_price transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_price: ({caller, asset, price, timestamp}: {caller: string, asset: string, price: i128, timestamp: u64}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a get_prices transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_prices: ({feed_ids, payload}: {feed_ids: Array<string>, payload: Buffer}, options?: MethodOptions) => Promise<AssembledTransaction<Result<readonly [u64, Array<i128>]>>>

  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  initialize: ({admin, staleness_threshold, providers}: {admin: string, staleness_threshold: u64, providers: Map<string, string>}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a read_prices transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  read_prices: ({feed_ids}: {feed_ids: Array<string>}, options?: MethodOptions) => Promise<AssembledTransaction<Result<Array<PriceData>>>>

  /**
   * Construct and simulate a set_provider transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Add or replace a named provider; named asset sources follow the update.
   */
  set_provider: ({name, address}: {name: string, address: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_rwa_feed transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Default RWA order: RedStone first, then Reflector.
   */
  set_rwa_feed: ({asset, target_decimals, redstone, reflector}: {asset: string, target_decimals: u32, redstone: RedStoneFeed, reflector: Sep40Asset}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a write_prices transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  write_prices: ({caller, feed_ids, payload}: {caller: string, feed_ids: Array<string>, payload: Buffer}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_providers transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_providers: (options?: MethodOptions) => Promise<AssembledTransaction<Map<string, string>>>

  /**
   * Construct and simulate a get_asset_feed transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_asset_feed: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a is_price_fresh transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_price_fresh: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a set_asset_feed transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_asset_feed: ({caller, asset, feed_id}: {caller: string, asset: string, feed_id: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_display_price transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Latest valid provider observation in seconds, including stale quotes for display.
   */
  get_display_price: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Option<PriceData>>>

  /**
   * Construct and simulate a get_price_or_fail transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_price_or_fail: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<PriceData>>

  /**
   * Construct and simulate a get_price_sources transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_price_sources: ({asset}: {asset: string}, options?: MethodOptions) => Promise<AssembledTransaction<Option<SourceConfig>>>

  /**
   * Construct and simulate a set_price_sources transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   * Configure an ordered per-asset fallback list. `target_decimals` must
   * equal the vault's `oracle_price_decimals` for this asset.
   */
  set_price_sources: ({caller, asset, target_decimals, sources}: {caller: string, asset: string, target_decimals: u32, sources: Array<PriceSource>}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_redstone_config transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_redstone_config: (options?: MethodOptions) => Promise<AssembledTransaction<Result<readonly [Array<Buffer>, u32]>>>

  /**
   * Construct and simulate a set_redstone_config transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_redstone_config: ({caller, signers, threshold}: {caller: string, signers: Array<Buffer>, threshold: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a is_authorized_feeder transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_authorized_feeder: ({feeder}: {feeder: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a add_authorized_feeder transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  add_authorized_feeder: ({feeder}: {feeder: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a get_staleness_threshold transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_staleness_threshold: (options?: MethodOptions) => Promise<AssembledTransaction<u64>>

  /**
   * Construct and simulate a set_staleness_threshold transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_staleness_threshold: ({threshold}: {threshold: u64}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

  /**
   * Construct and simulate a remove_authorized_feeder transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  remove_authorized_feeder: ({feeder}: {feeder: string}, options?: MethodOptions) => Promise<AssembledTransaction<null>>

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
      new ContractSpec([ "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJZ2V0X3ByaWNlAAAAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAA+gAAAfQAAAACVByaWNlRGF0YQAAAA==",
        "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAAJc2V0X3ByaWNlAAAAAAAABAAAAAAAAAAGY2FsbGVyAAAAAAATAAAAAAAAAAVhc3NldAAAAAAAABMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAA=",
        "AAAAAAAAAAAAAAAKZ2V0X3ByaWNlcwAAAAAAAgAAAAAAAAAIZmVlZF9pZHMAAAPqAAAAEQAAAAAAAAAHcGF5bG9hZAAAAAAOAAAAAQAAA+kAAAPtAAAAAgAAAAYAAAPqAAAACwAAB9AAAAALT3JhY2xlRXJyb3IA",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAAAwAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAABNzdGFsZW5lc3NfdGhyZXNob2xkAAAAAAYAAAAAAAAACXByb3ZpZGVycwAAAAAAA+wAAAARAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAALcmVhZF9wcmljZXMAAAAAAQAAAAAAAAAIZmVlZF9pZHMAAAPqAAAAEQAAAAEAAAPpAAAD6gAAB9AAAAAJUHJpY2VEYXRhAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=",
        "AAAAAAAAAEdBZGQgb3IgcmVwbGFjZSBhIG5hbWVkIHByb3ZpZGVyOyBuYW1lZCBhc3NldCBzb3VyY2VzIGZvbGxvdyB0aGUgdXBkYXRlLgAAAAAMc2V0X3Byb3ZpZGVyAAAAAgAAAAAAAAAEbmFtZQAAABEAAAAAAAAAB2FkZHJlc3MAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC09yYWNsZUVycm9yAA==",
        "AAAAAAAAADJEZWZhdWx0IFJXQSBvcmRlcjogUmVkU3RvbmUgZmlyc3QsIHRoZW4gUmVmbGVjdG9yLgAAAAAADHNldF9yd2FfZmVlZAAAAAQAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAPdGFyZ2V0X2RlY2ltYWxzAAAAAAQAAAAAAAAACHJlZHN0b25lAAAH0AAAAAxSZWRTdG9uZUZlZWQAAAAAAAAACXJlZmxlY3RvcgAAAAAAB9AAAAAKU2VwNDBBc3NldAAAAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALT3JhY2xlRXJyb3IA",
        "AAAAAAAAAAAAAAAMd3JpdGVfcHJpY2VzAAAAAwAAAAAAAAAGY2FsbGVyAAAAAAATAAAAAAAAAAhmZWVkX2lkcwAAA+oAAAARAAAAAAAAAAdwYXlsb2FkAAAAAA4AAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=",
        "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAANZ2V0X3Byb3ZpZGVycwAAAAAAAAAAAAABAAAD7AAAABEAAAAT",
        "AAAAAAAAAAAAAAAOZ2V0X2Fzc2V0X2ZlZWQAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAPoAAAAEQ==",
        "AAAAAAAAAAAAAAAOaXNfcHJpY2VfZnJlc2gAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAAB",
        "AAAAAAAAAAAAAAAOc2V0X2Fzc2V0X2ZlZWQAAAAAAAMAAAAAAAAABmNhbGxlcgAAAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAdmZWVkX2lkAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=",
        "AAAAAAAAAFFMYXRlc3QgdmFsaWQgcHJvdmlkZXIgb2JzZXJ2YXRpb24gaW4gc2Vjb25kcywgaW5jbHVkaW5nIHN0YWxlIHF1b3RlcyBmb3IgZGlzcGxheS4AAAAAAAARZ2V0X2Rpc3BsYXlfcHJpY2UAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAD6AAAB9AAAAAJUHJpY2VEYXRhAAAA",
        "AAAAAAAAAAAAAAARZ2V0X3ByaWNlX29yX2ZhaWwAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAH0AAAAAlQcmljZURhdGEAAAA=",
        "AAAAAAAAAAAAAAARZ2V0X3ByaWNlX3NvdXJjZXMAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAD6AAAB9AAAAAMU291cmNlQ29uZmln",
        "AAAAAAAAAH5Db25maWd1cmUgYW4gb3JkZXJlZCBwZXItYXNzZXQgZmFsbGJhY2sgbGlzdC4gYHRhcmdldF9kZWNpbWFsc2AgbXVzdAplcXVhbCB0aGUgdmF1bHQncyBgb3JhY2xlX3ByaWNlX2RlY2ltYWxzYCBmb3IgdGhpcyBhc3NldC4AAAAAABFzZXRfcHJpY2Vfc291cmNlcwAAAAAAAAQAAAAAAAAABmNhbGxlcgAAAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAA90YXJnZXRfZGVjaW1hbHMAAAAABAAAAAAAAAAHc291cmNlcwAAAAPqAAAH0AAAAAtQcmljZVNvdXJjZQAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=",
        "AAAAAAAAAAAAAAATZ2V0X3JlZHN0b25lX2NvbmZpZwAAAAAAAAAAAQAAA+kAAAPtAAAAAgAAA+oAAAAOAAAABAAAB9AAAAALT3JhY2xlRXJyb3IA",
        "AAAAAAAAAAAAAAATc2V0X3JlZHN0b25lX2NvbmZpZwAAAAADAAAAAAAAAAZjYWxsZXIAAAAAABMAAAAAAAAAB3NpZ25lcnMAAAAD6gAAAA4AAAAAAAAACXRocmVzaG9sZAAAAAAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=",
        "AAAAAAAAAAAAAAAUaXNfYXV0aG9yaXplZF9mZWVkZXIAAAABAAAAAAAAAAZmZWVkZXIAAAAAABMAAAABAAAAAQ==",
        "AAAAAAAAAAAAAAAVYWRkX2F1dGhvcml6ZWRfZmVlZGVyAAAAAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAA==",
        "AAAAAAAAAAAAAAAXZ2V0X3N0YWxlbmVzc190aHJlc2hvbGQAAAAAAAAAAAEAAAAG",
        "AAAAAAAAAAAAAAAXc2V0X3N0YWxlbmVzc190aHJlc2hvbGQAAAAAAQAAAAAAAAAJdGhyZXNob2xkAAAAAAAABgAAAAA=",
        "AAAAAAAAAAAAAAAYcmVtb3ZlX2F1dGhvcml6ZWRfZmVlZGVyAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAA==",
        "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAACAAAAAAAAAAAAAAACVByb3ZpZGVycwAAAAAAAAEAAAAAAAAABVByaWNlAAAAAAAAAQAAABMAAAAAAAAAAAAAAAVBZG1pbgAAAAAAAAAAAAAAAAAAElN0YWxlbmVzc1RocmVzaG9sZAAAAAAAAQAAAAAAAAAQQXV0aG9yaXplZEZlZWRlcgAAAAEAAAATAAAAAQAAAAAAAAAJQXNzZXRGZWVkAAAAAAAAAQAAABMAAAABAAAAAAAAAApGZWVkQXNzZXRzAAAAAAABAAAAEQAAAAEAAAAAAAAADFNvdXJjZUNvbmZpZwAAAAEAAAAT",
        "AAAAAgAAAAAAAAAAAAAAClNlcDQwQXNzZXQAAAAAAAIAAAABAAAAAAAAAAdTdGVsbGFyAAAAAAEAAAATAAAAAQAAAAAAAAAFT3RoZXIAAAAAAAABAAAAEQ==",
        "AAAAAgAAAAAAAAAAAAAAC1ByaWNlU291cmNlAAAAAAIAAAABAAAAAAAAAAhSZWRTdG9uZQAAAAEAAAfQAAAADFJlZFN0b25lRmVlZAAAAAEAAAAAAAAACVJlZmxlY3RvcgAAAAAAAAEAAAfQAAAAClNlcDQwQXNzZXQAAA==",
        "AAAAAgAAAAAAAAAAAAAADFJlZFN0b25lRmVlZAAAAAIAAAABAAAAAAAAAAVTZXA0MAAAAAAAAAEAAAfQAAAAClNlcDQwQXNzZXQAAAAAAAEAAAAAAAAACU11bHRpRmVlZAAAAAAAAAIAAAAQAAAABA==",
        "AAAAAQAAAAAAAAAAAAAADFNvdXJjZUNvbmZpZwAAAAIAAAAAAAAAB3NvdXJjZXMAAAAD6gAAB9AAAAALUHJpY2VTb3VyY2UAAAAAAAAAAA90YXJnZXRfZGVjaW1hbHMAAAAABA==",
        "AAAAAQAAAAAAAAAAAAAADlNlcDQwUHJpY2VEYXRhAAAAAAACAAAAAAAAAAVwcmljZQAAAAAAAAsAAAAAAAAACXRpbWVzdGFtcAAAAAAAAAY=",
        "AAAAAQAAAE9XaXJlIGZvcm1hdCBmcm9tIFJlZFN0b25lJ3Mgb2ZmaWNpYWwgU3RlbGxhciBjb25uZWN0b3IuIFRpbWVzIGFyZSBtaWxsaXNlY29uZHMuAAAAAAAAAAARUmVkU3RvbmVQcmljZURhdGEAAAAAAAADAAAAAAAAABFwYWNrYWdlX3RpbWVzdGFtcAAAAAAAAAYAAAAAAAAABXByaWNlAAAAAAAADAAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=",
        "AAAABAAAAAAAAAAAAAAAC09yYWNsZUVycm9yAAAAABIAAAAAAAAADk5vdEluaXRpYWxpemVkAAAAAAABAAAAAAAAABJBbHJlYWR5SW5pdGlhbGl6ZWQAAAAAAAIAAAAAAAAADEFscmVhZHlBZG1pbgAAAAMAAAAAAAAADkZlZWRlck5vdEZvdW5kAAAAAAAGAAAAAAAAABFBbHJlYWR5QXV0aG9yaXplZAAAAAAAAAgAAAAAAAAADFVuYXV0aG9yaXplZAAAAAkAAAAAAAAAC1Vua25vd25GZWVkAAAAAAoAAAAAAAAADkludmFsaWRQYXlsb2FkAAAAAAALAAAAAAAAAA5GZWVkTm90V3JpdHRlbgAAAAAADAAAAAAAAAANUHJpY2VOb3RGb3VuZAAAAAAAAA0AAAAAAAAAClN0YWxlUHJpY2UAAAAAAA4AAAAAAAAADEludmFsaWRQcmljZQAAAA8AAAAAAAAAEEludmFsaWRUaW1lc3RhbXAAAAAQAAAAAAAAABBJbnZhbGlkVGhyZXNob2xkAAAAEQAAAAAAAAARQXNzZXRGZWVkTm90Rm91bmQAAAAAAAASAAAAAAAAAA1JbnZhbGlkU2lnbmVyAAAAAAAAEwAAAAAAAAALTWFwcGVkQXNzZXQAAAAAFAAAAAAAAAATSW52YWxpZFNvdXJjZUNvbmZpZwAAAAAV",
        "AAAABQAAAAAAAAAAAAAAC0ZlZWRlckFkZGVkAAAAAAEAAAAMZmVlZGVyX2FkZGVkAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAAAgAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAATc3RhbGVuZXNzX3RocmVzaG9sZAAAAAAGAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADFByaWNlVXBkYXRlZAAAAAEAAAANcHJpY2VfdXBkYXRlZAAAAAAAAAMAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAAAAAACXRpbWVzdGFtcAAAAAAAAAYAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAADUZlZWRlclJlbW92ZWQAAAAAAAABAAAADmZlZWRlcl9yZW1vdmVkAAAAAAABAAAAAAAAAAZmZWVkZXIAAAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAGVN0YWxlbmVzc1RocmVzaG9sZFVwZGF0ZWQAAAAAAAABAAAAG3N0YWxlbmVzc190aHJlc2hvbGRfdXBkYXRlZAAAAAABAAAAAAAAAAl0aHJlc2hvbGQAAAAAAAAGAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAAEEZlZWRQcmljZVVwZGF0ZWQAAAABAAAAEmZlZWRfcHJpY2VfdXBkYXRlZAAAAAAAAwAAAAAAAAAHZmVlZF9pZAAAAAARAAAAAAAAAAAAAAAFcHJpY2UAAAAAAAALAAAAAAAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAC",
        "AAAAAgAAAAAAAAAAAAAADU9yYWNsZURhdGFLZXkAAAAAAAADAAAAAQAAAAAAAAAJRmVlZFByaWNlAAAAAAAAAQAAABEAAAAAAAAAAAAAAA9SZWRTdG9uZVNpZ25lcnMAAAAAAAAAAAAAAAAXUmVkU3RvbmVTaWduZXJUaHJlc2hvbGQA",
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
    get_admin: this.txFromJSON<Option<string>>,
        get_price: this.txFromJSON<Option<PriceData>>,
        set_admin: this.txFromJSON<null>,
        set_price: this.txFromJSON<null>,
        get_prices: this.txFromJSON<Result<readonly [u64, Array<i128>]>>,
        initialize: this.txFromJSON<null>,
        read_prices: this.txFromJSON<Result<Array<PriceData>>>,
        set_provider: this.txFromJSON<Result<void>>,
        set_rwa_feed: this.txFromJSON<Result<void>>,
        write_prices: this.txFromJSON<Result<void>>,
        get_providers: this.txFromJSON<Map<string, string>>,
        get_asset_feed: this.txFromJSON<Option<string>>,
        is_price_fresh: this.txFromJSON<boolean>,
        set_asset_feed: this.txFromJSON<Result<void>>,
        get_display_price: this.txFromJSON<Option<PriceData>>,
        get_price_or_fail: this.txFromJSON<PriceData>,
        get_price_sources: this.txFromJSON<Option<SourceConfig>>,
        set_price_sources: this.txFromJSON<Result<void>>,
        get_redstone_config: this.txFromJSON<Result<readonly [Array<Buffer>, u32]>>,
        set_redstone_config: this.txFromJSON<Result<void>>,
        is_authorized_feeder: this.txFromJSON<boolean>,
        add_authorized_feeder: this.txFromJSON<null>,
        get_staleness_threshold: this.txFromJSON<u64>,
        set_staleness_threshold: this.txFromJSON<null>,
        remove_authorized_feeder: this.txFromJSON<null>
  }
}