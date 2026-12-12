import { baseApi } from "@/06-shared/api";
import type { CreateMenuCategory, CreateMenuDish, MenuCategory, MenuDish, MenuDishDetail, MenuDishRecipeItem, ToggleAvailability, UpdateMenuCategory, UpdateMenuDish } from "../model/types";

export const getMenuRequest = async (id: number): Promise<MenuCategory[]> => {
  const res = await baseApi.get<MenuCategory[]>(`/restaurants/${id}/menu`);
  return res.data;
};

export const getMenuDishRequest = async (dishId: number): Promise<MenuDishDetail> => {
  const res = await baseApi.get<MenuDishDetail>(`/dishes/${dishId}`);
  return res.data;
};

export const getMenuDishRecipeItemsRequest = async (dishId: number): Promise<MenuDishRecipeItem[]> => {
  const res = await baseApi.get<MenuDishRecipeItem[]>(`/dishes/${dishId}/recipe-items`);
  return res.data;
};

export const createMenuCategoryRequest = async (id: number, data: CreateMenuCategory): Promise<Omit<MenuCategory, "dishes">> => {
  const res = await baseApi.post<Omit<MenuCategory, "dishes">>(`/restaurants/${id}/categories`, data);
  return res.data;
};

export const createMenuDishRequest = async (id: number, data: CreateMenuDish): Promise<MenuDish> => {
  const res = await baseApi.post<MenuDish>(`/categories/${id}/dishes`, data);
  return res.data;
};

export const updateMenuDishRequest = async (dishId: number, data: UpdateMenuDish): Promise<MenuDishDetail> => {
  const res = await baseApi.patch<MenuDishDetail>(`/dishes/${dishId}`, data);
  return res.data;
};

export const updateMenuCategoryRequest = async (categoryId: number, data: UpdateMenuCategory): Promise<MenuCategory> => {
  const res = await baseApi.patch<MenuCategory>(`/categories/${categoryId}`, data);
  return res.data;
};

export const toggleAvailabilityRequest = async (dishId: number, data: ToggleAvailability): Promise<MenuDishDetail> => {
  const res = await baseApi.patch<MenuDishDetail>(`/dishes/${dishId}/toggle-availability`, data);
  return res.data;
};

export const deleteMenuCategoryRequest = async (id: number) => {
  const res = await baseApi.delete(`/categories/${id}`);
  return res.data;
};

export const deleteMenuDishRequest = async (dishId: number) => {
  const res = await baseApi.delete(`/dishes/${dishId}`);
  return res.data;
};
