export interface MenuCategory {
  id: number;
  name: string;
  order_index: string;
  retaurant: number;
  dishes: MenuDish[];
}

export interface MenuDish {
  id: number;
  category: number;
  description: null | string;
  is_available: boolean;
  name: string;
  price: string;
}

export interface CreateMenuCategory {
  name: string;
  order_index: string;
}

export interface UpdateMenuCategory {
  name?: string;
  order_index?: string;
}

export const MENU_DISH_UNIT = ["kg", "gr", "mg", "l", "ml", "none"] as const;
export type MenuDishUnit = typeof MENU_DISH_UNIT[number];

export interface MenuDishRecipeItem {
  id: number;
  dish: number;
  ingredient: number;
  quantity_per_serving: string;
  unit: MenuDishUnit;
}

export interface MenuDishDetail extends MenuDish {
  recipe_items: number[];
}

export interface CreateMenuDishRecipeItem {
  ingredient: number;
  quantity_per_serving: string;
  unit: MenuDishUnit;
}

export interface CreateMenuDish {
  name: string;
  price: string;
  description?: string | null;
  is_available?: boolean;
  recipe_items: CreateMenuDishRecipeItem[];
}

export interface UpdateMenuDish {
  name: string;
  price: string;
  description?: string | null;
}

export interface ToggleAvailability {
  is_available: boolean;
}

export type MenuDishesStatus = "all" | "on-sale" | "stopList";
