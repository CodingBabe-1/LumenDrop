import type { WalletState } from "../hooks/useWallet";

interface Props {
  wallet: WalletState;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function WalletConnect({ wallet, onConnect, onDisconnect }: Props) {
  if (wallet.connected && wallet.publicKey) {
    const shortKey = `${wallet.publicKey.slice(0, 6)}...${wallet.publicKey.slice(-4)}`;
    return (
      <div className="wallet-connected">
        <div className="wallet-status">
          <span className="status-dot connected" />
          <span>Connected</span>
        </div>
        <span className="wallet-address" title={wallet.publicKey}>
          {shortKey}
        </span>
        <button className="btn btn-disconnect" onClick={onDisconnect}>
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className="wallet-prompt">
      <button
        className="btn btn-connect"
        onClick={onConnect}
        disabled={wallet.loading}
      >
        {wallet.loading ? (
          <>
            <span className="spinner" /> Connecting...
          </>
        ) : (
          <>
            <img
              src="https://freighter.app/favicon-32x32.png"
              alt="Freighter"
              className="freighter-icon"
              width={20}
              height={20}
            />
            Connect Freighter Wallet
          </>
        )}
      </button>
      {wallet.error && <p className="error-msg">{wallet.error}</p>}
    </div>
  );
}
