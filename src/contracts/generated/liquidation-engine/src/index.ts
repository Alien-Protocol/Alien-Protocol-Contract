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




export type DataKey = {tag: "Admin", values: void} | {tag: "Vault", values: void} | {tag: "Pool", values: void} | {tag: "Oracle", values: void};


export interface LiquidationResult {
  bonus: i128;
  repaid: i128;
  seized: i128;
  user: string;
}

export const EngineError = {
  1: {message:"AlreadyInitialized"},
  2: {message:"NotInitialized"},
  3: {message:"Unauthorized"},
  4: {message:"AlreadyAdmin"},
  5: {message:"InvalidAddress"},
  6: {message:"InvalidAmount"},
  7: {message:"NotLiquidatable"},
  8: {message:"NoPosition"},
  9: {message:"Overflow"},
  /**
   * The collateral vault has `PauseFlag::Liquidation` set.
   */
  10: {message:"VaultPaused"},
  /**
   * The lending pool has `PauseFlag::Repay` set.
   */
  11: {message:"PoolPaused"},
  12: {message:"RiskUnavailable"}
}







/**
 * Mirror of `lending-pool`'s `PauseFlag`. Keep the variant names in sync with
 * `contracts/lending-pool/src/types.rs`.
 */
export type PoolPauseFlag = {tag: "Supply", values: void} | {tag: "Borrow", values: void} | {tag: "Repay", values: void} | {tag: "WithdrawLiquidity", values: void};

/**
 * Mirror of `collateral-vault`'s `PauseFlag`.
 * 
 * Unit-variant `contracttype` enums are encoded by variant name, so this
 * decodes identically on the vault side. Keep the variant names in sync with
 * `contracts/collateral-vault/src/types.rs`.
 */
