import {Address} from '@stellar/stellar-sdk';

    /**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Admin"; values: void } |
  { tag: "Vault"; values: void } |
  { tag: "Pool"; values: void } |
  { tag: "Oracle"; values: void };

/**
 * Struct: LiquidationResult
 */
export interface LiquidationResult {
  bonus: bigint;
  repaid: bigint;
  seized: bigint;
  user: string;
}

/**
 * Error Enum: EngineError
 */
export const EngineError = {
  1 : { message: "AlreadyInitialized" },
  2 : { message: "NotInitialized" },
  3 : { message: "Unauthorized" },
  4 : { message: "AlreadyAdmin" },
  5 : { message: "InvalidAddress" },
  6 : { message: "InvalidAmount" },
  7 : { message: "NotLiquidatable" },
  8 : { message: "NoPosition" },
  9 : { message: "Overflow" },
  /**
   * The collateral vault has `PauseFlag::Liquidation` set.
   */
  10 : { message: "VaultPaused" },
  /**
   * The lending pool has `PauseFlag::Repay` set.
   */
  11 : { message: "PoolPaused" },
  12 : { message: "RiskUnavailable" }
}

export interface EngineError {
  message: string;
}

/**
 * Event: Liquidated
 */
export interface LiquidatedEvent {
  name: "Liquidated";
  data: {
    user: string;
    liquidator: string;
    repaid?: bigint;
    seized?: bigint;
    bonus?: bigint;
  };
}

/**
 * Event: Initialized
 */
export interface InitializedEvent {
  name: "Initialized";
  data: {
    admin?: string;
    vault?: string;
    pool?: string;
    oracle?: string;
  };
}

/**
 * Event: PoolUpdated
 */
export interface PoolUpdatedEvent {
  name: "PoolUpdated";
  data: {
    old_pool?: string;
    new_pool?: string;
  };
}

/**
 * Event: AdminChanged
 */
export interface AdminChangedEvent {
  name: "AdminChanged";
  data: {
    old_admin?: string;
    new_admin?: string;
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
 * Mirror of `lending-pool`'s `PauseFlag`. Keep the variant names in sync with
 * `contracts/lending-pool/src/types.rs`.
 */
 export type PoolPauseFlag =
  { tag: "Supply"; values: void } |
  { tag: "Borrow"; values: void } |
  { tag: "Repay"; values: void } |
  { tag: "WithdrawLiquidity"; values: void };

/**
 * Mirror of `collateral-vault`'s `PauseFlag`.
 *
 * Unit-variant `contracttype` enums are encoded by variant name, so this
 * decodes identically on the vault side. Keep the variant names in sync with
 * `contracts/collateral-vault/src/types.rs`.
 */
 export type VaultPauseFlag =
  { tag: "Deposit"; values: void } |
  { tag: "Borrow"; values: void } |
  { tag: "Withdraw"; values: void } |
  { tag: "Liquidation"; values: void } |
  { tag: "Recovery"; values: void };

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
    export type ContractEvent = LiquidatedEvent | InitializedEvent | PoolUpdatedEvent | AdminChangedEvent | VaultUpdatedEvent | OracleUpdatedEvent;
    