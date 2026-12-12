import type { UpdateStaffFormData } from "@/04-features/staff/model/schemas";
import type { Staff } from "@/05-entities/staff";
import { removeCountryCode } from "@/06-shared/utils";

export const staffToFormValues = (data: Staff): Partial<UpdateStaffFormData> => {
  return {
    first_name: data.first_name,
    last_name: data.last_name,
    phone_number: removeCountryCode(data.phone_number),
    role: data.role
  }
}
