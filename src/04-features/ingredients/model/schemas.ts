import { formatStock, INGREDIENT_UNIT, type IngredientUnit } from "@/05-entities/ingredients";
import { z } from "zod";

export const createIngredientSchema = z.object({
  name: z.string().trim().min(1, "Введите название"),
  unit: z.enum(INGREDIENT_UNIT, { error: "Выберите единица" }),
  current_stock: z
    .string()
    .regex(/^(([0-9]+)(\.[0-9]+)?)?$/, "Введите корректное число").optional(),
  min_stock: z
    .string()
    .regex(/^(([0-9]+)(\.[0-9]+)?)?$/, "Введите корректное число").optional(),
});

export const updateIngredientSchema = z.object({
  name: z.string().trim().min(1, "Введите название"),
  unit: z.enum(INGREDIENT_UNIT, { error: "Выберите единица" }),
  min_stock: z
    .string()
    .regex(/^(([0-9]+)(\.[0-9]+)?)?$/, "Введите корректное число").optional(),
});

export const ingredientStockInSchema = z.object({
  quantity: z
    .string().trim().min(1, "Обязательное поле")
    .regex(/^(([0-9]+)(\.[0-9]+)?)$/, "Введите корректное число")
    .refine((value) => Number(value) > 0, "Укажите количество больше нуля"),
  reason: z.string().trim().optional(),
});

export const ingredientStockOutSchema = z.object({
  quantity: z
    .string().trim().min(1, "Укажите количеству")
    .regex(/^(([0-9]+)(\.[0-9]+)?)$/, "Введите корректное число")
    .refine((value) => Number(value) > 0, "Укажите количество больше нуля"),
  reason: z.string().trim().min(1, "Укажите причину"),
});

export const createIngredientStockOutSchema = (currentStock: string, unit: IngredientUnit) => z.object({
  quantity: z
    .string().trim().min(1, "Укажите количеству")
    .regex(/^(([0-9]+)(\.[0-9]+)?)$/, "Введите корректное число")
    .refine((value) => Number(value) > 0, "Укажите количество больше нуля")
    .refine((value) => Number(value) <= Number(currentStock), `На складе только ${formatStock(currentStock)} ${unit === "kg" ? "кг" : "л"}`),
  reason: z.string().trim().min(1, "Укажите причину"),
})

export type CreateIngredientFormData = z.infer<typeof createIngredientSchema>;
export type UpdateIngredientFormData = z.infer<typeof updateIngredientSchema>;
export type IngredientStockInFormData = z.infer<typeof ingredientStockInSchema>;
export type IngredientStockOutFormData = z.infer<typeof ingredientStockOutSchema>;
