export interface Staff {
  id: number;
  restaurant: number;
  role: StaffRole;
  is_active: boolean;
  phone_number: string;
  first_name: string;
  last_name: string;
}

export interface StaffParams {
  page: number;
}

export interface CreateStaff {
  role: StaffRole;
  phone_number: string;
  first_name: string;
  last_name: string;
  password: string;
}

export interface UpdateStaff {
  is_active: boolean;
  role: StaffRole;
  first_name: string;
  last_name: string;
  phone_number: string;
  password: string;
}

export const STAFF_ROLES = ["waiter", "cook", "storekeeper"] as const;
export type StaffRole = typeof STAFF_ROLES[number];
