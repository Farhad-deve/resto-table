import type { PaginatedResponse } from "@/06-shared/model";
import type { CreateOrder, Order, OrderParams, OrderStatus, UpdateOrder } from "../model/types";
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

export const getOrderRequest = async (orderId: number): Promise<Order> => {
  const res = await baseApi.get<Order>(`/orders/${orderId}`);
  return res.data;
};

export const getAllOpenOrdersRequest = async (restId: number): Promise<Order[]> => {
  let allOpenOrders: Order[] = [];
  let page = 1;

  while (true) {
    const res = await getOrdersRequest(restId, { page: page, status: "open" });
    allOpenOrders.push(...res.results);

    if (!res.next) break;
    page += 1
  }

  return allOpenOrders;
};

export const createOrderRequest = async (restId: number, data: CreateOrder): Promise<Order> => {
  const res = await baseApi.post<Order>(`/restaurants/${restId}/orders`, data);
  return res.data;
};

export const updateOrderRequest = async (orderId: number, data: UpdateOrder): Promise<Order> => {
  const res = await baseApi.patch<Order>(`/orders/${orderId}`, data);
  return res.data;
}

export const deleteOrderRequest = async (id: number) => {
  const res = await baseApi.delete(`/orders/${id}`);
  return res.data;
};

export const setOrderStatusRequest = async (id: number, data: OrderStatus) => {
  const res = await baseApi.patch(`/orders/${id}/status`, { status: data });
  return res.data;
};
