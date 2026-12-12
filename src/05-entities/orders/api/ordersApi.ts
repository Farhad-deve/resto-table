import type { PaginatedResponse } from "@/06-shared/model";
import type { Order, OrderParams, OrderStatus } from "../model/types";
import { baseApi } from "@/06-shared/api";

export const getOrdersRequest = async (
  id: number,
  filters?: OrderParams,
): Promise<PaginatedResponse<Order[]>> => {
  const res = await baseApi.get<PaginatedResponse<Order[]>>(
    `/restaurants/${id}/orders`,
    { params: filters },
  );
  return res.data;
};

export const deleteOrderRequest = async (id: number) => {
  const res = await baseApi.delete(`/orders/${id}`);
  return res.data;
};

export const setOrderStatusRequest = async (id: number, data: OrderStatus) => {
  const res = await baseApi.patch(`/orders/${id}/status`, { status: data });
  return res.data;
};
