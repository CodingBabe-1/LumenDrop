const PRESETS = [5, 10, 25, 50, 100];

interface Props {
  selected: number | null;
  onSelect: (amount: number) => void;
  disabled: boolean;
}

export default function TipButtons({ selected, onSelect, disabled }: Props) {
  return (
    <div className="tip-buttons">
      <h3>Quick Tip</h3>
      <div className="preset-grid">
        {PRESETS.map((amt) => (
          <button
            key={amt}
            className={`preset-btn ${selected === amt ? "selected" : ""}`}
            onClick={() => onSelect(amt)}
            disabled={disabled}
          >
            {amt} XLM
          </button>
        ))}
      </div>
    </div>
  );
}
