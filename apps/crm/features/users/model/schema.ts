import { z } from "zod";

export const USER_ROLES = ["admin", "manager", "viewer"] as const;

export const roleLabels: Record<(typeof USER_ROLES)[number], string> = {
  admin: "Админ",
  manager: "Менеджер",
  viewer: "Наблюдатель",
};

export const userSchema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Минимум 6 символов"),
  firstName: z.string().min(1, "Укажите имя"),
  lastName: z.string().min(1, "Укажите фамилию"),
  role: z.enum(USER_ROLES),
});

export type UserValues = z.infer<typeof userSchema>;
