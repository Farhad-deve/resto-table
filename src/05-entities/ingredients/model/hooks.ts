import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createIngredientRequest,
  deleteIngredientRequest,
  getAllIngredientsRequest,
  getIngredientsRequest,
  getTransactionsRequest,
  ingredientStockInRequest,
  ingredientStockOutRequest,
  updateIngredientRequest,
} from "../api/ingredientsApi";
import type {
  CreateIngredient,
  IngredientParams,
  IngredientStockIn,
  IngredientStockOut,
  TransactionParams,
  UpdateIngredient,
} from "./types";

export const useIngredients = (id: number, params?: IngredientParams) => {
  return useQuery({
    queryKey: ["ingredients", id, params],
    queryFn: () => getIngredientsRequest(id, params),
  });
};

export const useAllIngredients = (id: number | undefined, enabled = true) => {
  return useQuery({
    queryKey: ["allIngredients", id],
    enabled: enabled && id !== undefined,
    queryFn: () => getAllIngredientsRequest(id as number),
  });
};

export const useCreateIngredient = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateIngredient) => createIngredientRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
    },
  });
};

export const useUpdateIngredient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateIngredient }) =>
      updateIngredientRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
    },
  });
};

export const useDeleteIngredient = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteIngredientRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
    },
  });
};

export const useIngredientStockIn = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: IngredientStockIn }) =>
      ingredientStockInRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    }
  });
};

export const useIngredientStockInMany = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ items, reason }: {
      items: { id: number; quantity: string }[];
      reason?: string;
    }) => {
      let succeeded = 0;

      for (const item of items) {
        await ingredientStockInRequest(item.id, {
          quantity: item.quantity,
          ...(reason ? { reason } : {}),
        });
        succeeded += 1;
      }

      return succeeded;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    },
  });
};

export const useIngredientStockOut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: IngredientStockOut }) =>
      ingredientStockOutRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allIngredients"] });
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
    }
  });
};

export const useTransactions = (id: number, params?: TransactionParams) => {
  return useQuery({
    queryKey: ["transactions", id, params],
    queryFn: () => getTransactionsRequest(id, params),
  });
};
