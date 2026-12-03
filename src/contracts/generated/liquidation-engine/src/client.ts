import {EngineError, LiquidationResult, ContractEvent} from './types.js';
import {Result, Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address, xdr} from '@stellar/stellar-sdk';

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export interface Client {
  get_pool(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  set_pool({ pool }: { pool: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], EngineError>>>;
  get_admin(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  get_vault(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  liquidate({ liquidator, user, max_repay_amount }: { liquidator: string | Address; user: string | Address; max_repay_amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<Result<LiquidationResult, EngineError>>>;
  set_admin({ new_admin }: { new_admin: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], EngineError>>>;
  set_vault({ vault }: { vault: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], EngineError>>>;
  get_oracle(options?: MethodOptions): Promise<AssembledTransaction<string | null>>;
  initialize({ admin, vault, pool, oracle }: { admin: string | Address; vault: string | Address; pool: string | Address; oracle: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], EngineError>>>;
  set_oracle({ oracle }: { oracle: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<Result<[], EngineError>>>;
  calculate_bonus({ repaid_amount }: { repaid_amount: bigint }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
  is_liquidatable({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<boolean>>;
  calculate_partial_repayment({ user }: { user: string | Address }, options?: MethodOptions): Promise<AssembledTransaction<bigint>>;
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAAAAAAAAAAAIZ2V0X3Bvb2wAAAAAAAAAAQAAA+gAAAAT", "AAAAAAAAAAAAAAAIc2V0X3Bvb2wAAAABAAAAAAAAAARwb29sAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC0VuZ2luZUVycm9yAA==", "AAAAAAAAAAAAAAAJZ2V0X2FkbWluAAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJZ2V0X3ZhdWx0AAAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAJbGlxdWlkYXRlAAAAAAAAAwAAAAAAAAAKbGlxdWlkYXRvcgAAAAAAEwAAAAAAAAAEdXNlcgAAABMAAAAAAAAAEG1heF9yZXBheV9hbW91bnQAAAALAAAAAQAAA+kAAAfQAAAAEUxpcXVpZGF0aW9uUmVzdWx0AAAAAAAH0AAAAAtFbmdpbmVFcnJvcgA=", "AAAAAAAAAAAAAAAJc2V0X2FkbWluAAAAAAAAAQAAAAAAAAAJbmV3X2FkbWluAAAAAAAAEwAAAAEAAAPpAAAD7QAAAAAAAAfQAAAAC0VuZ2luZUVycm9yAA==", "AAAAAAAAAAAAAAAJc2V0X3ZhdWx0AAAAAAAAAQAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALRW5naW5lRXJyb3IA", "AAAAAAAAAAAAAAAKZ2V0X29yYWNsZQAAAAAAAAAAAAEAAAPoAAAAEw==", "AAAAAAAAAAAAAAAKaW5pdGlhbGl6ZQAAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAV2YXVsdAAAAAAAABMAAAAAAAAABHBvb2wAAAATAAAAAAAAAAZvcmFjbGUAAAAAABMAAAABAAAD6QAAA+0AAAAAAAAH0AAAAAtFbmdpbmVFcnJvcgA=", "AAAAAAAAAAAAAAAKc2V0X29yYWNsZQAAAAAAAQAAAAAAAAAGb3JhY2xlAAAAAAATAAAAAQAAA+kAAAPtAAAAAAAAB9AAAAALRW5naW5lRXJyb3IA", "AAAAAAAAAAAAAAANX19jb25zdHJ1Y3RvcgAAAAAAAAEAAAAAAAAABWFkbWluAAAAAAAAEwAAAAA=", "AAAAAAAAAAAAAAAPY2FsY3VsYXRlX2JvbnVzAAAAAAEAAAAAAAAADXJlcGFpZF9hbW91bnQAAAAAAAALAAAAAQAAAAs=", "AAAAAAAAAAAAAAAPaXNfbGlxdWlkYXRhYmxlAAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAE=", "AAAAAAAAAAAAAAAbY2FsY3VsYXRlX3BhcnRpYWxfcmVwYXltZW50AAAAAAEAAAAAAAAABHVzZXIAAAATAAAAAQAAAAs=", "AAAAAgAAAAAAAAAAAAAAB0RhdGFLZXkAAAAABAAAAAAAAAAAAAAABUFkbWluAAAAAAAAAAAAAAAAAAAFVmF1bHQAAAAAAAAAAAAAAAAAAARQb29sAAAAAAAAAAAAAAAGT3JhY2xlAAA=", "AAAAAQAAAAAAAAAAAAAAEUxpcXVpZGF0aW9uUmVzdWx0AAAAAAAABAAAAAAAAAAFYm9udXMAAAAAAAALAAAAAAAAAAZyZXBhaWQAAAAAAAsAAAAAAAAABnNlaXplZAAAAAAACwAAAAAAAAAEdXNlcgAAABM=", "AAAABAAAAAAAAAAAAAAAC0VuZ2luZUVycm9yAAAAAAwAAAAAAAAAEkFscmVhZHlJbml0aWFsaXplZAAAAAAAAQAAAAAAAAAOTm90SW5pdGlhbGl6ZWQAAAAAAAIAAAAAAAAADFVuYXV0aG9yaXplZAAAAAMAAAAAAAAADEFscmVhZHlBZG1pbgAAAAQAAAAAAAAADkludmFsaWRBZGRyZXNzAAAAAAAFAAAAAAAAAA1JbnZhbGlkQW1vdW50AAAAAAAABgAAAAAAAAAPTm90TGlxdWlkYXRhYmxlAAAAAAcAAAAAAAAACk5vUG9zaXRpb24AAAAAAAgAAAAAAAAACE92ZXJmbG93AAAACQAAADZUaGUgY29sbGF0ZXJhbCB2YXVsdCBoYXMgYFBhdXNlRmxhZzo6TGlxdWlkYXRpb25gIHNldC4AAAAAAAtWYXVsdFBhdXNlZAAAAAAKAAAALFRoZSBsZW5kaW5nIHBvb2wgaGFzIGBQYXVzZUZsYWc6OlJlcGF5YCBzZXQuAAAAClBvb2xQYXVzZWQAAAAAAAsAAAAAAAAAD1Jpc2tVbmF2YWlsYWJsZQAAAAAM", "AAAABQAAAAAAAAAAAAAACkxpcXVpZGF0ZWQAAAAAAAEAAAAKbGlxdWlkYXRlZAAAAAAABQAAAAAAAAAEdXNlcgAAABMAAAABAAAAAAAAAApsaXF1aWRhdG9yAAAAAAATAAAAAQAAAAAAAAAGcmVwYWlkAAAAAAALAAAAAAAAAAAAAAAGc2VpemVkAAAAAAALAAAAAAAAAAAAAAAFYm9udXMAAAAAAAALAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAAC0luaXRpYWxpemVkAAAAAAEAAAALaW5pdGlhbGl6ZWQAAAAABAAAAAAAAAAFYWRtaW4AAAAAAAATAAAAAAAAAAAAAAAFdmF1bHQAAAAAAAATAAAAAAAAAAAAAAAEcG9vbAAAABMAAAAAAAAAAAAAAAZvcmFjbGUAAAAAABMAAAAAAAAAAg==", "AAAABQAAAAAAAAAAAAAAC1Bvb2xVcGRhdGVkAAAAAAEAAAAMcG9vbF91cGRhdGVkAAAAAgAAAAAAAAAIb2xkX3Bvb2wAAAATAAAAAAAAAAAAAAAIbmV3X3Bvb2wAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADEFkbWluQ2hhbmdlZAAAAAEAAAANYWRtaW5fY2hhbmdlZAAAAAAAAAIAAAAAAAAACW9sZF9hZG1pbgAAAAAAABMAAAAAAAAAAAAAAAluZXdfYWRtaW4AAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADFZhdWx0VXBkYXRlZAAAAAEAAAANdmF1bHRfdXBkYXRlZAAAAAAAAAIAAAAAAAAACW9sZF92YXVsdAAAAAAAABMAAAAAAAAAAAAAAAluZXdfdmF1bHQAAAAAAAATAAAAAAAAAAI=", "AAAABQAAAAAAAAAAAAAADU9yYWNsZVVwZGF0ZWQAAAAAAAABAAAADm9yYWNsZV91cGRhdGVkAAAAAAACAAAAAAAAAApvbGRfb3JhY2xlAAAAAAATAAAAAAAAAAAAAAAKbmV3X29yYWNsZQAAAAAAEwAAAAAAAAAC", "AAAAAgAAAHJNaXJyb3Igb2YgYGxlbmRpbmctcG9vbGAncyBgUGF1c2VGbGFnYC4gS2VlcCB0aGUgdmFyaWFudCBuYW1lcyBpbiBzeW5jIHdpdGgKYGNvbnRyYWN0cy9sZW5kaW5nLXBvb2wvc3JjL3R5cGVzLnJzYC4AAAAAAAAAAAANUG9vbFBhdXNlRmxhZwAAAAAAAAQAAAAAAAAAAAAAAAZTdXBwbHkAAAAAAAAAAAAAAAAABkJvcnJvdwAAAAAAAAAAAAAAAAAFUmVwYXkAAAAAAAAAAAAAAAAAABFXaXRoZHJhd0xpcXVpZGl0eQAAAA==", "AAAAAgAAAOlNaXJyb3Igb2YgYGNvbGxhdGVyYWwtdmF1bHRgJ3MgYFBhdXNlRmxhZ2AuCgpVbml0LXZhcmlhbnQgYGNvbnRyYWN0dHlwZWAgZW51bXMgYXJlIGVuY29kZWQgYnkgdmFyaWFudCBuYW1lLCBzbyB0aGlzCmRlY29kZXMgaWRlbnRpY2FsbHkgb24gdGhlIHZhdWx0IHNpZGUuIEtlZXAgdGhlIHZhcmlhbnQgbmFtZXMgaW4gc3luYyB3aXRoCmBjb250cmFjdHMvY29sbGF0ZXJhbC12YXVsdC9zcmMvdHlwZXMucnNgLgAAAAAAAAAAAAAOVmF1bHRQYXVzZUZsYWcAAAAAAAUAAAAAAAAAAAAAAAdEZXBvc2l0AAAAAAAAAAAAAAAABkJvcnJvdwAAAAAAAAAAAAAAAAAIV2l0aGRyYXcAAAAAAAAAAAAAAAtMaXF1aWRhdGlvbgAAAAAAAAAAAAAAAAhSZWNvdmVyeQ==", "AAAAAQAAAAAAAAAAAAAABERlYnQAAAAEAAAAAAAAABBhY2NydWVkX2ludGVyZXN0AAAACwAAAAAAAAARaW50ZXJlc3RfcmF0ZV9icHMAAAAAAAAEAAAAAAAAAA9sYXN0X2FjY3J1YWxfYXQAAAAABgAAAAAAAAAJcHJpbmNpcGFsAAAAAAAACw==", "AAAAAQAAADpSZXByZXNlbnRzIGEgdXNlcidzIGNvbGxhdGVyYWwgcG9zaXRpb24gYWNyb3NzIGFsbCBhc3NldHMuAAAAAAAAAAAACFBvc2l0aW9uAAAAAgAAAAAAAAAKY29sbGF0ZXJhbAAAAAAD6gAAB9AAAAAPQ29sbGF0ZXJhbEFzc2V0AAAAAAAAAAAEdXNlcgAAABM=", "AAAAAQAAAAAAAAAAAAAACVByaWNlRGF0YQAAAAAAAAMAAAAAAAAABXByaWNlAAAAAAAACwAAAAAAAAAJdGltZXN0YW1wAAAAAAAABgAAAAAAAAAPd3JpdGVfdGltZXN0YW1wAAAAAAY=", "AAAAAQAAADJQcm90b2NvbC13aWRlIGNvbmZpZ3VyYXRpb24gZm9yIGEgc3VwcG9ydGVkIGFzc2V0LgAAAAAAAAAAAAtBc3NldENvbmZpZwAAAAAEAAAAAAAAABlsaXF1aWRhdGlvbl90aHJlc2hvbGRfYnBzAAAAAAAABAAAAAAAAAALbWF4X2x0dl9icHMAAAAABAAAAAAAAAAVb3JhY2xlX3ByaWNlX2RlY2ltYWxzAAAAAAAABAAAAAAAAAAOdG9rZW5fZGVjaW1hbHMAAAAAAAQ=", "AAAAAQAAADRSZXByZXNlbnRzIGEgc2luZ2xlIGNvbGxhdGVyYWwgYXNzZXQgaGVsZCBieSBhIHVzZXIuAAAAAAAAAA9Db2xsYXRlcmFsQXNzZXQAAAAAAgAAAAAAAAAGYW1vdW50AAAAAAALAAAAAAAAAAVhc3NldAAAAAAAABM=", "AAAABAAAAAAAAAAAAAAAC1NoYXJlZEVycm9yAAAAAAUAAAAAAAAACE92ZXJmbG93AAAAAQAAAAAAAAANSW52YWxpZEFtb3VudAAAAAAAAAIAAAAAAAAACkludmFsaWRCcHMAAAAAAAMAAAAAAAAADk5vdEltcGxlbWVudGVkAAAAAAAEAAAAAAAAAA5EaXZpc2lvbkJ5WmVybwAAAAAABQ=="]),
      options
    );
  }

   static deploy<T = Client>({ admin }: { admin: string | Address }, options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy({ admin }, options);
  }
  public readonly fromJson = {
    get_pool : this.txFromJson<string | null>,  set_pool : this.txFromJson<Result<[], EngineError>>,  get_admin : this.txFromJson<string | null>,  get_vault : this.txFromJson<string | null>,  liquidate : this.txFromJson<Result<LiquidationResult, EngineError>>,  set_admin : this.txFromJson<Result<[], EngineError>>,  set_vault : this.txFromJson<Result<[], EngineError>>,  get_oracle : this.txFromJson<string | null>,  initialize : this.txFromJson<Result<[], EngineError>>,  set_oracle : this.txFromJson<Result<[], EngineError>>,  calculate_bonus : this.txFromJson<bigint>,  is_liquidatable : this.txFromJson<boolean>,  calculate_partial_repayment : this.txFromJson<bigint>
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
   * Build a topics filter row for the "Liquidated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  liquidatedEventFilter(topicValues?: { user?: string | Address; liquidator?: string | Address }): string[] {
    return this.spec.eventTopicFilter("Liquidated", topicValues);
  }
  /**
   * Build a topics filter row for the "Initialized" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  initializedEventFilter(): string[] {
    return this.spec.eventTopicFilter("Initialized");
  }
  /**
   * Build a topics filter row for the "PoolUpdated" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  poolUpdatedEventFilter(): string[] {
    return this.spec.eventTopicFilter("PoolUpdated");
  }
  /**
   * Build a topics filter row for the "AdminChanged" event, for use in `Api.EventFilter.topics` when calling `server.getEvents`. Omitted fields match any value.
   */
  adminChangedEventFilter(): string[] {
    return this.spec.eventTopicFilter("AdminChanged");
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
}