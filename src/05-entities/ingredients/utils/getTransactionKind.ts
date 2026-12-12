import type { Transaction, TransactionKind } from "../model/types";

export const getTransactionKind = (transaction: Transaction): TransactionKind => {
  if (transaction.type === "in") return "in";
  const reason = (transaction.reason ?? "").trim().toLowerCase();
  if (reason.startsWith("заказ")) return "auto";
  return "out";
};
