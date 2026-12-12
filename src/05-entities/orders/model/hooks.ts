import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteOrderRequest,
  getOrdersRequest,
  setOrderStatusRequest,
} from "../api/ordersApi";
import type { OrderParams, OrderStatus } from "./types";

export const useOrders = (id: number, orderParams?: OrderParams) => {
  return useQuery({
    queryKey: ["orders", id, orderParams],
    queryFn: () => getOrdersRequest(id, orderParams),
  });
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
