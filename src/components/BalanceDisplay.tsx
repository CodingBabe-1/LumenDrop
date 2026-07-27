interface Props {
  balance: string | null;
  loading: boolean;
}

export default function BalanceDisplay({ balance, loading }: Props) {
  if (loading) {
    return (
      <div className="balance-display">
        <span className="spinner small" /> Loading balance...
      </div>
    );
  }

  if (balance === null) {
    return null;
  }

  const formatted = Number(balance).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 7,
  });

  return (
    <div className="balance-display">
      <span className="balance-label">Your Balance</span>
      <span className="balance-amount">
        <span className="balance-value">{formatted}</span>
        <span className="balance-currency">XLM</span>
      </span>
    </div>
  );
}
