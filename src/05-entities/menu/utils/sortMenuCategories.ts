import type { MenuCategory } from "../model/types";

export const sortMenuCategories = (categories?: MenuCategory[]): MenuCategory[] => {
  return (categories ?? []).toSorted(
    (a, b) => Number(a.order_index) - Number(b.order_index),
  );
};
