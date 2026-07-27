interface Props {
  onAmount: (amount: string) => void;
  onSend: () => void;
  disabled: boolean;
  sending: boolean;
  amount: string;
}

export default function CustomAmount({
  onAmount,
  onSend,
  disabled,
  sending,
  amount,
}: Props) {
  return (
    <div className="custom-amount">
      <h3>Custom Amount</h3>
      <div className="custom-input-row">
        <div className="input-wrapper">
          <input
            type="number"
            step="0.1"
            min="0.1"
            placeholder="0.0"
            value={amount}
            onChange={(e) => onAmount(e.target.value)}
            disabled={disabled}
            className="amount-input"
            onKeyDown={(e) => {
              if (e.key === "Enter" && amount && Number(amount) > 0) {
                onSend();
              }
            }}
          />
          <span className="input-suffix">XLM</span>
        </div>
        <button
          className="btn btn-send"
          onClick={onSend}
          disabled={disabled || sending || !amount || Number(amount) <= 0}
        >
          {sending ? (
            <>
              <span className="spinner" /> Sending...
            </>
          ) : (
            "Send Tip"
          )}
        </button>
      </div>
    </div>
  );
}
