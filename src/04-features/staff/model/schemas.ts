import { STAFF_ROLES } from "@/05-entities/staff";
import { z } from "zod";

export const createStaffSchema = z.object({
  first_name: z.string().trim().min(1, "Обязательное поле").max(30, "Макс 30"),
  last_name: z.string().trim().min(1, "Обязательное поле").max(30, "Макс 30"),
  phone_number: z.string().trim().min(1, "Обязательное поле").regex(/^\d{9}$/, "Введите 9 цифр."),
  password: z.string().trim().min(8, "Не менее 8 символов"),
  role: z.enum(STAFF_ROLES, { error: "Выберите роль" }),
});

export const updateStaffSchema = z.object({
  first_name: z.string().trim().min(1, "Обязательное поле").max(30, "Макс 30"),
  last_name: z.string().trim().min(1, "Обязательное поле").max(30, "Макс 30"),
  phone_number: z.string().trim().min(1, "Обязательное поле").regex(/^\d{9}$/, "Введите 9 цифр."),
  role: z.enum(STAFF_ROLES, { error: "Выберите роль" }),
});

export const updatePasswordStaffSchema = z.object({
  password: z.string().trim().min(8, "Не менее 8 символов"),
});

export type CreateStaffFormData = z.infer<typeof createStaffSchema>;
export type UpdateStaffFormData = z.infer<typeof updateStaffSchema>;
export type UpdatePasswordStaffFormData = z.infer<typeof updatePasswordStaffSchema>;
