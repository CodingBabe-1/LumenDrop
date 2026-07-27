import {
  Horizon,
  TransactionBuilder,
  Operation,
  Networks,
  Asset,
  Transaction,
  type Memo,
  type MemoType,
} from "@stellar/stellar-sdk";
import { signTransaction } from "@stellar/freighter-api";

/** The Stellar testnet recipient address for donations, configurable via VITE_RECIPIENT_ADDRESS env variable */
export const RECIPIENT_ADDRESS: string =
  import.meta.env.VITE_RECIPIENT_ADDRESS ??
  "GALAXYVOICEJ2L5M5YMLQGQJ7V7AAPFRMNRNJMGOC4F5UGHLHE2VOKR5";

/** Horizon testnet server */
const horizon = new Horizon.Server("https://horizon-testnet.stellar.org");

/** Stellar testnet passphrase */
const NETWORK = Networks.TESTNET;

/**
 * Fetch the XLM balance for a given public key.
 */
export async function fetchBalance(publicKey: string): Promise<string> {
  const account = await horizon.loadAccount(publicKey);
  const xlm = account.balances.find((b) => b.asset_type === "native");
  return xlm?.balance ?? "0";
}

/**
 * Build, sign, and submit a Payment operation from sender to the fixed recipient.
 * Returns the Horizon transaction response on success.
 *
 * @param senderPublicKey - The Freighter wallet's public key
 * @param amount - Amount of XLM to send as a string (e.g., "5")
 */
export async function sendTip(
  senderPublicKey: string,
  amount: string
): Promise<Horizon.HorizonApi.SubmitTransactionResponse> {
  // 1. Load sender account for sequence number
  const account = await horizon.loadAccount(senderPublicKey);

  // 2. Build the transaction
  const tx = new TransactionBuilder(account, {
    fee: "100",
    networkPassphrase: NETWORK,
  })
    .addOperation(
      Operation.payment({
        destination: RECIPIENT_ADDRESS,
        asset: Asset.native(),
        amount,
      })
    )
    .setTimeout(30)
    .build();

  // 3. Sign with Freighter
  const xdr = tx.toXDR();
  const signedResp = await signTransaction(xdr, {
    networkPassphrase: NETWORK,
    address: senderPublicKey,
  });

  // 4. Reconstruct Transaction from signed XDR and submit
  const signedTx = TransactionBuilder.fromXDR(
    signedResp.signedTxXdr,
    NETWORK
  ) as Transaction<Memo<MemoType>, Operation[]>;
  const result = await horizon.submitTransaction(signedTx);
  return result;
}

/**
 * Fetch recent payment operations TO the recipient address from Horizon.
 * Returns up to `limit` records.
 */
export async function fetchRecentTips(
  limit: number = 20
): Promise<
  {
    hash: string;
    amount: string;
    from: string;
    createdAt: string;
  }[]
> {
  const response = await horizon
    .payments()
    .forAccount(RECIPIENT_ADDRESS)
    .limit(limit)
    .order("desc")
    .call();

  return response.records
    .filter(
      (r) =>
        r.type === "payment" &&
        (r as any).asset_type === "native" &&
        (r as any).to === RECIPIENT_ADDRESS
    )
    .map((r: any) => ({
      hash: r.transaction_hash,
      amount: r.amount,
      from: r.from,
      createdAt: r.created_at,
    }));
}

/**
 * Get the Stellar Expert explorer URL for a transaction hash on testnet.
 */
export function explorerUrl(txHash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${txHash}`;
}
