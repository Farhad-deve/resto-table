import { z } from 'zod';

export const tableSchema = z.object({
    number: z.string().trim().regex(/^[0-9]*$/, "Должно быть число").min(1, "Укажите номер стола"),
    seats: z.string().min(1, "Укажите число мест"),
});

export type TableFormData = z.infer<typeof tableSchema>;