import type { MenuCategory } from "../model/types";

export const getSelectedMenuCategory = (
  sortedCategories: MenuCategory[],
  categoryId: string | null,
): MenuCategory | undefined => {
  return (
    sortedCategories.find((category) => String(category.id) === categoryId) ??
    sortedCategories[0]
  );
};
