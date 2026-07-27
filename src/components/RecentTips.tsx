import type { TipRecord } from "../types";
import { explorerUrl } from "../utils/stellar";

interface Props {
  tips: TipRecord[];
  loading: boolean;
  error: string | null;
}

function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function RecentTips({ tips, loading, error }: Props) {
  return (
    <div className="recent-tips">
      <h3>
        Recent Tips{" "}
        <span className="tip-count">{tips.length > 0 ? `(${tips.length})` : ""}</span>
        {loading && <span className="spinner small" />}
      </h3>

      {error && <p className="error-msg small">{error}</p>}

      {!loading && tips.length === 0 && !error && (
        <p className="empty-tips">No tips yet. Be the first!</p>
      )}

      <ul className="tips-list">
        {tips.map((tip) => (
          <li key={tip.hash} className="tip-item">
            <div className="tip-meta">
              <span className="tip-amount">+{tip.amount} XLM</span>
              <span className="tip-time">{timeAgo(tip.createdAt)}</span>
            </div>
            <div className="tip-from">
              from{" "}
              <a
                href={explorerUrl(tip.hash)}
                target="_blank"
                rel="noopener noreferrer"
                className="tip-hash-link"
              >
                {tip.from.slice(0, 6)}...{tip.from.slice(-4)}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
