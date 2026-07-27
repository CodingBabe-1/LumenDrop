export interface TipRecord {
  hash: string;
  amount: string;
  from: string;
  createdAt: string;
}

export type TxStatus = "idle" | "awaiting_signature" | "submitting" | "confirmed" | "failed";

export interface TransactionState {
  status: TxStatus;
  hash: string | null;
  error: string | null;
  amount: string | null;
}
