import { LayerArrowDown, LayerArrowUp, ReceiptText, type LucideIcon } from "lucide-react";
import type { StockStatus, TransactionKind } from "../model/types";

type StockLook = { color: string; textColor: string; }

export const stockLook: Record<StockStatus, StockLook> = {
    out: { color: "#c92a2a", textColor: "#c92a2a" },
    low: { color: "#e67700", textColor: "#e67700" },
    normal: { color: "#40c057", textColor: "#000" },
};

type TransactionLook = { bgColor: string; icon: LucideIcon; textIconColor: string; }

export const transactionLook: Record<TransactionKind, TransactionLook> = {
    in: { bgColor: "#ebfbee", icon: LayerArrowDown, textIconColor: "#2b8a3e" },
    auto: { bgColor: "#e7f5ff", icon: ReceiptText, textIconColor: "#1864ab" },
    out: { bgColor: "#fff5f5", icon: LayerArrowUp, textIconColor: "#c92a2a" }
};