import { z } from "zod";

export const sendEmailSchema = z.object({
    to: z.string().email("Введите корректный email"),
    subject: z.string().min(1, "Тема обязательна").max(255),
    mode: z.enum(["text", "html"]),
    body: z.string().min(1, "Текст письма обязателен"),
});

export type SendEmailFormData = z.infer<typeof sendEmailSchema>;
