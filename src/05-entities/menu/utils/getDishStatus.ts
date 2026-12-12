import type { MenuDish } from "../model/types"

export const getDishStatus = (dish: MenuDish): "on-sale" | "stopList" => {
  return dish.is_available ? "on-sale" : "stopList"
};
