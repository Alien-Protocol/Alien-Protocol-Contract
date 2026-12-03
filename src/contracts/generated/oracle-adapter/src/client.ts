import {PriceData, OracleError, RedStoneFeed, Sep40Asset, SourceConfig, PriceSource, ContractEvent} from './types.js';
import {Result, Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address, xdr} from '@stellar/stellar-sdk';

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export interface Client {
  get_admin(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  get_price({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<PriceData | null>>;
  set_admin({ new_admin }: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  set_price({ caller, asset, price, timestamp }: { caller: string | Address; asset: string | Address; price: bigint; timestamp: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_prices({ feed_ids, payload }: { feed_ids: Array<string>; payload: Uint8Array }, options?: MethodOptions): Promise<AssembledTransaction<Result<[bigint, Array<bigint>], OracleError>>>;
  initialize({ admin, staleness_threshold, providers }: { admin: string | Address; staleness_threshold: bigint; providers: Map<string, string | Address> }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  read_prices({ feed_ids }: { feed_ids: Array<string> }, options?: MethodOptions): Promise<AssembledTransaction<Result<Array<PriceData>, OracleError>>>;
  /**
   * Add or replace a named provider; named asset sources follow the update.
   */
  set_provider({ name, address }: { name: string; address: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  /**
   * Default RWA order: RedStone first, then Reflector.
   */
  set_rwa_feed({ asset, target_decimals, redstone, reflector }: { asset: string | Address; target_decimals: number; redstone: RedStoneFeed; reflector: Sep40Asset }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  write_prices({ caller, feed_ids, payload }: { caller: string | Address; feed_ids: Array<string>; payload: Uint8Array }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  get_providers(options?: MethodOptions): Promise<AssembledTransaction<Map<string, string>>>;
  get_asset_feed({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  is_price_fresh({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  set_asset_feed({ caller, asset, feed_id }: { caller: string | Address; asset: string | Address; feed_id: string }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  /**
   * Latest valid provider observation in seconds, including stale quotes for display.
   */
  get_display_price({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<PriceData | null>>;
  get_price_or_fail({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<PriceData>>;
  get_price_sources({ asset }: { asset: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<SourceConfig | null>>;
  /**
   * Configure an ordered per-asset fallback list. `target_decimals` must
   * equal the vault's `oracle_price_decimals` for this asset.
   */
  set_price_sources({ caller, asset, target_decimals, sources }: { caller: string | Address; asset: string | Address; target_decimals: number; sources: Array<PriceSource> }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  get_redstone_config(options?: MethodOptions): Promise<AssembledTransaction<Result<[Array<Uint8Array>, number], OracleError>>>;
  set_redstone_config({ caller, signers, threshold }: { caller: string | Address; signers: Array<Uint8Array>; threshold: number }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], OracleError>>>;
  is_authorized_feeder({ feeder }: { feeder: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  add_authorized_feeder({ feeder }: { feeder: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  get_staleness_threshold(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  set_staleness_threshold({ threshold }: { threshold: bigint }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
  remove_authorized_feeder({ feeder }: { feeder: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<void>>;
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJZ2V0X3ByaWNlAAAAAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAA+gAAAfQAAAACVByaWNlRGF0YQAAAA==", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAAJc2V0X3ByaWNlAAAAAAAABAAAAAAAAAAGY2FsbGVyAAAAAAATAAAAAAAAAAVhc3NldAAAAAAAABMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAA=", "AAAAAAAAAAAAAAAKZ2V0X3ByaWNlcwAAAAAAAgAAAAAAAAAIZmVlZF9pZHMAAAPqAAAAEQAAAAAAAAAHcGF5bG9hZAAAAAAOAAAAAQAAA+kAAAPtAAAAAgAAAAYAAAPqAAAACwAAB9AAAAALT3JhY2xlRXJyb3IA", "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAAAwAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAABNzdGFsZW5lc3NfdGhyZXNob2xkAAAAAAYAAAAAAAAACXByb3ZpZGVycwAAAAAAA+wAAAARAAAAEwAAAAA=", "AAAAAAAAAAAAAAALcmVhZF9wcmljZXMAAAAAAQAAAAAAAAAIZmVlZF9pZHMAAAPqAAAAEQAAAAEAAAPpAAAD6gAAB9AAAAAJUHJpY2VEYXRhAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=", "AAAAAAAAAEdBZGQgb3IgcmVwbGFjZSBhIG5hbWVkIHByb3ZpZGVyOyBuYW1lZCBhc3NldCBzb3VyY2VzIGZvbGxvdyB0aGUgdXBkYXRlLgAAAAAMc2V0X3Byb3ZpZGVyAAAAAgAAAAAAAAAEbmFtZQAAABEAAAAAAAAAB2FkZHJlc3MAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC09yYWNsZUVycm9yAA==", "AAAAAAAAADJEZWZhdWx0IFJXQSBvcmRlcjogUmVkU3RvbmUgZmlyc3QsIHRoZW4gUmVmbGVjdG9yLgAAAAAADHNldF9yd2FfZmVlZAAAAAQAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAPdGFyZ2V0X2RlY2ltYWxzAAAAAAQAAAAAAAAACHJlZHN0b25lAAAH0AAAAAxSZWRTdG9uZUZlZWQAAAAAAAAACXJlZmxlY3RvcgAAAAAAB9AAAAAKU2VwNDBBc3NldAAAAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALT3JhY2xlRXJyb3IA", "AAAAAAAAAAAAAAAMd3JpdGVfcHJpY2VzAAAAAwAAAAAAAAAGY2FsbGVyAAAAAAATAAAAAAAAAAhmZWVkX2lkcwAAA+oAAAARAAAAAAAAAAdwYXlsb2FkAAAAAA4AAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAANZ2V0X3Byb3ZpZGVycwAAAAAAAAAAAAABAAAD7AAAABEAAAAT", "AAAAAAAAAAAAAAAOZ2V0X2Fzc2V0X2ZlZWQAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAPoAAAAEQ==", "AAAAAAAAAAAAAAAOaXNfcHJpY2VfZnJlc2gAAAAAAAEAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAEAAAAB", "AAAAAAAAAAAAAAAOc2V0X2Fzc2V0X2ZlZWQAAAAAAAMAAAAAAAAABmNhbGxlcgAAAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAdmZWVkX2lkAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=", "AAAAAAAAAFFMYXRlc3QgdmFsaWQgcHJvdmlkZXIgb2JzZXJ2YXRpb24gaW4gc2Vjb25kcywgaW5jbHVkaW5nIHN0YWxlIHF1b3RlcyBmb3IgZGlzcGxheS4AAAAAAAARZ2V0X2Rpc3BsYXlfcHJpY2UAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAD6AAAB9AAAAAJUHJpY2VEYXRhAAAA", "AAAAAAAAAAAAAAARZ2V0X3ByaWNlX29yX2ZhaWwAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAH0AAAAAlQcmljZURhdGEAAAA=", "AAAAAAAAAAAAAAARZ2V0X3ByaWNlX3NvdXJjZXMAAAAAAAABAAAAAAAAAAVhc3NldAAAAAAAABMAAAABAAAD6AAAB9AAAAAMU291cmNlQ29uZmln", "AAAAAAAAAH5Db25maWd1cmUgYW4gb3JkZXJlZCBwZXItYXNzZXQgZmFsbGJhY2sgbGlzdC4gYHRhcmdldF9kZWNpbWFsc2AgbXVzdAplcXVhbCB0aGUgdmF1bHQncyBgb3JhY2xlX3ByaWNlX2RlY2ltYWxzYCBmb3IgdGhpcyBhc3NldC4AAAAAABFzZXRfcHJpY2Vfc291cmNlcwAAAAAAAAQAAAAAAAAABmNhbGxlcgAAAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAA90YXJnZXRfZGVjaW1hbHMAAAAABAAAAAAAAAAHc291cmNlcwAAAAPqAAAH0AAAAAtQcmljZVNvdXJjZQAAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=", "AAAAAAAAAAAAAAATZ2V0X3JlZHN0b25lX2NvbmZpZwAAAAAAAAAAAQAAA+kAAAPtAAAAAgAAA+oAAAAOAAAABAAAB9AAAAALT3JhY2xlRXJyb3IA", "AAAAAAAAAAAAAAATc2V0X3JlZHN0b25lX2NvbmZpZwAAAAADAAAAAAAAAAZjYWxsZXIAAAAAABMAAAAAAAAAB3NpZ25lcnMAAAAD6gAAAA4AAAAAAAAACXRocmVzaG9sZAAAAAAAAAQAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtPcmFjbGVFcnJvcgA=", "AAAAAAAAAAAAAAAUaXNfYXV0aG9yaXplZF9mZWVkZXIAAAABAAAAAAAAAAZmZWVkZXIAAAAAABMAAAABAAAAAQ==", "AAAAAAAAAAAAAAAVYWRkX2F1dGhvcml6ZWRfZmVlZGVyAAAAAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAA==", "AAAAAAAAAAAAAAAXZ2V0X3N0YWxlbmVzc190aHJlc2hvbGQAAAAAAAAAAAEAAAAG", "AAAAAAAAAAAAAAAXc2V0X3N0YWxlbmVzc190aHJlc2hvbGQAAAAAAQAAAAAAAAAJdGhyZXNob2xkAAAAAAAABgAAAAA=", "AAAAAAAAAAAAAAAYcmVtb3ZlX2F1dGhvcml6ZWRfZmVlZGVyAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAA==", "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAACAAAAAAAAAAAAAAACVByb3ZpZGVycwAAAAAAAAEAAAAAAAAABVByaWNlAAAAAAAAAQAAABMAAAAAAAAAAAAAAAVBZG1pbgAAAAAAAAAAAAAAAAAAElN0YWxlbmVzc1RocmVzaG9sZAAAAAAAAQAAAAAAAAAQQXV0aG9yaXplZEZlZWRlcgAAAAEAAAATAAAAAQAAAAAAAAAJQXNzZXRGZWVkAAAAAAAAAQAAABMAAAABAAAAAAAAAApGZWVkQXNzZXRzAAAAAAABAAAAEQAAAAEAAAAAAAAADFNvdXJjZUNvbmZpZwAAAAEAAAAT", "AAAAAgAAAAAAAAAAAAAAClNlcDQwQXNzZXQAAAAAAAIAAAABAAAAAAAAAAdTdGVsbGFyAAAAAAEAAAATAAAAAQAAAAAAAAAFT3RoZXIAAAAAAAABAAAAEQ==", "AAAAAgAAAAAAAAAAAAAAC1ByaWNlU291cmNlAAAAAAIAAAABAAAAAAAAAAhSZWRTdG9uZQAAAAEAAAfQAAAADFJlZFN0b25lRmVlZAAAAAEAAAAAAAAACVJlZmxlY3RvcgAAAAAAAAEAAAfQAAAAClNlcDQwQXNzZXQAAA==", "AAAAAgAAAAAAAAAAAAAADFJlZFN0b25lRmVlZAAAAAIAAAABAAAAAAAAAAVTZXA0MAAAAAAAAAEAAAfQAAAAClNlcDQwQXNzZXQAAAAAAAEAAAAAAAAACU11bHRpRmVlZAAAAAAAAAIAAAAQAAAABA==", "AAAAAQAAAAAAAAAAAAAADFNvdXJjZUNvbmZpZwAAAAIAAAAAAAAAB3NvdXJjZXMAAAAD6gAAB9AAAAALUHJpY2VTb3VyY2UAAAAAAAAAAA90YXJnZXRfZGVjaW1hbHMAAAAABA==", "AAAAAQAAAAAAAAAAAAAADlNlcDQwUHJpY2VEYXRhAAAAAAACAAAAAAAAAAVwcmljZQAAAAAAAAsAAAAAAAAACXRpbWVzdGFtcAAAAAAAAAY=", "AAAAAQAAAE9XaXJlIGZvcm1hdCBmcm9tIFJlZFN0b25lJ3Mgb2ZmaWNpYWwgU3RlbGxhciBjb25uZWN0b3IuIFRpbWVzIGFyZSBtaWxsaXNlY29uZHMuAAAAAAAAAAARUmVkU3RvbmVQcmljZURhdGEAAAAAAAADAAAAAAAAABFwYWNrYWdlX3RpbWVzdGFtcAAAAAAAAAYAAAAAAAAABXByaWNlAAAAAAAADAAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=", "AAAABAAAAAAAAAAAAAAAC09yYWNsZUVycm9yAAAAABIAAAAAAAAADk5vdEluaXRpYWxpemVkAAAAAAABAAAAAAAAABJBbHJlYWR5SW5pdGlhbGl6ZWQAAAAAAAIAAAAAAAAADEFscmVhZHlBZG1pbgAAAAMAAAAAAAAADkZlZWRlck5vdEZvdW5kAAAAAAAGAAAAAAAAABFBbHJlYWR5QXV0aG9yaXplZAAAAAAAAAgAAAAAAAAADFVuYXV0aG9yaXplZAAAAAkAAAAAAAAAC1Vua25vd25GZWVkAAAAAAoAAAAAAAAADkludmFsaWRQYXlsb2FkAAAAAAALAAAAAAAAAA5GZWVkTm90V3JpdHRlbgAAAAAADAAAAAAAAAANUHJpY2VOb3RGb3VuZAAAAAAAAA0AAAAAAAAAClN0YWxlUHJpY2UAAAAAAA4AAAAAAAAADEludmFsaWRQcmljZQAAAA8AAAAAAAAAEEludmFsaWRUaW1lc3RhbXAAAAAQAAAAAAAAABBJbnZhbGlkVGhyZXNob2xkAAAAEQAAAAAAAAARQXNzZXRGZWVkTm90Rm91bmQAAAAAAAASAAAAAAAAAA1JbnZhbGlkU2lnbmVyAAAAAAAAEwAAAAAAAAALTWFwcGVkQXNzZXQAAAAAFAAAAAAAAAATSW52YWxpZFNvdXJjZUNvbmZpZwAAAAAV", "AAAABQAAAAAAAAAAAAAAC0ZlZWRlckFkZGVkAAAAAAEAAAAMZmVlZGVyX2FkZGVkAAAAAQAAAAAAAAAGZmVlZGVyAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAAAgAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAATc3RhbGVuZXNzX3RocmVzaG9sZAAAAAAGAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADFByaWNlVXBkYXRlZAAAAAEAAAANcHJpY2VfdXBkYXRlZAAAAAAAAAMAAAAAAAAABWFzc2V0AAAAAAAAEwAAAAAAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAAAAAACXRpbWVzdGFtcAAAAAAAAAYAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAADUZlZWRlclJlbW92ZWQAAAAAAAABAAAADmZlZWRlcl9yZW1vdmVkAAAAAAABAAAAAAAAAAZmZWVkZXIAAAAAABMAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAGVN0YWxlbmVzc1RocmVzaG9sZFVwZGF0ZWQAAAAAAAABAAAAG3N0YWxlbmVzc190aHJlc2hvbGRfdXBkYXRlZAAAAAABAAAAAAAAAAl0aHJlc2hvbGQAAAAAAAAGAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAAEEZlZWRQcmljZVVwZGF0ZWQAAAABAAAAEmZlZWRfcHJpY2VfdXBkYXRlZAAAAAAAAwAAAAAAAAAHZmVlZF9pZAAAAAARAAAAAAAAAAAAAAAFcHJpY2UAAAAAAAALAAAAAAAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAC", "AAAAAgAAAAAAAAAAAAAADU9yYWNsZURhdGFLZXkAAAAAAAADAAAAAQAAAAAAAAAJRmVlZFByaWNlAAAAAAAAAQAAABEAAAAAAAAAAAAAAA9SZWRTdG9uZVNpZ25lcnMAAAAAAAAAAAAAAAAXUmVkU3RvbmVTaWduZXJUaHJlc2hvbGQA", "AAAAAQAAAAAAAAAAAAAABERlYnQAAAAEAAAAAAAAABBhY2NydWVkX2ludGVyZXN0AAAACwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAAAAAA9sYXN0X2FjY3J1YWxfYXQAAAAABgAAAAAAAAAJcHJpbmNpcGFsAAAAAAAACw==", "AAAAAQAAADpSZXByZXNlbnRzIGEgdXNlcidzIGNvbGxhdGVyYWwgcG9zaXRpb24gYWNyb3NzIGFsbCBhc3NldHMuAAAAAAAAAAAACFBvc2l0aW9uAAAAAgAAAAAAAAAKY29sbGF0ZXJhbAAAAAAD6gAAB9AAAAAPQ29sbGF0ZXJhbEFzc2V0AAAAAAAAAAAEdXNlcgAAABM=", "AAAAAQAAAAAAAAAAAAAACVByaWNlRGF0YQAAAAAAAAMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=", "AAAAAQAAADJQcm90b2NvbC13aWRlIGNvbmZpZ3VyYXRpb24gZm9yIGEgc3VwcG9ydGVkIGFzc2V0LgAAAAAAAAAAAAtBc3NldENvbmZpZwAAAAAEAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAALbWF4X2x0dl9icHMAAAAABAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQ=", "AAAAAQAAADRSZXByZXNlbnRzIGEgc2luZ2xlIGNvbGxhdGVyYWwgYXNzZXQgaGVsZCBieSBhIHVzZXIuAAAAAAAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAgAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAVhc3NldAAAAAAAABM=", "AAAABAAAAAAAAAAAAAAAC1NoYXJlZEVycm9yAAAAAAUAAAAAAAAACE92ZXJmbG93AAAAAQAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAIAAAAAAAAACkludmFsaWRCcHMAAAAAAAMAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAEAAAAAAAAAA5EaXZpc2lvbkJ5WmVybwAAAAAABQ=="]),
      options
    );
  }

   static deploy<T = Client>({ admin }: { admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({ admin }, options);
  }
  public readonly fromJson = {
    get_admin : this.txFromJson<string | null>,  get_price : this.txFromJson<PriceData | null>,  set_admin : this.txFromJson<void>,  set_price : this.txFromJson<void>,  get_prices : this.txFromJson<Result<[bigint, Array<bigint>], OracleError>>,  initialize : this.txFromJson<void>,  read_prices : this.txFromJson<Result<Array<PriceData>, OracleError>>,  set_provider : this.txFromJson<Result<[], OracleError>>,  set_rwa_feed : this.txFromJson<Result<[], OracleError>>,  write_prices : this.txFromJson<Result<[], OracleError>>,  get_providers : this.txFromJson<Map<string, string>>,  get_asset_feed : this.txFromJson<string | null>,  is_price_fresh : this.txFromJson<boolean>,  set_asset_feed : this.txFromJson<Result<[], OracleError>>,  get_display_price : this.txFromJson<PriceData | null>,  get_price_or_fail : this.txFromJson<PriceData>,  get_price_sources : this.txFromJson<SourceConfig | null>,  set_price_sources : this.txFromJson<Result<[], OracleError>>,  get_redstone_config : this.txFromJson<Result<[Array<Uint8Array>, number], OracleError>>,  set_redstone_config : this.txFromJson<Result<[], OracleError>>,  is_authorized_feeder : this.txFromJson<boolean>,  add_authorized_feeder : this.txFromJson<void>,  get_staleness_threshold : this.txFromJson<bigint>,  set_staleness_threshold : this.txFromJson<void>,  remove_authorized_feeder : this.txFromJson<void>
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
   * Build a topics filter row for the "FeederAdded" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  feederAddedEventFilter(): string[] {
    return this.spec.eventTopicFilter("FeederAdded");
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
   * Build a topics filter row for the "PriceUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  priceUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("PriceUpdated");
  }
  /**
   * Build a topics filter row for the "FeederRemoved" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  feederRemovedEventFilter(): string[] {
    return this.spec.eventTopicFilter("FeederRemoved");
  }
  /**
   * Build a topics filter row for the "StalenessThresholdUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  stalenessThresholdUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("StalenessThresholdUpdated");
  }
  /**
   * Build a topics filter row for the "FeedPriceUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  feedPriceUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("FeedPriceUpdated");
  }
}