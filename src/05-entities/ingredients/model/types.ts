export interface Ingredient {
  restaurant: number;
  id: number;
  name: string;
  current_stock: string;
  unit: IngredientUnit;
  min_stock: string;
}

export interface IngredientParams {
  page?: number;
}

export interface CreateIngredient {
  name: string;
  unit: IngredientUnit;
  current_stock?: string;
  min_stock?: string;
}

export interface UpdateIngredient {
  name: string;
  unit: IngredientUnit;
  min_stock?: string;
}

export interface IngredientStockIn {
  quantity: string;
  reason?: string;
}
export interface IngredientStockOut {
  quantity: string;
  reason: string;
}

export type StockStatus = "low" | "normal" | "out";

export const INGREDIENT_UNIT = ["kg", "l"] as const;
export type IngredientUnit = typeof INGREDIENT_UNIT[number];

export type TransactionType = "in" | "out";
export type TransactionKind = TransactionType | "auto";

export interface Transaction {
  id: number;
  type: TransactionType;
  quantity: string;
  reason: string;
  created_at: string;
  ingredient: number;
}

export interface TransactionParams {
  page?: number;
  page_size?: number;
  date?: string;
}