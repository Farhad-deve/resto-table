import type { MenuDishUnit } from "@/05-entities/menu";

export function getCompatibleRecipeUnit(
  ingredientUnit: "kg" | "l",
  currentUnit: MenuDishUnit,
): MenuDishUnit {
  if (currentUnit === "none") return "none";

  const allowedUnits: MenuDishUnit[] =
    ingredientUnit === "kg" ? ["kg", "gr", "mg"] : ["l", "ml"];

  if (allowedUnits.includes(currentUnit)) return currentUnit;

  return ingredientUnit === "kg" ? "gr" : "ml";
};