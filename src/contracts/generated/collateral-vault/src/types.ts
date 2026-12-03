import {Address} from '@stellar/stellar-sdk';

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
 export type DataKey =
  /**
   * Admin address key
   */
  { tag: "Admin"; values: void } |
  /**
   * Canonical lending pool address
   */
  { tag: "LendingPool"; values: void } |
  /**
   * Supported asset key: stores whether a specific asset is supported
   */
  { tag: "SupportedAsset"; values: readonly [string] } |
  /**
   * Asset configuration for a specific supported asset
   */
  { tag: "AssetConfig"; values: readonly [string] } |
  /**
   * List of all supported assets
   */
  { tag: "SupportedAssets"; values: void } |
  /**
   * Position key: stores balance for a user's position in an asset
   */
  { tag: "Position"; values: readonly [string, string] } |
  /**
   * Position index key: tracks all users with active positions
   */
  { tag: "PositionIndex"; values: void } |
  { tag: "PositionCount"; values: void } |
  { tag: "PositionSlot"; values: readonly [number] } |
  { tag: "UserSlot"; values: readonly [string] } |
  { tag: "AssetHolders"; values: readonly [string] } |
  { tag: "IndexCursor"; values: void } |
  { tag: "PendingUpgrade"; values: void } |
  /**
   * Tracks which assets a user has ever deposited into
   */
  { tag: "UserAssets"; values: readonly [string] } |
  /**
   * Oracle adapter address
   */
  { tag: "Oracle"; values: void } |
  /**
   * Liquidation engine address
   */
  { tag: "LiquidationEngine"; values: void } |
  /**
   * Contract version key
   */
  { tag: "ContractVersion"; values: void } |
  /**
   * Storage schema version key
   */
  { tag: "StorageSchemaVersion"; values: void } |
  /**
   * Bitmask of paused operations (granular pause)
   */
  { tag: "PauseMask"; values: void };

/**
 * Identifies which operation category to pause or unpause.
 * Each variant maps to a single bit in the pause bitmask stored in persistent
 * storage, making the system compact and extensible for future operations.
 */
 export type PauseFlag =
  { tag: "Deposit"; values: void } |
  { tag: "Borrow"; values: void } |
  { tag: "Withdraw"; values: void } |
  { tag: "Liquidation"; values: void } |
  { tag: "Recovery"; values: void };

/**
 * Error Enum: VaultError
 */
export const VaultError = {
  1 : { message: "InvalidInputs" },
  2 : { message: "VaultPaused" },
  3 : { message: "UnsupportedAsset" },
  4 : { message: "AlreadySupported" },
  5 : { message: "AssetNotFound" },
  6 : { message: "NoPosition" },
  7 : { message: "StalePrice" },
  8 : { message: "Unauthorized" },
  9 : { message: "NotInitialized" },
  10 : { message: "BelowMinCollateralRatio" },
  11 : { message: "AlreadyAdmin" },
  12 : { message: "AlreadyPaused" },
  13 : { message: "NotPaused" },
  14 : { message: "AlreadyInitialized" },
  15 : { message: "InvalidAddress" },
  16 : { message: "UpgradeUnauthorized" },
  17 : { message: "MigrationAlreadyApplied" },
  18 : { message: "MigrationSkipped" },
  19 : { message: "MigrationOutOfOrder" },
  20 : { message: "InvalidAmount" },
  21 : { message: "InsufficientCollateral" },
  22 : { message: "InvalidAssetConfig" },
  23 : { message: "ImmutableMetadata" },
  24 : { message: "NotImplemented" },
  25 : { message: "AssetHasOpenPositions" },
  26 : { message: "NotLiquidatable" },
  27 : { message: "OutstandingDebt" },
  28 : { message: "IndexMigrationRequired" }
}

export interface VaultError {
  message: string;
}

/**
 * Event: Deposited
 */
export interface DepositedEvent {
  name: "Deposited";
  data: {
    user: string;
    asset: string;
    amount?: bigint;
  };
}

/**
 * Event: Withdrawn
 */
export interface WithdrawnEvent {
  name: "Withdrawn";
  data: {
    user: string;
    asset: string;
    amount?: bigint;
  };
}

/**
 * Event: AssetAdded
 */
export interface AssetAddedEvent {
  name: "AssetAdded";
  data: {
    asset: string;
  };
}

/**
 * Event: Initialized
 */
export interface InitializedEvent {
  name: "Initialized";
  data: {
    admin?: string;
    lending_pool?: string;
    oracle?: string;
    liquidation_engine?: string;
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
 * Event: AssetRemoved
 */
export interface AssetRemovedEvent {
  name: "AssetRemoved";
  data: {
    asset: string;
  };
}

/**
 * Event: OracleUpdated
 */
export interface OracleUpdatedEvent {
  name: "OracleUpdated";
  data: {
    old_oracle?: string | null;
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
 * Event: StorageMigrated
 */
export interface StorageMigratedEvent {
  name: "StorageMigrated";
  data: {
    actor?: string;
    old_storage_schema_version?: number;
    new_storage_schema_version?: number;
  };
}

/**
 * Event: CollateralSeized
 */
export interface CollateralSeizedEvent {
  name: "CollateralSeized";
  data: {
    user: string;
    asset: string;
    amount?: bigint;
    liquidation_engine?: string;
  };
}

/**
 * Event: ContractUpgraded
 */
export interface ContractUpgradedEvent {
  name: "ContractUpgraded";
  data: {
    actor?: string;
    old_contract_version?: number;
    new_contract_version?: number;
    wasm_hash?: Uint8Array;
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
 * Event: AssetConfigUpdated
 */
export interface AssetConfigUpdatedEvent {
  name: "AssetConfigUpdated";
  data: {
    asset?: string;
    token_decimals?: number;
    oracle_price_decimals?: number;
    max_ltv_bps?: number;
    liquidation_threshold_bps?: number;
  };
}

/**
 * Event: LendingPoolUpdated
 */
export interface LendingPoolUpdatedEvent {
  name: "LendingPoolUpdated";
  data: {
    old_pool?: string | null;
    new_pool?: string;
  };
}

/**
 * Event: LiquidationEngineUpdated
 */
export interface LiquidationEngineUpdatedEvent {
  name: "LiquidationEngineUpdated";
  data: {
    old_engine?: string | null;
    new_engine?: string;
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
    export type ContractEvent = DepositedEvent | WithdrawnEvent | AssetAddedEvent | InitializedEvent | AdminChangedEvent | AssetRemovedEvent | OracleUpdatedEvent | OperationPausedEvent | StorageMigratedEvent | CollateralSeizedEvent | ContractUpgradedEvent | OperationUnpausedEvent | AssetConfigUpdatedEvent | LendingPoolUpdatedEvent | LiquidationEngineUpdatedEvent;
    