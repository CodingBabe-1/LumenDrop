import { QRCodeSVG } from "qrcode.react";
import { RECIPIENT_ADDRESS } from "../utils/stellar";

export default function RecipientInfo() {
  const shortAddr = `${RECIPIENT_ADDRESS.slice(0, 8)}...${RECIPIENT_ADDRESS.slice(-6)}`;

  return (
    <div className="recipient-card">
      <div className="recipient-avatar">
        <div className="avatar-circle">LD</div>
        <h2>LumenDrop Creator</h2>
      </div>
      <p className="recipient-subtitle">
        Support this creator by sending XLM on the Stellar Testnet
      </p>
      <div className="qr-container">
        <div className="qr-wrapper">
          <QRCodeSVG
            value={RECIPIENT_ADDRESS}
            size={160}
            bgColor="#ffffff"
            fgColor="#1a1a2e"
            level="M"
            includeMargin={true}
          />
        </div>
      </div>
      <div className="address-box">
        <span className="address-label">Recipient Address</span>
        <code className="address-text" title={RECIPIENT_ADDRESS}>
          {shortAddr}
        </code>
        <button
          className="copy-btn"
          onClick={() => navigator.clipboard.writeText(RECIPIENT_ADDRESS)}
          title="Copy address"
        >
          📋
        </button>
      </div>
      <p className="qr-hint">
        Scan the QR code with a wallet that supports QR-based sending
      </p>
    </div>
  );
}
