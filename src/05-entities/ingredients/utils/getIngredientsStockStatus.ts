import type { Ingredient, StockStatus } from "../model/types";

export const getIngredientsStockStatus = (ingredient: Ingredient): StockStatus => {
  const numberCurrentStock = Number(ingredient.current_stock);
  const numberMinStock = Number(ingredient.min_stock);
  if (numberCurrentStock <= 0) return "out";
  if (numberCurrentStock > 0 && numberCurrentStock < (numberMinStock || 0))
    return "low";
  return "normal";
};
