import { baseApi } from "@/06-shared/api";
import type { PaginatedResponse } from "@/06-shared/model";
import type { CreateStaff, Staff, StaffParams, UpdateStaff } from "../model/types";
import { addCountryCode } from "@/06-shared/utils";

export const getStaffRequest = async (
  id: number,
  filters?: StaffParams,
): Promise<PaginatedResponse<Staff[]>> => {
  const res = await baseApi.get<PaginatedResponse<Staff[]>>(
    `/restaurants/${id}/staff`,
    { params: filters },
  );
  return res.data;
};

export const getAllStaffRequest = async (id: number): Promise<Staff[]> => {
  let allStaff: Staff[] = [];
  let page = 1;

  while (true) {
    const res = await getStaffRequest(id, { page: page });
    allStaff.push(...res.results);

    if (!res.next) break;
    page += 1
  }

  return allStaff;
};

export const createStaffRequest = async (id: number, data: CreateStaff) => {
  const newData = { ...data, phone_number: addCountryCode(data.phone_number) }
  const res = await baseApi.post(`/restaurants/${id}/staff`, newData  );
  return res.data;
};

export const deleteStaffRequest = async (id: number) => {
  const res = await baseApi.delete(`/staff/${id}`);
  return res.data;
};

export const updateStaffRequest = async (id: number, data: Partial<UpdateStaff>) => {
  const newData = data.phone_number
    ? { ...data, phone_number: addCountryCode(data.phone_number) }
    : data;
  const res = await baseApi.patch(`staff/${id}`, newData);
  return res.data;
};
