import {PoolError, Debt, PauseFlag, ContractEvent} from './types.js';
import {Result, Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address, xdr} from '@stellar/stellar-sdk';

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export interface Client {
  repay({ user, asset, amount }: { user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  borrow({ user, asset, amount }: { user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  supply({ user, amount }: { user: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_debt({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<Debt, PoolError>>>;
  get_admin(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  get_vault(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  repay_for({ payer, user, asset, amount }: { payer: string | Address; user: string | Address; asset: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  set_admin({ new_admin }: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  set_vault({ vault }: { vault: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_oracle(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  initialize({ admin, vault, oracle, borrow_asset, interest_rate_bps }: { admin: string | Address; vault: string | Address; oracle: string | Address; borrow_asset: string | Address; interest_rate_bps: number }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  set_oracle({ oracle }: { oracle: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_user_debt({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  accrue_interest({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<Debt, PoolError>>>;
  calculate_limit({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  get_user_supply({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  is_liquidatable({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  pause_operation({ operation, reason }: { operation: PauseFlag; reason: string }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_borrow_asset(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  get_total_supply(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  unpause_operation({ operation }: { operation: PauseFlag }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_total_borrowed(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  withdraw_liquidity({ user, amount }: { user: string | Address; amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], PoolError>>>;
  get_utilization_bps(options?: MethodOptions): Promise<AssembledTransaction<number>>;
  is_operation_paused({ operation }: { operation: PauseFlag }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  get_interest_rate_bps(options?: MethodOptions): Promise<AssembledTransaction<number>>;
  get_available_liquidity(options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAAAAAAAAAAAFcmVwYXkAAAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=", "AAAAAAAAAAAAAAAGYm9ycm93AAAAAAADAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=", "AAAAAAAAAAAAAAAGc3VwcGx5AAAAAAACAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA", "AAAAAAAAAAAAAAAIZ2V0X2RlYnQAAAABAAAAAAAAAAR1c2VyAAAAEwAAAAEAAAPpAAAH0AAAAAREZWJ0AAAH0AAAAAlQb29sRXJyb3IAAAA=", "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJZ2V0X3ZhdWx0AAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJcmVwYXlfZm9yAAAAAAAABAAAAAAAAAAFcGF5ZXIAAAAAAAATAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAAAAAAZhbW91bnQAAAAAAAsAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAACVBvb2xFcnJvcgAAAA==", "AAAAAAAAAAAAAAAJc2V0X3ZhdWx0AAAAAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA", "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAV2YXVsdAAAAAAAABMAAAAAAAAABm9yYWNsZQAAAAAAEwAAAAAAAAAMYm9ycm93X2Fzc2V0AAAAEwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA", "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAANZ2V0X3VzZXJfZGVidAAAAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=", "AAAAAAAAAAAAAAAPYWNjcnVlX2ludGVyZXN0AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAA+kAAAfQAAAABERlYnQAAAfQAAAACVBvb2xFcnJvcgAAAA==", "AAAAAAAAAAAAAAAPY2FsY3VsYXRlX2xpbWl0AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=", "AAAAAAAAAAAAAAAPZ2V0X3VzZXJfc3VwcGx5AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=", "AAAAAAAAAAAAAAAPaXNfbGlxdWlkYXRhYmxlAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAE=", "AAAAAAAAAAAAAAAPcGF1c2Vfb3BlcmF0aW9uAAAAAAIAAAAAAAAACW9wZXJhdGlvbgAAAAAAB9AAAAAJUGF1c2VGbGFnAAAAAAAAAAAAAAZyZWFzb24AAAAAABEAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAlQb29sRXJyb3IAAAA=", "AAAAAAAAAAAAAAAQZ2V0X2JvcnJvd19hc3NldAAAAAAAAAABAAAD6AAAABM=", "AAAAAAAAAAAAAAAQZ2V0X3RvdGFsX3N1cHBseQAAAAAAAAABAAAACw==", "AAAAAAAAAAAAAAARdW5wYXVzZV9vcGVyYXRpb24AAAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAPpAAAD7QAAAAAAAAfQAAAACVBvb2xFcnJvcgAAAA==", "AAAAAAAAAAAAAAASZ2V0X3RvdGFsX2JvcnJvd2VkAAAAAAAAAAAAAQAAAAs=", "AAAAAAAAAAAAAAASd2l0aGRyYXdfbGlxdWlkaXR5AAAAAAACAAAAAAAAAAR1c2VyAAAAEwAAAAAAAAAGYW1vdW50AAAAAAALAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAAJUG9vbEVycm9yAAAA", "AAAAAAAAAAAAAAATZ2V0X3V0aWxpemF0aW9uX2JwcwAAAAAAAAAAAQAAAAQ=", "AAAAAAAAAAAAAAATaXNfb3BlcmF0aW9uX3BhdXNlZAAAAAABAAAAAAAAAAlvcGVyYXRpb24AAAAAAAfQAAAACVBhdXNlRmxhZwAAAAAAAAEAAAAB", "AAAAAAAAAAAAAAAVZ2V0X2ludGVyZXN0X3JhdGVfYnBzAAAAAAAAAAAAAAEAAAAE", "AAAAAAAAAAAAAAAXZ2V0X2F2YWlsYWJsZV9saXF1aWRpdHkAAAAAAAAAAAEAAAAL", "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAADAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAAFVmF1bHQAAAAAAAAAAAAAAAAAAAZPcmFjbGUAAAAAAAAAAAAAAAAAC0JvcnJvd0Fzc2V0AAAAAAAAAAAAAAAAD0ludGVyZXN0UmF0ZUJwcwAAAAAAAAAAAAAAAAlQYXVzZU1hc2sAAAAAAAAAAAAAAAAAAAtUb3RhbFN1cHBseQAAAAAAAAAAAAAAAAtUb3RhbFNoYXJlcwAAAAAAAAAAAAAAAA1Ub3RhbEJvcnJvd2VkAAAAAAAAAQAAAAAAAAAGU3VwcGx5AAAAAAABAAAAEwAAAAEAAAAAAAAABERlYnQAAAABAAAAEwAAAAEAAAAAAAAAEUludGVyZXN0UmVtYWluZGVyAAAAAAAAAQAAABM=", "AAAAAgAAADRJZGVudGlmaWVzIHdoaWNoIHBvb2wgb3BlcmF0aW9uIHRvIHBhdXNlIG9yIHVucGF1c2UuAAAAAAAAAAlQYXVzZUZsYWcAAAAAAAAEAAAAAAAAAAAAAAAGU3VwcGx5AAAAAAAAAAAAAAAAAAZCb3Jyb3cAAAAAAAAAAAAAAAAABVJlcGF5AAAAAAAAAAAAAAAAAAARV2l0aGRyYXdMaXF1aWRpdHkAAAA=", "AAAABAAAAAAAAAAAAAAACVBvb2xFcnJvcgAAAAAAABcAAAAAAAAAEkFscmVhZHlJbml0aWFsaXplZAAAAAAAAQAAAAAAAAAOTm90SW5pdGlhbGl6ZWQAAAAAAAIAAAAAAAAADFVuYXV0aG9yaXplZAAAAAMAAAAAAAAADEFscmVhZHlBZG1pbgAAAAQAAAAAAAAADkludmFsaWRBZGRyZXNzAAAAAAAFAAAAAAAAAAtJbnZhbGlkUmF0ZQAAAAAGAAAAAAAAAA1BbHJlYWR5UGF1c2VkAAAAAAAABwAAAAAAAAAJTm90UGF1c2VkAAAAAAAACAAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAkAAAAAAAAAFUluc3VmZmljaWVudExpcXVpZGl0eQAAAAAAAAoAAAAAAAAAEkluc3VmZmljaWVudFN1cHBseQAAAAAACwAAAAAAAAAKUG9vbFBhdXNlZAAAAAAADAAAAAAAAAAIT3ZlcmZsb3cAAAANAAAAAAAAABBVbnN1cHBvcnRlZEFzc2V0AAAADgAAAAAAAAASRXhjZWVkc0JvcnJvd0xpbWl0AAAAAAAPAAAAAAAAAAxOb0NvbGxhdGVyYWwAAAAQAAAAAAAAAAxCb3Jyb3dQYXVzZWQAAAARAAAAAAAAAAZOb0RlYnQAAAAAABIAAAAAAAAADEJlbG93TWluRGVidAAAABMAAAAAAAAAC1JlcGF5UGF1c2VkAAAAABQAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAVAAAAAAAAAA9SaXNrVW5hdmFpbGFibGUAAAAAFgAAAAAAAAAPT3V0c3RhbmRpbmdEZWJ0AAAAABc=", "AAAABQAAAAAAAAAAAAAABlJlcGFpZAAAAAAAAQAAAAZyZXBhaWQAAAAAAAUAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAAAAAANaW50ZXJlc3RfcGFpZAAAAAAAAAsAAAAAAAAAAAAAAA5wcmluY2lwYWxfcGFpZAAAAAAACwAAAAAAAAAC", "AAAABQAAAAAAAAAAAAAACEJvcnJvd2VkAAAAAQAAAAhib3Jyb3dlZAAAAAMAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAFYXNzZXQAAAAAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAACFN1cHBsaWVkAAAAAQAAAAhzdXBwbGllZAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABQAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAAAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAMYm9ycm93X2Fzc2V0AAAAEwAAAAAAAAAAAAAAEWludGVyZXN0X3JhdGVfYnBzAAAAAAAABAAAAAAAAAAC", "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAABAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAQAAAAI=", "AAAABQAAAAAAAAAAAAAADFZhdWx0VXBkYXRlZAAAAAEAAAANdmF1bHRfdXBkYXRlZAAAAAAAAAIAAAAAAAAACW9sZF92YXVsdAAAAAAAABMAAAAAAAAAAAAAAAluZXdfdmF1bHQAAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAKbmV3X29yYWNsZQAAAAAAEwAAAAAAAAAC", "AAAABQAAAAAAAAAAAAAAD09wZXJhdGlvblBhdXNlZAAAAAABAAAAEG9wZXJhdGlvbl9wYXVzZWQAAAADAAAAAAAAAAJieQAAAAAAEwAAAAEAAAAAAAAACW9wZXJhdGlvbgAAAAAAABEAAAABAAAAAAAAAAZyZWFzb24AAAAAABEAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAEU9wZXJhdGlvblVucGF1c2VkAAAAAAAAAQAAABJvcGVyYXRpb25fdW5wYXVzZWQAAAAAAAIAAAAAAAAAAmJ5AAAAAAATAAAAAQAAAAAAAAAJb3BlcmF0aW9uAAAAAAAAEQAAAAEAAAAC", "AAAABQAAAAAAAAAAAAAAEkxpcXVpZGl0eVdpdGhkcmF3bgAAAAAAAQAAABNsaXF1aWRpdHlfd2l0aGRyYXduAAAAAAIAAAAAAAAABHVzZXIAAAATAAAAAQAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAI=", "AAAAAQAAAAAAAAAAAAAABERlYnQAAAAEAAAAAAAAABBhY2NydWVkX2ludGVyZXN0AAAACwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAAAAAA9sYXN0X2FjY3J1YWxfYXQAAAAABgAAAAAAAAAJcHJpbmNpcGFsAAAAAAAACw==", "AAAAAQAAADpSZXByZXNlbnRzIGEgdXNlcidzIGNvbGxhdGVyYWwgcG9zaXRpb24gYWNyb3NzIGFsbCBhc3NldHMuAAAAAAAAAAAACFBvc2l0aW9uAAAAAgAAAAAAAAAKY29sbGF0ZXJhbAAAAAAD6gAAB9AAAAAPQ29sbGF0ZXJhbEFzc2V0AAAAAAAAAAAEdXNlcgAAABM=", "AAAAAQAAAAAAAAAAAAAACVByaWNlRGF0YQAAAAAAAAMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=", "AAAAAQAAADJQcm90b2NvbC13aWRlIGNvbmZpZ3VyYXRpb24gZm9yIGEgc3VwcG9ydGVkIGFzc2V0LgAAAAAAAAAAAAtBc3NldENvbmZpZwAAAAAEAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAALbWF4X2x0dl9icHMAAAAABAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQ=", "AAAAAQAAADRSZXByZXNlbnRzIGEgc2luZ2xlIGNvbGxhdGVyYWwgYXNzZXQgaGVsZCBieSBhIHVzZXIuAAAAAAAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAgAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAVhc3NldAAAAAAAABM=", "AAAABAAAAAAAAAAAAAAAC1NoYXJlZEVycm9yAAAAAAUAAAAAAAAACE92ZXJmbG93AAAAAQAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAIAAAAAAAAACkludmFsaWRCcHMAAAAAAAMAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAEAAAAAAAAAA5EaXZpc2lvbkJ5WmVybwAAAAAABQ=="]),
      options
    );
  }

   static deploy<T = Client>({ admin }: { admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({ admin }, options);
  }
  public readonly fromJson = {
    repay : this.txFromJson<Result<[], PoolError>>,  borrow : this.txFromJson<Result<[], PoolError>>,  supply : this.txFromJson<Result<[], PoolError>>,  get_debt : this.txFromJson<Result<Debt, PoolError>>,  get_admin : this.txFromJson<string | null>,  get_vault : this.txFromJson<string | null>,  repay_for : this.txFromJson<Result<[], PoolError>>,  set_admin : this.txFromJson<Result<[], PoolError>>,  set_vault : this.txFromJson<Result<[], PoolError>>,  get_oracle : this.txFromJson<string | null>,  initialize : this.txFromJson<Result<[], PoolError>>,  set_oracle : this.txFromJson<Result<[], PoolError>>,  get_user_debt : this.txFromJson<bigint>,  accrue_interest : this.txFromJson<Result<Debt, PoolError>>,  calculate_limit : this.txFromJson<bigint>,  get_user_supply : this.txFromJson<bigint>,  is_liquidatable : this.txFromJson<boolean>,  pause_operation : this.txFromJson<Result<[], PoolError>>,  get_borrow_asset : this.txFromJson<string | null>,  get_total_supply : this.txFromJson<bigint>,  unpause_operation : this.txFromJson<Result<[], PoolError>>,  get_total_borrowed : this.txFromJson<bigint>,  withdraw_liquidity : this.txFromJson<Result<[], PoolError>>,  get_utilization_bps : this.txFromJson<number>,  is_operation_paused : this.txFromJson<boolean>,  get_interest_rate_bps : this.txFromJson<number>,  get_available_liquidity : this.txFromJson<bigint>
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
   * Build a topics filter row for the "Repaid" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  repaidEventFilter(topicValues?: { user?: string | Address; asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Repaid", topicValues);
  }
  /**
   * Build a topics filter row for the "Borrowed" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  borrowedEventFilter(topicValues?: { user?: string | Address; asset?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Borrowed", topicValues);
  }
  /**
   * Build a topics filter row for the "Supplied" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  suppliedEventFilter(topicValues?: { user?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Supplied", topicValues);
  }
  /**
   * Build a topics filter row for the "Initialized" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  initializedEventFilter(topicValues?: { admin?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Initialized", topicValues);
  }
  /**
   * Build a topics filter row for the "AdminChanged" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  adminChangedEventFilter(topicValues?: { old_admin?: string | Address; new_admin?: string | Address }): string[] {
    return this.spec.eventTopicFilter("AdminChanged", topicValues);
  }
  /**
   * Build a topics filter row for the "VaultUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  vaultUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("VaultUpdated");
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
   * Build a topics filter row for the "OperationUnpaused" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  operationUnpausedEventFilter(topicValues?: { by?: string | Address; operation?: string }): string[] {
    return this.spec.eventTopicFilter("OperationUnpaused", topicValues);
  }
  /**
   * Build a topics filter row for the "LiquidityWithdrawn" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  liquidityWithdrawnEventFilter(topicValues?: { user?: string | Address }): string[] {
    return this.spec.eventTopicFilter("LiquidityWithdrawn", topicValues);
  }
}