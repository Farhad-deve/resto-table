import type { Ingredient } from "../model/types";

export const getSuggestedQuantity = (ingredient: Ingredient): string => {
  const target = Number(ingredient.min_stock) * 2;
  const needed = target - Number(ingredient.current_stock);
  return String(Math.max(0, needed));
};
