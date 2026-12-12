import type { PaginatedResponse } from "@/06-shared/model";
import type { CreateIngredient, Ingredient, IngredientParams, IngredientStockIn, IngredientStockOut, Transaction, TransactionParams, UpdateIngredient } from "../model/types";
import { baseApi } from "@/06-shared/api";

export const getIngredientsRequest = async (
  id: number,
  filters?: IngredientParams,
): Promise<PaginatedResponse<Ingredient[]>> => {
  const res = await baseApi.get<PaginatedResponse<Ingredient[]>>(
    `/restaurants/${id}/ingredients`,
    { params: filters },
  );
  return res.data;
};

export const getAllIngredientsRequest = async (id: number): Promise<Ingredient[]> => {
  let allIngredients: Ingredient[] = [];
  let page = 1;

  while (true) {
    const res = await getIngredientsRequest(id, { page: page });
    allIngredients.push(...res.results);

    if (!res.next) break;
    page += 1
  }

  return allIngredients;
};

export const createIngredientRequest = async (id: number, data: CreateIngredient): Promise<Ingredient> => {
  const res = await baseApi.post<Ingredient>(`/restaurants/${id}/ingredients`, data);
  return res.data;
};

export const deleteIngredientRequest = async (id: number) => {
  const res = await baseApi.delete(`/ingredients/${id}`)
  return res.data;
};

export const updateIngredientRequest = async (id: number, data: UpdateIngredient): Promise<Ingredient> => {
  const res = await baseApi.patch<Ingredient>(`/ingredients/${id}`, data);
  return res.data;
};

export const ingredientStockInRequest = async (id: number, data: IngredientStockIn): Promise<Ingredient> => {
  const newData = data.reason ? data : { ...data, reason: "Поступление" }
  const res = await baseApi.patch<Ingredient>(`/ingredients/${id}/stock-in`, newData);
  return res.data;
};

export const ingredientStockOutRequest = async (id: number, data: IngredientStockOut): Promise<Ingredient> => {
  const res = await baseApi.patch<Ingredient>(`/ingredients/${id}/stock-out`, data);
  return res.data;
};

export const getTransactionsRequest = async (id: number, params?: TransactionParams): Promise<PaginatedResponse<Transaction[]>> => {
  const res = await baseApi.get<PaginatedResponse<Transaction[]>>(`/restaurants/${id}/stock-transactions`, { params: params });
  return res.data;
};
