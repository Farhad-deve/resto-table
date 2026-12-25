import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createOrderRequest,
  deleteOrderRequest,
  getAllOpenOrdersRequest,
  getOrderRequest,
  getOrdersRequest,
  setOrderStatusRequest,
  updateOrderRequest,
} from "../api/ordersApi";
import type { CreateOrder, OrderParams, OrderStatus, UpdateOrder } from "./types";

export const useOrders = (id: number, orderParams?: OrderParams) => {
  return useQuery({
    queryKey: ["orders", id, orderParams],
    queryFn: () => getOrdersRequest(id, orderParams),
  });
};

export const useAllOpenOrders = (restId: number) => {
  return useQuery({
    queryKey: ["orders", "allOpenOrders", restId],
    queryFn: () => getAllOpenOrdersRequest(restId)
  });
};

export const useOrder = (orderId: number) => {
  return useQuery({
    enabled: orderId !== undefined,
    queryKey: ["orders", "oneOrder", orderId],
    queryFn: () => getOrderRequest(orderId)
  });
};

export const useCreateOrder = (restId: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateOrder) => createOrderRequest(restId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tables"] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  })
};

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ orderId, data }: { orderId: number; data: UpdateOrder }) => updateOrderRequest(orderId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    }
  })
};

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteOrderRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

export const useSetOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: OrderStatus }) =>
      setOrderStatusRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["tables"] });
    },
  });
};
