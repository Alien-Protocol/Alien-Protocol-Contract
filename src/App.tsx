import { WalletProvider } from "@caatinga/client/react";
import type { CaatingaArtifacts } from "@caatinga/core/browser";
import artifactsJson from "../caatinga.artifacts.json";
import { LendingPanel } from "./components/LendingPanel";
import { WalletButton } from "./components/WalletButton";
import { WalletModal } from "./components/WalletModal";
import { appNetwork } from "./network.js";
import { stellarWalletAdapter } from "./wallet.js";

const artifacts = artifactsJson as CaatingaArtifacts;
const contracts = [
  ["collateral-vault", "Collateral Vault", "Collateral custody and positions."],
  ["lending-pool", "Lending Pool", "Liquidity, borrowing, and repayment."],
  ["oracle-adapter", "Oracle Adapter", "Asset prices and freshness checks."],
  ["liquidation-engine", "Liquidation Engine", "Position health and liquidation settlement."],
  ["deployment-factory", "Deployment Factory", "Contract deployment and initialization."],
] as const;

export default function App() {
  return (
    <WalletProvider adapter={stellarWalletAdapter} options={{ persist: true }}>
      <main className="app-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">Stellar lending protocol</p>
            <h1>Alien Protocol</h1>
          </div>
          <WalletButton />
        </header>
        <LendingPanel key={appNetwork.name} />
        <section className="protocol-panel" aria-labelledby="protocol-title">
          <div className="protocol-panel__header">
            <h2 id="protocol-title">Protocol contracts</h2>
            <span className="network-pill">{appNetwork.name}</span>
          </div>
          <p>Contract addresses recorded for the selected network.</p>
          <ul className="contract-list">
            {contracts.map(([key, name, description]) => {
              const contractId = artifacts.networks?.[appNetwork.name]?.contracts?.[key]?.contractId;
              return (
                <li key={key}>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  {contractId ? <code>{contractId}</code> : <p>No deployment recorded</p>}
                </li>
              );
            })}
          </ul>
        </section>
      </main>
      <WalletModal />
    </WalletProvider>
  );
}
