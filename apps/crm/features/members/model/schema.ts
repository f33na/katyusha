import { z } from "zod";

export const MEMBER_ROLES = ["editor", "viewer"] as const;

export const memberRoleLabels: Record<(typeof MEMBER_ROLES)[number], string> = {
  editor: "Редактор",
  viewer: "Наблюдатель",
};

export const addMemberSchema = z.object({
  email: z.string().email("Некорректный email"),
  role: z.enum(MEMBER_ROLES),
});

export type AddMemberValues = z.infer<typeof addMemberSchema>;
