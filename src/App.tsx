import { useState, useCallback } from "react";
import { useWallet } from "./hooks/useWallet";
import { useRecentTips } from "./hooks/useRecentTips";
import { sendTip, RECIPIENT_ADDRESS } from "./utils/stellar";
import type { TransactionState } from "./types";
import RecipientInfo from "./components/RecipientInfo";
import WalletConnect from "./components/WalletConnect";
import BalanceDisplay from "./components/BalanceDisplay";
import TipButtons from "./components/TipButtons";
import CustomAmount from "./components/CustomAmount";
import TransactionStatus from "./components/TransactionStatus";
import RecentTips from "./components/RecentTips";
import "./App.css";

export default function App() {
  const { wallet, connect, disconnect } = useWallet();
  const { tips, loading: tipsLoading, error: tipsError, refresh } = useRecentTips();

  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [tx, setTx] = useState<TransactionState>({
    status: "idle",
    hash: null,
    error: null,
    amount: null,
  });

  const effectiveAmount = customAmount || String(selectedPreset ?? "");

  const handleSend = useCallback(async () => {
    if (!wallet.publicKey || !effectiveAmount) return;
    const amount = effectiveAmount;

    setTx({ status: "awaiting_signature", hash: null, error: null, amount });

    try {
      setTx({ status: "submitting", hash: null, error: null, amount });
      const result = await sendTip(wallet.publicKey, amount);
      setTx({
        status: "confirmed",
        hash: result.hash,
        error: null,
        amount,
      });
      setSelectedPreset(null);
      setCustomAmount("");
      // Refresh tips & balance after successful send
      refresh();
      // Refresh balance by reconnecting (lightweight)
      if (wallet.publicKey) {
        connect();
      }
    } catch (err: any) {
      setTx({
        status: "failed",
        hash: null,
        error: err?.message ?? "Transaction failed. Please try again.",
        amount,
      });
    }
  }, [wallet.publicKey, effectiveAmount, refresh, connect]);

  const dismissTx = useCallback(() => {
    setTx({ status: "idle", hash: null, error: null, amount: null });
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">💧</span>
          <h1>LumenDrop</h1>
        </div>
        <p className="tagline">Send a tip. Make a difference.</p>
      </header>

      <main className="main-content">
        <section className="donation-card">
          <RecipientInfo />

          <div className="divider" />

          <WalletConnect
            wallet={wallet}
            onConnect={connect}
            onDisconnect={disconnect}
          />

          {wallet.connected && (
            <div className="tipping-section">
              <BalanceDisplay
                balance={wallet.balance}
                loading={wallet.loading}
              />

              <TipButtons
                selected={selectedPreset}
                onSelect={(amt) => {
                  setSelectedPreset(amt);
                  setCustomAmount("");
                }}
                disabled={tx.status === "awaiting_signature" || tx.status === "submitting"}
              />

              <CustomAmount
                amount={customAmount}
                onAmount={(val) => {
                  setCustomAmount(val);
                  setSelectedPreset(null);
                }}
                onSend={handleSend}
                disabled={
                  tx.status === "awaiting_signature" || tx.status === "submitting"
                }
                sending={
                  tx.status === "awaiting_signature" || tx.status === "submitting"
                }
              />

              <TransactionStatus tx={tx} onDismiss={dismissTx} />
            </div>
          )}
        </section>

        <aside className="sidebar">
          <RecentTips tips={tips} loading={tipsLoading} error={tipsError} />
        </aside>
      </main>

      <footer className="app-footer">
        <p>
          Built for the Stellar Testnet •{" "}
          <a
            href="https://laboratory.stellar.org/#account-creator?network=test"
            target="_blank"
            rel="noopener noreferrer"
          >
            Fund Test Account
          </a>
        </p>
      </footer>
    </div>
  );
}
