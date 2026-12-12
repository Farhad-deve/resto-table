import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createStaffRequest,
  deleteStaffRequest,
  getAllStaffRequest,
  getStaffRequest,
  updateStaffRequest,
} from "../api/staffApi";
import type { CreateStaff, StaffParams, UpdateStaff } from "./types";

export const useStaff = (id: number, params?: StaffParams) => {
  return useQuery({
    queryKey: ["staff", id, params],
    queryFn: () => getStaffRequest(id, params),
  });
};

export const useAllStaff = (id: number) => {
  return useQuery({
    queryKey: ["allStaff", id],
    queryFn: () => getAllStaffRequest(id),
  });
};

export const useCreateStaff = (id: number) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateStaff) => createStaffRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allStaff"] });
    },
  });
};

export const useDeleteStaff = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteStaffRequest(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allStaff"] });
    }
  })
};

export const useUpdateStaff = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id:number, data: Partial<UpdateStaff> }) => updateStaffRequest(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allStaff"] });
    }
  })
};
