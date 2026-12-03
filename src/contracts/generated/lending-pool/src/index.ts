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




export type DataKey = {tag: "Admin", values: void} | {tag: "Vault", values: void} | {tag: "Oracle", values: void} | {tag: "BorrowAsset", values: void} | {tag: "InterestRateBps", values: void} | {tag: "PauseMask", values: void} | {tag: "TotalSupply", values: void} | {tag: "TotalShares", values: void} | {tag: "TotalBorrowed", values: void} | {tag: "Supply", values: readonly [string]} | {tag: "Debt", values: readonly [string]} | {tag: "InterestRemainder", values: readonly [string]};

/**
 * Identifies which pool operation to pause or unpause.
 */
export type PauseFlag = {tag: "Supply", values: void} | {tag: "Borrow", values: void} | {tag: "Repay", values: void} | {tag: "WithdrawLiquidity", values: void};

export const PoolError = {
  1: {message:"AlreadyInitialized"},
  2: {message:"NotInitialized"},
  3: {message:"Unauthorized"},
  4: {message:"AlreadyAdmin"},
  5: {message:"InvalidAddress"},
  6: {message:"InvalidRate"},
  7: {message:"AlreadyPaused"},
  8: {message:"NotPaused"},
  9: {message:"InvalidAmount"},
  10: {message:"InsufficientLiquidity"},
  11: {message:"InsufficientSupply"},
  12: {message:"PoolPaused"},
  13: {message:"Overflow"},
  14: {message:"UnsupportedAsset"},
  15: {message:"ExceedsBorrowLimit"},
  16: {message:"NoCollateral"},
  17: {message:"BorrowPaused"},
  18: {message:"NoDebt"},
  19: {message:"BelowMinDebt"},
  20: {message:"RepayPaused"},
  21: {message:"NotImplemented"},
  22: {message:"RiskUnavailable"},
  23: {message:"OutstandingDebt"}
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
   * Construct and simulate a repay transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  repay: ({user, asset, amount}: {user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a borrow transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  borrow: ({user, asset, amount}: {user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a supply transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  supply: ({user, amount}: {user: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_debt transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_debt: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<Debt>>>

  /**
   * Construct and simulate a get_admin transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_admin: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a get_vault transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_vault: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a repay_for transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  repay_for: ({payer, user, asset, amount}: {payer: string, user: string, asset: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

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
  initialize: ({admin, vault, oracle, borrow_asset, interest_rate_bps}: {admin: string, vault: string, oracle: string, borrow_asset: string, interest_rate_bps: u32}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a set_oracle transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  set_oracle: ({oracle}: {oracle: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_user_debt transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_user_debt: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a accrue_interest transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  accrue_interest: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<Debt>>>

  /**
   * Construct and simulate a calculate_limit transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  calculate_limit: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a get_user_supply transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_user_supply: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a is_liquidatable transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_liquidatable: ({user}: {user: string}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a pause_operation transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  pause_operation: ({operation, reason}: {operation: PauseFlag, reason: string}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_borrow_asset transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_borrow_asset: (options?: MethodOptions) => Promise<AssembledTransaction<Option<string>>>

  /**
   * Construct and simulate a get_total_supply transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_total_supply: (options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a unpause_operation transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  unpause_operation: ({operation}: {operation: PauseFlag}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_total_borrowed transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_total_borrowed: (options?: MethodOptions) => Promise<AssembledTransaction<i128>>

  /**
   * Construct and simulate a withdraw_liquidity transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  withdraw_liquidity: ({user, amount}: {user: string, amount: i128}, options?: MethodOptions) => Promise<AssembledTransaction<Result<void>>>

  /**
   * Construct and simulate a get_utilization_bps transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_utilization_bps: (options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a is_operation_paused transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  is_operation_paused: ({operation}: {operation: PauseFlag}, options?: MethodOptions) => Promise<AssembledTransaction<boolean>>

  /**
   * Construct and simulate a get_interest_rate_bps transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_interest_rate_bps: (options?: MethodOptions) => Promise<AssembledTransaction<u32>>

  /**
   * Construct and simulate a get_available_liquidity transaction. Returns an `AssembledTransaction` object which will have a `result` field containing the result of the simulation. If this transaction changes contract state, you will need to call `signAndSend()` on the returned object.
   */
  get_available_liquidity: (options?: MethodOptions) => Promise<AssembledTransaction<i128>>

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
      new ContractSpec([ "AAAAAAAAAAAAAAAFcmVwYXkAAAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAGYm9ycm93AAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAGc3VwcGx5AAAAAAACAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA",
        "AAAAAAAAAAAAAAAIZ2V0X2RlYnQAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAPpAAAH0AAAAAREZWJ0AAAH0AAAAAlQb29sRXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJZ2V0X3ZhdWx0AAAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAJcmVwYXlfZm9yAAAAAAAABAAAAAAAAAAFcGF5ZXIAAAAAAAATAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAACVBvb2xFcnJvcgAAAA==",
        "AAAAAAAAAAAAAAAJc2V0X3ZhdWx0AAAAAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA",
        "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==",
        "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAV2YXVsdAAAAAAAABMAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAMYm9ycm93X2Fzc2V0AAAAEwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA",
        "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA",
        "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=",
        "AAAAAAAAAAAAAAANZ2V0X3VzZXJfZGVidAAAAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAPYWNjcnVlX2ludGVyZXN0AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAA+kAAAfQAAAABERlYnQAAAfQAAAACVBvb2xFcnJvcgAAAA==",
        "AAAAAAAAAAAAAAAPY2FsY3VsYXRlX2xpbWl0AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAPZ2V0X3VzZXJfc3VwcGx5AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=",
        "AAAAAAAAAAAAAAAPaXNfbGlxdWlkYXRhYmxlAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAE=",
        "AAAAAAAAAAAAAAAPcGF1c2Vfb3BlcmF0aW9uAAAAAAIAAAAAAAAACW9wZXJhdGlvbgAAAAAAB9AAAAAJUGF1c2VGbGFnAAAAAAAAAAAAAAZyZWFzb24AAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=",
        "AAAAAAAAAAAAAAAQZ2V0X2JvcnJvd19hc3NldAAAAAAAAAABAAAD6AAAABM=",
        "AAAAAAAAAAAAAAAQZ2V0X3RvdGFsX3N1cHBseQAAAAAAAAABAAAACw==",
        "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",
        "AAAABQAAAAAAAAAAAAAACFN1cHBsaWVkAAAAAQAAAAhzdXBwbGllZAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAAAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAMYm9ycm93X2Fzc2V0AAAAEwAAAAAAAAAAAAAAEWludGVyZXN0X3JhdGVfYnBzAAAAAAAABAAAAAAAAAAC",
        "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAABAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAQAAAAI=",
        "AAAABQAAAAAAAAAAAAAADFZhdWx0VXBkYXRlZAAAAAEAAAANdmF1bHRfdXBkYXRlZAAAAAAAAAIAAAAAAAAACW9sZF92YXVsdAAAAAAAABMAAAAAAAAAAAAAAAluZXdfdmF1bHQAAAAAAAATAAAAAAAAAAI=",
        "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAKbmV3X29yYWNsZQAAAAAAEwAAAAAAAAAC",
        "AAAABQAAAAAAAAAAAAAAD09wZXJhdGlvblBhdXNlZAAAAAABAAAAEG9wZXJhdGlvbl9wYXVzZWQAAAADAAAAAAAAAAJieQAAAAAAEwAAAAEAAAAAAAAACW9wZXJhdGlvbgAAAAAAABEAAAABAAAAAAAAAAZyZWFzb24AAAAAABEAAAAAAAAAAg==",
        "AAAABQAAAAAAAAAAAAAAEU9wZXJhdGlvblVucGF1c2VkAAAAAAAAAQAAABJvcGVyYXRpb25fdW5wYXVzZWQAAAAAAAIAAAAAAAAAAmJ5AAAAAAATAAAAAQAAAAAAAAAJb3BlcmF0aW9uAAAAAAAAEQAAAAEAAAAC",
        "AAAABQAAAAAAAAAAAAAAEkxpcXVpZGl0eVdpdGhkcmF3bgAAAAAAAQAAABNsaXF1aWRpdHlfd2l0aGRyYXduAAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAI=",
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
    repay: this.txFromJSON<Result<void>>,
        borrow: this.txFromJSON<Result<void>>,
        supply: this.txFromJSON<Result<void>>,
        get_debt: this.txFromJSON<Result<Debt>>,
        get_admin: this.txFromJSON<Option<string>>,
        get_vault: this.txFromJSON<Option<string>>,
        repay_for: this.txFromJSON<Result<void>>,
        set_admin: this.txFromJSON<Result<void>>,
        set_vault: this.txFromJSON<Result<void>>,
        get_oracle: this.txFromJSON<Option<string>>,
        initialize: this.txFromJSON<Result<void>>,
        set_oracle: this.txFromJSON<Result<void>>,
        get_user_debt: this.txFromJSON<i128>,
        accrue_interest: this.txFromJSON<Result<Debt>>,
        calculate_limit: this.txFromJSON<i128>,
        get_user_supply: this.txFromJSON<i128>,
        is_liquidatable: this.txFromJSON<boolean>,
        pause_operation: this.txFromJSON<Result<void>>,
        get_borrow_asset: this.txFromJSON<Option<string>>,
        get_total_supply: this.txFromJSON<i128>,
        unpause_operation: this.txFromJSON<Result<void>>,
        get_total_borrowed: this.txFromJSON<i128>,
        withdraw_liquidity: this.txFromJSON<Result<void>>,
        get_utilization_bps: this.txFromJSON<u32>,
        is_operation_paused: this.txFromJSON<boolean>,
        get_interest_rate_bps: this.txFromJSON<u32>,
        get_available_liquidity: this.txFromJSON<i128>
  }
}