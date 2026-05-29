import { z } from "zod";

export const orderSchema = z.object({
  name: z.string().min(2, "Введите имя (минимум 2 символа)"),
  contact: z
    .string()
    .min(4, "Введите контакт — телеграм, email или телефон"),
  project: z.string().min(10, "Опишите задачу подробнее (минимум 10 символов)"),
  budget: z.string().optional(),
});

export type OrderFormValues = z.infer<typeof orderSchema>;
