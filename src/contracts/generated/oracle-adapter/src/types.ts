import {Address} from '@stellar/stellar-sdk';

    /**
 * Union: DataKey
 */
 export type DataKey =
  { tag: "Providers"; values: void } |
  { tag: "Price"; values: readonly [string] } |
  { tag: "Admin"; values: void } |
  { tag: "StalenessThreshold"; values: void } |
  { tag: "AuthorizedFeeder"; values: readonly [string] } |
  { tag: "AssetFeed"; values: readonly [string] } |
  { tag: "FeedAssets"; values: readonly [string] } |
  { tag: "SourceConfig"; values: readonly [string] };

/**
 * Union: Sep40Asset
 */
 export type Sep40Asset =
  { tag: "Stellar"; values: readonly [string] } |
  { tag: "Other"; values: readonly [string] };

/**
 * Union: PriceSource
 */
 export type PriceSource =
  { tag: "RedStone"; values: readonly [RedStoneFeed] } |
  { tag: "Reflector"; values: readonly [Sep40Asset] };

/**
 * Union: RedStoneFeed
 */
 export type RedStoneFeed =
  { tag: "Sep40"; values: readonly [Sep40Asset] } |
  { tag: "MultiFeed"; values: readonly [string, number] };

/**
 * Struct: SourceConfig
 */
export interface SourceConfig {
  sources: Array<PriceSource>;
  target_decimals: number;
}

/**
 * Struct: Sep40PriceData
 */
export interface Sep40PriceData {
  price: bigint;
  timestamp: bigint;
}

/**
 * Wire format from RedStone's official Stellar connector. Times are milliseconds.
 */
export interface RedStonePriceData {
  package_timestamp: bigint;
  price: bigint;
  write_timestamp: bigint;
}

/**
 * Error Enum: OracleError
 */
export const OracleError = {
  1 : { message: "NotInitialized" },
  2 : { message: "AlreadyInitialized" },
  3 : { message: "AlreadyAdmin" },
  6 : { message: "FeederNotFound" },
  8 : { message: "AlreadyAuthorized" },
  9 : { message: "Unauthorized" },
  10 : { message: "UnknownFeed" },
  11 : { message: "InvalidPayload" },
  12 : { message: "FeedNotWritten" },
  13 : { message: "PriceNotFound" },
  14 : { message: "StalePrice" },
  15 : { message: "InvalidPrice" },
  16 : { message: "InvalidTimestamp" },
  17 : { message: "InvalidThreshold" },
  18 : { message: "AssetFeedNotFound" },
  19 : { message: "InvalidSigner" },
  20 : { message: "MappedAsset" },
  21 : { message: "InvalidSourceConfig" }
}

export interface OracleError {
  message: string;
}

/**
 * Event: FeederAdded
 */
export interface FeederAddedEvent {
  name: "FeederAdded";
  data: {
    feeder?: string;
  };
}

/**
 * Event: Initialized
 */
export interface InitializedEvent {
  name: "Initialized";
  data: {
    admin?: string;
    staleness_threshold?: bigint;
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
 * Event: PriceUpdated
 */
export interface PriceUpdatedEvent {
  name: "PriceUpdated";
  data: {
    asset?: string;
    price?: bigint;
    timestamp?: bigint;
  };
}

/**
 * Event: FeederRemoved
 */
export interface FeederRemovedEvent {
  name: "FeederRemoved";
  data: {
    feeder?: string;
  };
}

/**
 * Event: StalenessThresholdUpdated
 */
export interface StalenessThresholdUpdatedEvent {
  name: "StalenessThresholdUpdated";
  data: {
    threshold?: bigint;
  };
}

/**
 * Event: FeedPriceUpdated
 */
export interface FeedPriceUpdatedEvent {
  name: "FeedPriceUpdated";
  data: {
    feed_id?: string;
    price?: bigint;
    timestamp?: bigint;
  };
}

/**
 * Union: OracleDataKey
 */
 export type OracleDataKey =
  { tag: "FeedPrice"; values: readonly [string] } |
  { tag: "RedStoneSigners"; values: void } |
  { tag: "RedStoneSignerThreshold"; values: void };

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
    export type ContractEvent = FeederAddedEvent | InitializedEvent | AdminChangedEvent | PriceUpdatedEvent | FeederRemovedEvent | StalenessThresholdUpdatedEvent | FeedPriceUpdatedEvent;
    