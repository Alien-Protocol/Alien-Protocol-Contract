import { useState, type FormEvent } from "react";
import { useWallet } from "@caatinga/client/react";
import { StrKey } from "@stellar/stellar-sdk";
import { connectContract, contractId, formatAmount, parseAmount } from "../contracts/protocol";
import { LoadingModal } from "./LoadingModal";

const actions = {
  deposit: "Deposit collateral", withdraw: "Withdraw collateral", supply: "Supply liquidity",
  withdraw_liquidity: "Withdraw liquidity", borrow: "Borrow", repay: "Repay",
} as const;
type Action = keyof typeof actions;

export function LendingPanel() {
  const { publicKey, session } = useWallet();
  const [action, setAction] = useState<Action>("deposit");
  const [asset, setAsset] = useState("");
  const [amount, setAmount] = useState("");
  const [busy, setBusy] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [snapshot, setSnapshot] = useState<{ user: string; supply: string; debt: string; symbol: string }>();
  const isCollateral = action === "deposit" || action === "withdraw";
  const target = contractId(isCollateral ? "collateral-vault" : "lending-pool");

  async function refresh() {
    if (!publicKey) return;
    setBusy("Reading your position…"); setError(""); setSnapshot(undefined);
    try {
      const id = contractId("lending-pool");
      if (!id) throw new Error("Deploy and initialize the lending pool first.");
      const pool = await connectContract(id, session.adapter);
      const tokenId = await pool.read<string | undefined>("get_borrow_asset");
      if (!tokenId) throw new Error("The lending pool is not initialized.");
      const token = await connectContract(tokenId, session.adapter);
      const [decimals, symbol, supply, debt] = await Promise.all([
        token.read<number>("decimals"), token.read<string>("symbol"),
        pool.read<bigint>("get_user_supply", { user: publicKey }),
        pool.read<bigint>("get_user_debt", { user: publicKey }),
      ]);
      setSnapshot({ user: publicKey, symbol, supply: formatAmount(supply, decimals), debt: formatAmount(debt, decimals) });
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(""); }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!publicKey || !target || busy) return;
    setBusy("Preparing transaction and requesting wallet approval…"); setError(""); setMessage("");
    try {
      const client = await connectContract(target, session.adapter);
      const tokenId = isCollateral ? asset.trim() : await client.read<string | undefined>("get_borrow_asset");
      if (!tokenId || !StrKey.isValidContract(tokenId)) throw new Error("A valid token contract address is required. Check protocol initialization.");
      const token = await connectContract(tokenId, session.adapter);
      const decimals = await token.read<number>("decimals");
      const args: Record<string, unknown> = { user: publicKey, amount: parseAmount(amount.trim(), decimals) };
      if (isCollateral || action === "borrow" || action === "repay") args.asset = tokenId;
      if (session.getState().publicKey !== publicKey) throw new Error("Wallet changed. Please retry with the current wallet.");
      const result = await client.invoke(action, args);
      setMessage(`Transaction ${result.status}.${result.transactionHash ? ` Hash: ${result.transactionHash}` : ""}${result.status === "pending" ? " Confirmation is unresolved. Check the hash before retrying." : ""}`);
      if (result.status === "confirmed") { setAmount(""); setSnapshot(undefined); }
      if (result.status === "failed") setError("The contract rejected the transaction. Check your balance, collateral, and protocol configuration.");
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(""); }
  }

  return <section className="protocol-panel lending-panel" aria-labelledby="lending-title" aria-busy={Boolean(busy)}>
    <div className="protocol-panel__header"><h2 id="lending-title">Manage your position</h2><button type="button" className="secondary-button" onClick={() => void refresh()} disabled={!publicKey || !contractId("lending-pool") || Boolean(busy)}>Refresh balances</button></div>
    {snapshot?.user === publicKey && <dl className="position-balances"><div><dt>Supplied</dt><dd>{snapshot.supply} {snapshot.symbol}</dd></div><div><dt>Debt including interest</dt><dd>{snapshot.debt} {snapshot.symbol}</dd></div></dl>}
    <form onSubmit={submit}>
      <fieldset disabled={Boolean(busy)}>
        <label>Action<select value={action} onChange={event => { setAction(event.target.value as Action); setError(""); setMessage(""); }}>{Object.entries(actions).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        {isCollateral ? <label>Collateral token contract<input value={asset} onChange={event => setAsset(event.target.value)} placeholder="C…" required spellCheck={false} /></label> : <p>The pool's configured borrowing token is used for this action.</p>}
        <label>Amount<input value={amount} onChange={event => setAmount(event.target.value)} inputMode="decimal" placeholder="0.00" required /></label>
        <p>Amounts are in token units. Precision is read from the token contract. Your wallet will request approval before submission.</p>
        {!target && <p role="status">No deployment recorded. Deploy and initialize the protocol, then rebuild the app to load its addresses.</p>}
        {!publicKey && <p>Connect your wallet to manage your position.</p>}
        <button type="submit" disabled={!publicKey || !target}>{actions[action]}</button>
      </fieldset>
    </form>
    {error && <p className="wallet-error" role="alert">{error}</p>}
    {message && <p className="transaction-status" role="status">{message}</p>}
    {busy && <LoadingModal label={busy} />}
  </section>;
}
