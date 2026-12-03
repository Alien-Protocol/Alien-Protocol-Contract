import {Address} from '@stellar/stellar-sdk';

    /**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Admin"; values: void } |
  { tag: "Vault"; values: void } |
  { tag: "Oracle"; values: void } |
  { tag: "BorrowAsset"; values: void } |
  { tag: "InterestRateBps"; values: void } |
  { tag: "PauseMask"; values: void } |
  { tag: "TotalSupply"; values: void } |
  { tag: "TotalShares"; values: void } |
  { tag: "TotalBorrowed"; values: void } |
  { tag: "Supply"; values: readonly [string] } |
  { tag: "Debt"; values: readonly [string] } |
  { tag: "InterestRemainder"; values: readonly [string] };

/**
 * Identifies which pool operation to pause or unpause.
 */
 export type PauseFlag =
  { tag: "Supply"; values: void } |
  { tag: "Borrow"; values: void } |
  { tag: "Repay"; values: void } |
  { tag: "WithdrawLiquidity"; values: void };

/**
 * Error Enum: PoolError
 */
export const PoolError = {
  1 : { message: "AlreadyInitialized" },
  2 : { message: "NotInitialized" },
  3 : { message: "Unauthorized" },
  4 : { message: "AlreadyAdmin" },
  5 : { message: "InvalidAddress" },
  6 : { message: "InvalidRate" },
  7 : { message: "AlreadyPaused" },
  8 : { message: "NotPaused" },
  9 : { message: "InvalidAmount" },
  10 : { message: "InsufficientLiquidity" },
  11 : { message: "InsufficientSupply" },
  12 : { message: "PoolPaused" },
  13 : { message: "Overflow" },
  14 : { message: "UnsupportedAsset" },
  15 : { message: "ExceedsBorrowLimit" },
  16 : { message: "NoCollateral" },
  17 : { message: "BorrowPaused" },
  18 : { message: "NoDebt" },
  19 : { message: "BelowMinDebt" },
  20 : { message: "RepayPaused" },
  21 : { message: "NotImplemented" },
  22 : { message: "RiskUnavailable" },
  23 : { message: "OutstandingDebt" }
}

export interface PoolError {
  message: string;
}

/**
 * Event: Repaid
 */
export interface RepaidEvent {
  name: "Repaid";
  data: {
    user: string;
    asset: string;
    amount?: bigint;
    interest_paid?: bigint;
    principal_paid?: bigint;
  };
}

/**
 * Event: Borrowed
 */
export interface BorrowedEvent {
  name: "Borrowed";
  data: {
    user: string;
    asset: string;
    amount?: bigint;
  };
}

/**
 * Event: Supplied
 */
export interface SuppliedEvent {
  name: "Supplied";
  data: {
    user: string;
    amount?: bigint;
  };
}

/**
 * Event: Initialized
 */
export interface InitializedEvent {
  name: "Initialized";
  data: {
    admin: string;
    vault?: string;
    oracle?: string;
    borrow_asset?: string;
    interest_rate_bps?: number;
  };
}

/**
 * Event: AdminChanged
 */
export interface AdminChangedEvent {
  name: "AdminChanged";
  data: {
    old_admin: string;
    new_admin: string;
  };
}

/**
 * Event: VaultUpdated
 */
export interface VaultUpdatedEvent {
  name: "VaultUpdated";
  data: {
    old_vault?: string;
    new_vault?: string;
  };
}

/**
 * Event: OracleUpdated
 */
export interface OracleUpdatedEvent {
  name: "OracleUpdated";
  data: {
    old_oracle?: string;
    new_oracle?: string;
  };
}

/**
 * Event: OperationPaused
 */
export interface OperationPausedEvent {
  name: "OperationPaused";
  data: {
    by: string;
    operation: string;
    reason?: string;
  };
}

/**
 * Event: OperationUnpaused
 */
export interface OperationUnpausedEvent {
  name: "OperationUnpaused";
  data: {
    by: string;
    operation: string;
  };
}

/**
 * Event: LiquidityWithdrawn
 */
export interface LiquidityWithdrawnEvent {
  name: "LiquidityWithdrawn";
  data: {
    user: string;
    amount?: bigint;
  };
}

/**
 * Struct: Debt
 */
export interface Debt {
  accrued_interest: bigint;
  interest_rate_bps: number;
  last_accrual_at: bigint;
  principal: bigint;
}

/**
 * Represents a user's collateral position across all assets.
 */
export interface Position {
  collateral: Array<CollateralAsset>;
  user: string;
}

/**
 * Struct: PriceData
 */
export interface PriceData {
  price: bigint;
  timestamp: bigint;
  write_timestamp: bigint;
}

/**
 * Protocol-wide configuration for a supported asset.
 */
export interface AssetConfig {
  liquidation_threshold_bps: number;
  max_ltv_bps: number;
  oracle_price_decimals: number;
  token_decimals: number;
}

/**
 * Represents a single collateral asset held by a user.
 */
export interface CollateralAsset {
  amount: bigint;
  asset: string;
}

/**
 * Error Enum: SharedError
 */
export const SharedError = {
  1 : { message: "Overflow" },
  2 : { message: "InvalidAmount" },
  3 : { message: "InvalidBps" },
  4 : { message: "NotImplemented" },
  5 : { message: "DivisionByZero" }
}

export interface SharedError {
  message: string;
}
    export type ContractEvent = RepaidEvent | BorrowedEvent | SuppliedEvent | InitializedEvent | AdminChangedEvent | VaultUpdatedEvent | OracleUpdatedEvent | OperationPausedEvent | OperationUnpausedEvent | LiquidityWithdrawnEvent;
    