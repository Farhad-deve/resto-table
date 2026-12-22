import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createMenuCategoryRequest, createMenuDishRequest, deleteMenuCategoryRequest, deleteMenuDishRequest, getMenuDishRecipeItemsRequest, getMenuDishRequest, getMenuRequest, toggleAvailabilityRequest, updateMenuCategoryRequest, updateMenuDishRequest } from "../api/menuApi";
import type { CreateMenuCategory, CreateMenuDish, ToggleAvailability, UpdateMenuCategory, UpdateMenuDish } from "./types";

export const useMenu = (id: number) => {
  return useQuery({
    queryKey: ["menu", id],
    queryFn: () => getMenuRequest(id),
  });
};

export const useMenuDish = (dishId: number, enabled: boolean) => {
  return useQuery({
    enabled: enabled,
    queryKey: ["menuDish", dishId],
    queryFn: () => getMenuDishRequest(dishId)
  });
};

export const useMenuDishRecipeItems = (dishId: number, enabled: boolean) => {
  return useQuery({
    enabled: enabled,
    queryKey: ["menuDishRecipeItems", dishId],
    queryFn: () => getMenuDishRecipeItemsRequest(dishId)
  });
};

export const useCreateMenuCategory = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateMenuCategory) => createMenuCategoryRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] })
    }
  })
};

export const useCreateMenuDish = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateMenuDish) => createMenuDishRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    }
  });
};

export const useUpdateMenuCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({categoryId, data}: { categoryId: number, data: UpdateMenuCategory}) => updateMenuCategoryRequest(categoryId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
    }
  });
};

export const useUpdateMenuDish = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dishId, data }: { dishId: number; data: UpdateMenuDish }) => updateMenuDishRequest(dishId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["menuDishRecipeItems"] });
    }
  });
};

export const useToggleAvailability = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dishId, data }: { dishId:number, data: ToggleAvailability }) => toggleAvailabilityRequest(dishId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["restAdminStats"] });
    }
  })
};

export const useDeleteMenuCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteMenuCategoryRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] })
    }
  });
};

export const useDeleteMenuDish = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteMenuDishRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["menu"] });
      queryClient.invalidateQueries({ queryKey: ["restAdminStats"] })
    }
  });
};