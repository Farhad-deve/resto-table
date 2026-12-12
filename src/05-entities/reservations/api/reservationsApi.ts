import type { PaginatedResponse } from "@/06-shared/model";
import type { Reservation, ReservationParams, ReservationStatus } from "../model/types";
import { baseApi } from "@/06-shared/api";

export const getReservationsRequest = async (filters?: ReservationParams): Promise<PaginatedResponse<Reservation[]>> => {
  const res = await baseApi.get<PaginatedResponse<Reservation[]>>("/reservations", { params: filters });
  return res.data;
};

export const setReservationStatusRequest = async (id:number, data: ReservationStatus) => {
  const res = await baseApi.patch(`/reservations/${id}/status`, { status: data });
  return res.data;
};
