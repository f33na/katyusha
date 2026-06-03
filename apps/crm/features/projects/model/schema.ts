import { z } from "zod";

export const projectSchema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  slug: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Только строчные латинские буквы, цифры и дефис",
    ),
  domain: z.string().optional(),
});

export type ProjectValues = z.infer<typeof projectSchema>;
