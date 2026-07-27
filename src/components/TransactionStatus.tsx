import type { TransactionState } from "../types";
import { explorerUrl } from "../utils/stellar";

interface Props {
  tx: TransactionState;
  onDismiss: () => void;
}

export default function TransactionStatus({ tx, onDismiss }: Props) {
  if (tx.status === "idle") return null;

  const statusConfig: Record<
    string,
    { icon: string; label: string; className: string }
  > = {
    awaiting_signature: {
      icon: "✍️",
      label: "Awaiting signature...",
      className: "status-awaiting",
    },
    submitting: {
      icon: "⏳",
      label: "Submitting transaction...",
      className: "status-submitting",
    },
    confirmed: {
      icon: "✅",
      label: `Tip sent! ${tx.amount} XLM`,
      className: "status-confirmed",
    },
    failed: {
      icon: "❌",
      label: "Transaction failed",
      className: "status-failed",
    },
  };

  const config = statusConfig[tx.status];

  return (
    <div className={`tx-status ${config.className}`}>
      <div className="tx-status-header">
        <span className="tx-status-icon">{config.icon}</span>
        <span className="tx-status-label">{config.label}</span>
        {tx.status !== "awaiting_signature" && tx.status !== "submitting" && (
          <button className="btn-dismiss" onClick={onDismiss}>
            ✕
          </button>
        )}
      </div>
      {tx.status === "confirmed" && tx.hash && (
        <div className="tx-details">
          <p className="tx-hash">
            Tx:{" "}
            <a
              href={explorerUrl(tx.hash)}
              target="_blank"
              rel="noopener noreferrer"
              className="explorer-link"
            >
              {tx.hash.slice(0, 12)}...{tx.hash.slice(-8)}
              <span className="external-icon"> ↗</span>
            </a>
          </p>
          <p className="tx-thank-you">
            🎉 Thank you for your support! Your tip helps this creator keep doing
            what they love.
          </p>
        </div>
      )}
      {tx.status === "failed" && tx.error && (
        <div className="tx-details">
          <p className="tx-error">{tx.error}</p>
        </div>
      )}
    </div>
  );
}
