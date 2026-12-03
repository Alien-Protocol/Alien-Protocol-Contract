import {Spec, AssembledTransaction, Client as ContractClient, ClientOptions as ContractClientOptions, MethodOptions, ExternalExecutableRef} from '@stellar/stellar-sdk/contract';
import {Address, xdr} from '@stellar/stellar-sdk';

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export interface Client {
  /**
   * The address is derived from the signing admin and salt. Each V1
   * initializer takes the admin first, followed by its configuration.
   */
  deploy({ admin, salt, wasm_hash, config }: { admin: string | Address; salt: Uint8Array; wasm_hash: Uint8Array; config: Array<any> }, options?: MethodOptions): Promise<AssembledTransaction<string>>;
}

// eslint-disable-next-line @typescript-eslint/no-unsafe-declaration-merging -- intentional: Client is both the typed interface and the ContractClient subclass that dispatches its methods via Proxy.
export class Client extends ContractClient {
  constructor(public readonly options: ContractClientOptions) {
    super(
      new Spec(["AAAAAAAAAIFUaGUgYWRkcmVzcyBpcyBkZXJpdmVkIGZyb20gdGhlIHNpZ25pbmcgYWRtaW4gYW5kIHNhbHQuIEVhY2ggVjEKaW5pdGlhbGl6ZXIgdGFrZXMgdGhlIGFkbWluIGZpcnN0LCBmb2xsb3dlZCBieSBpdHMgY29uZmlndXJhdGlvbi4AAAAAAAAGZGVwbG95AAAAAAAEAAAAAAAAAAVhZG1pbgAAAAAAABMAAAAAAAAABHNhbHQAAAPuAAAAIAAAAAAAAAAJd2FzbV9oYXNoAAAAAAAD7gAAACAAAAAAAAAABmNvbmZpZwAAAAAD6gAAAAAAAAABAAAAEw=="]),
      options
    );
  }

   static deploy<T = Client>(options: MethodOptions & Omit<ContractClientOptions, 'contractId'> & { salt?: Uint8Array; address?: string; } & ({ wasmHash: Uint8Array | string; format?: "hex" | "base64"; externalRef?: never; } | { externalRef: ExternalExecutableRef; wasmHash?: never; format?: never; })): Promise<AssembledTransaction<T>> {
    return ContractClient.deploy(null, options);
  }
  public readonly fromJson = {
    deploy : this.txFromJson<string>
  };

  /** @deprecated Use fromJson instead. */
  public readonly fromJSON = this.fromJson;

}