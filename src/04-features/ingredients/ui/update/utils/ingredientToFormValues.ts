import type { UpdateIngredientFormData } from "@/04-features/ingredients/model/schemas";
import { type Ingredient } from "@/05-entities/ingredients";

export const ingredientToFormValues = (
  ingredient: Ingredient,
): UpdateIngredientFormData => {
  const minStockNumber = Number(ingredient.min_stock)

  return {
    name: ingredient.name,
    unit: ingredient.unit,
    min_stock: 
      Number.isFinite(minStockNumber) && minStockNumber > 0
        ? String(minStockNumber)
        : "",
  };
};
