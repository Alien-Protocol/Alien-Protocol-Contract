import { contract, StrKey } from "@stellar/stellar-sdk";
import { createCaatingaClient, type CaatingaWalletAdapter } from "@caatinga/client";
import type { CaatingaArtifacts } from "@caatinga/core/browser";
import artifactsJson from "../../caatinga.artifacts.json";
import { appNetwork } from "../network";
import * as vault from "./generated/collateral-vault";
import * as pool from "./generated/lending-pool";
import * as oracle from "./generated/oracle-adapter";
import * as liquidation from "./generated/liquidation-engine";
import * as factory from "./generated/deployment-factory";

export const protocolBindings = {
  "collateral-vault": vault,
  "lending-pool": pool,
  "oracle-adapter": oracle,
  "liquidation-engine": liquidation,
  "deployment-factory": factory,
} as const;

export const artifacts = artifactsJson as CaatingaArtifacts;
export type ProtocolContract = keyof typeof protocolBindings;
export function contractId(name: string) {
  return artifacts.networks?.[appNetwork.name]?.contracts?.[name]?.contractId;
}

// Use generated protocol ABIs; external token contracts resolve their ABI on-chain.
export async function connectContract(id: string, wallet: CaatingaWalletAdapter) {
  if (!StrKey.isValidContract(id)) throw new Error("A valid deployed contract address is required.");
  const name = (Object.keys(protocolBindings) as ProtocolContract[]).find(name => contractId(name) === id);
  if (name) {
    return createCaatingaClient({
      network: appNetwork, artifacts, wallet,
      contracts: { target: { contractId: id, binding: protocolBindings[name] } },
    }).contract("target");
  }
  const deployed = await contract.Client.from({ ...appNetwork, contractId: id });
  class Binding extends contract.Client {
    constructor(options: contract.ClientOptions) { super(deployed.spec, options); }
  }
  return createCaatingaClient({
    network: appNetwork, artifacts, wallet,
    contracts: { target: { contractId: id, binding: { Client: Binding } } },
  }).contract("target");
}

export function parseAmount(value: string, decimals: number): bigint {
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 38) throw new Error("Unsupported token precision.");
  if (!/^\d+(\.\d+)?$/.test(value)) throw new Error("Enter a positive decimal amount.");
  const [whole, fraction = ""] = value.split(".");
  if (fraction.length > decimals) throw new Error(`This token supports at most ${decimals} decimal places.`);
  const amount = BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, "0") || "0");
  if (amount <= 0n || amount > (1n << 127n) - 1n) throw new Error("Amount is outside the contract's supported range.");
  return amount;
}

export function formatAmount(amount: bigint, decimals: number): string {
  const digits = amount.toString().padStart(decimals + 1, "0");
  if (!decimals) return digits;
  const fraction = digits.slice(-decimals).replace(/0+$/, "");
  return digits.slice(0, -decimals) + (fraction ? `.${fraction}` : "");
}