export type VaultPauseFlag = {tag: "Deposit", values: void} | {tag: "Borrow", values: void} | {tag: "Withdraw", values: void} | {tag: "Liquidation", values: void} | {tag: "Recovery", values: void};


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
   * Construct and simulate a get_pool transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_pool: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a set_pool transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_pool: ({pool}: {pool: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_admin: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a get_vault transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_vault: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a liquidate transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  liquidate: ({liquidator, user, max_repay_amount}: {liquidator: string, user: string, max_repay_amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<LiquidationResult>>>

  /**
   * Construct and simulate a set_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_admin: ({new_admin}: {new_admin: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_vault transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_vault: ({vault}: {vault: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_oracle transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_oracle: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a initialize transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  initialize: ({admin, vault, pool, oracle}: {admin: string, vault: string, pool: string, oracle: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_oracle transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_oracle: ({oracle}: {oracle: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a calculate_bonus transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  calculate_bonus: ({repaid_amount}: {repaid_amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a is_liquidatable transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_liquidatable: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a calculate_partial_repayment transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  calculate_partial_repayment: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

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
      new ContractSpec([ "AAAAAAAAAAAAAAAIZ2V0X3Bvb2wAAAAAAAAAAQAAA+gAAAAT",
        "AAAAAAAAAAAAAAAIc2V0X3Bvb2wAAAABAAAAAAAAAARwb29sAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC0VuZ2luZUVycm9yAA==",
        "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJZ2V0X3ZhdWx0AAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJbGlxdWlkYXRlAAAAAAAAAwAAAAAAAAAKbGlxdWlkYXRvcgAAAAAAEwAAAAAAAAAEdXNlcgAAABMAAAAAAAAAEG1heF9yZXBheV9hbW91bnQAAAALAAAAAQAAA+kAAAfQAAAAEUxpcXVpZGF0aW9uUmVzdWx0AAAAAAAH0AAAAAtFbmdpbmVFcnJvcgA=",
        "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC0VuZ2luZUVycm9yAA==",
        "AAAAAAAAAAAAAAAJc2V0X3ZhdWx0AAAAAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALRW5naW5lRXJyb3IA",
        "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAV2YXVsdAAAAAAAABMAAAAAAAAABHBvb2wAAAATAAAAAAAAAAZvcmFjbGUAAAAAABMAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtFbmdpbmVFcnJvcgA=",
        "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALRW5naW5lRXJyb3IA",
        "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAAPY2FsY3VsYXRlX2JvbnVzAAAAAAEAAAAAAAAADXJlcGFpZF9hbW91bnQAAAAAAAALAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAPaXNfbGlxdWlkYXRhYmxlAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAE=",
        "AAAAAAAAAAAAAAAbY2FsY3VsYXRlX3BhcnRpYWxfcmVwYXltZW50AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=",
        "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAAFVmF1bHQAAAAAAAAAAAAAAAAAAARQb29sAAAAAAAAAAAAAAAGT3JhY2xlAAA=",
        "AAAAAQAAAAAAAAAAAAAAEUxpcXVpZGF0aW9uUmVzdWx0AAAAAAAABAAAAAAAAAAFYm9udXMAAAAAAAALAAAAAAAAAAZyZXBhaWQAAAAAAAsAAAAAAAAABnNlaXplZAAAAAAACwAAAAAAAAAEdXNlcgAAABM=",
        "AAAABAAAAAAAAAAAAAAAC0VuZ2luZUVycm9yAAAAAAwAAAAAAAAAEkFscmVhZHlJbml0aWFsaXplZAAAAAAAAQAAAAAAAAAOTm90SW5pdGlhbGl6ZWQAAAAAAAIAAAAAAAAADFVuYXV0aG9yaXplZAAAAAMAAAAAAAAADEFscmVhZHlBZG1pbgAAAAQAAAAAAAAADkludmFsaWRBZGRyZXNzAAAAAAAFAAAAAAAAAA1JbnZhbGlkQW1vdW50AAAAAAAABgAAAAAAAAAPTm90TGlxdWlkYXRhYmxlAAAAAAcAAAAAAAAACk5vUG9zaXRpb24AAAAAAAgAAAAAAAAACE92ZXJmbG93AAAACQAAADZUaGUgY29sbGF0ZXJhbCB2YXVsdCBoYXMgYFBhdXNlRmxhZzo6TGlxdWlkYXRpb25gIHNldC4AAAAAAAtWYXVsdFBhdXNlZAAAAAAKAAAALFRoZSBsZW5kaW5nIHBvb2wgaGFzIGBQYXVzZUZsYWc6OlJlcGF5YCBzZXQuAAAAClBvb2xQYXVzZWQAAAAAAAsAAAAAAAAAD1Jpc2tVbmF2YWlsYWJsZQAAAAAM",
        "AAAABQAAAAAAAAAAAAAACkxpcXVpZGF0ZWQAAAAAAAEAAAAKbGlxdWlkYXRlZAAAAAAABQAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAApsaXF1aWRhdG9yAAAAAAATAAAAAQAAAAAAAAAGcmVwYWlkAAAAAAALAAAAAAAAAAAAAAAGc2VpemVkAAAAAAALAAAAAAAAAAAAAAAFYm9udXMAAAAAAAALAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAAAAAAAAAAAEcG9vbAAAABMAAAAAAAAAAAAAAAZvcmFjbGUAAAAAABMAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAC1Bvb2xVcGRhdGVkAAAAAAEAAAAMcG9vbF91cGRhdGVkAAAAAgAAAAAAAAAIb2xkX3Bvb2wAAAATAAAAAAAAAAAAAAAIbmV3X3Bvb2wAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADFZhdWx0VXBkYXRlZAAAAAEAAAANdmF1bHRfdXBkYXRlZAAAAAAAAAIAAAAAAAAACW9sZF92YXVsdAAAAAAAABMAAAAAAAAAAAAAAAluZXdfdmF1bHQAAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAKbmV3X29yYWNsZQAAAAAAEwAAAAAAAAAC",
        "AAAAAgAAAHJNaXJyb3Igb2YgYGxlbmRpbmctcG9vbGAncyBgUGF1c2VGbGFnYC4gS2VlcCB0aGUgdmFyaWFudCBuYW1lcyBpbiBzeW5jIHdpdGgKYGNvbnRyYWN0cy9sZW5kaW5nLXBvb2wvc3JjL3R5cGVzLnJzYC4AAAAAAAAAAAANUG9vbFBhdXNlRmxhZwAAAAAAAAQAAAAAAAAAAAAAAAZTdXBwbHkAAAAAAAAAAAAAAAAABkJvcnJvdwAAAAAAAAAAAAAAAAAFUmVwYXkAAAAAAAAAAAAAAAAAABFXaXRoZHJhd0xpcXVpZGl0eQAAAA==",
        "AAAAAgAAAOlNaXJyb3Igb2YgYGNvbGxhdGVyYWwtdmF1bHRgJ3MgYFBhdXNlRmxhZ2AuCgpVbml0LXZhcmlhbnQgYGNvbnRyYWN0dHlwZWAgZW51bXMgYXJlIGVuY29kZWQgYnkgdmFyaWFudCBuYW1lLCBzbyB0aGlzCmRlY29kZXMgaWRlbnRpY2FsbHkgb24gdGhlIHZhdWx0IHNpZGUuIEtlZXAgdGhlIHZhcmlhbnQgbmFtZXMgaW4gc3luYyB3aXRoCmBjb250cmFjdHMvY29sbGF0ZXJhbC12YXVsdC9zcmMvdHlwZXMucnNgLgAAAAAAAAAAAAAOVmF1bHRQYXVzZUZsYWcAAAAAAAUAAAAAAAAAAAAAAAdEZXBvc2l0AAAAAAAAAAAAAAAABkJvcnJvdwAAAAAAAAAAAAAAAAAIV2l0aGRyYXcAAAAAAAAAAAAAAAtMaXF1aWRhdGlvbgAAAAAAAAAAAAAAAAhSZWNvdmVyeQ==",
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
    get_pool: this.txFromJSON<Option<string>>,
        set_pool: this.txFromJSON<Result<void>>,
        get_admin: this.txFromJSON<Option<string>>,
        get_vault: this.txFromJSON<Option<string>>,
        liquidate: this.txFromJSON<Result<LiquidationResult>>,
        set_admin: this.txFromJSON<Result<void>>,
        set_vault: this.txFromJSON<Result<void>>,
        get_oracle: this.txFromJSON<Option<string>>,
        initialize: this.txFromJSON<Result<void>>,
        set_oracle: this.txFromJSON<Result<void>>,
        calculate_bonus: this.txFromJSON<i128>,
        is_liquidatable: this.txFromJSON<boolean>,
        calculate_partial_repayment: this.txFromJSON<i128>
  }
}