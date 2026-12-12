import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getReservationsRequest, setReservationStatusRequest } from "../api/reservationsApi";
import type { ReservationParams, ReservationStatus } from "./types";

export const useReservations = (params?: ReservationParams) => {
  return useQuery({
    queryKey: ["reservations", params],
    queryFn: () => getReservationsRequest(params),
  });
};

export const useSetReservationStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number, data: ReservationStatus }) => setReservationStatusRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reservations"] });
      queryClient.invalidateQueries({ queryKey: ["tables"] });
      queryClient.invalidateQueries({ queryKey: ["restAdminStats"] });
    },
  });
};
