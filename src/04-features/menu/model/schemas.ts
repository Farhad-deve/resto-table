import { MENU_DISH_UNIT } from '@/05-entities/menu';
import { z } from 'zod';

export const createMenuCategorySchema = z.object({
    name: z.string().trim().min(1, "Введите название"),
    order_index: z.string().trim().regex(/^\d*$/, "Только цифры").max(3, "Максимум 3 символов")
});

export const updateMenuCategorySchema = z.object({
    name: z.string().trim().min(1, "Введите название").optional(),
    order_index: z.string().trim().regex(/^\d*$/, "Только цифры").max(3, "Максимум 3 символов").optional()
});

const recipeItemSchema = z.object({
    id: z.number().optional(),
    ingredient: z.int().positive("Выберите ингредиент"),
    quantity_per_serving: z.string().trim().min(1, "Укажите количество")
        .regex(/^\d+(\.\d+)?$/, "Введите корректное число")
        .refine((v) => Number(v) > 0, "Укажите количество больше нуля"),
    unit: z.enum(MENU_DISH_UNIT)
});

export const createMenuDishSchema = z.object({
    name: z.string().trim().min(1, "Введите название"),
    price: z.string().trim().min(1, "Введите цену").refine((v) => Number(v) > 0),
    description: z.string().trim().optional(),
    recipe_items: z.array(recipeItemSchema).min(1, "Выберите хотя бы один ингредиент")
});

export const updateMenuDishSchema = z.object({
    name: z.string().trim().min(1, "Введите название"),
    price: z.string().trim().min(1, "Введите цену").refine((v) => Number(v) > 0),
    description: z.string().trim().optional(),
    recipe_items: z.array(recipeItemSchema).min(1, "Выберите хотя бы один ингредиент")
});

export type CreateMenuCategoryFormData = z.infer<typeof createMenuCategorySchema>;
export type UpdateMenuCategoryFormData = z.infer<typeof updateMenuCategorySchema>;
export type CreateMenuDishFormData = z.infer<typeof createMenuDishSchema>;
export type UpdateMenuDishFormData = z.infer<typeof updateMenuDishSchema>;