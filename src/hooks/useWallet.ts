import { useState, useCallback, useEffect, type Dispatch, type SetStateAction } from "react";
import { isConnected, getAddress } from "@stellar/freighter-api";
import { fetchBalance } from "../utils/stellar";

export interface WalletState {
  publicKey: string | null;
  balance: string | null;
  connected: boolean;
  loading: boolean;
  error: string | null;
}

export function useWallet(): {
  wallet: WalletState;
  connect: () => Promise<void>;
  disconnect: () => void;
} {
  const [wallet, setWallet] = useState<WalletState>({
    publicKey: null,
    balance: null,
    connected: false,
    loading: false,
    error: null,
  });

  // Check if already connected on mount
  useEffect(() => {
    let cancelled = false;
    async function checkConnection() {
      try {
      const { isConnected: connected } = await isConnected();
      if (connected && !cancelled) {
        const { address: pk } = await getAddress();
        if (pk && !cancelled) {
          const bal = await fetchBalance(pk);
            if (!cancelled) {
              setWallet({
                publicKey: pk,
                balance: bal,
                connected: true,
                loading: false,
                error: null,
              });
            }
          }
        }
      } catch {
        // Wallet not available or user not connected
      }
    }
    checkConnection();
    return () => {
      cancelled = true;
    };
  }, []);

  const connect = useCallback(async () => {
    setWallet((w) => ({ ...w, loading: true, error: null }));
    try {
      const { isConnected: connected } = await isConnected();
      if (!connected) {
        throw new Error(
          "Freighter wallet not detected. Please install the Freighter browser extension."
        );
      }
      const { address: pk } = await getAddress();
      if (!pk) {
        throw new Error("No account selected in Freighter. Please select an account.");
      }
      const bal = await fetchBalance(pk);
      setWallet({
        publicKey: pk,
        balance: bal,
        connected: true,
        loading: false,
        error: null,
      });
    } catch (err: any) {
      setWallet((w) => ({
        ...w,
        loading: false,
        error: err?.message ?? "Failed to connect wallet",
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setWallet({
      publicKey: null,
      balance: null,
      connected: false,
      loading: false,
      error: null,
    });
  }, []);

  return { wallet, connect, disconnect };
}
