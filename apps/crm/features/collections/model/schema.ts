import { z } from "zod";

export const FIELD_TYPES = [
  "text",
  "richtext",
  "number",
  "boolean",
  "date",
  "image",
  "select",
  "reference",
  "group",
] as const;

const keyRegex = /^[a-zA-Z][a-zA-Z0-9_]*$/;

/** Под-поле группы — без дальнейшей вложенности (один уровень). */
const subFieldDefSchema = z.object({
  key: z.string().regex(keyRegex, "ключ: латиница/цифры/_, с буквы"),
  label: z.string().min(1, "укажите подпись"),
  type: z.enum(FIELD_TYPES),
  required: z.boolean().optional(),
  multiple: z.boolean().optional(),
  options: z.array(z.string()).optional(),
});

export const fieldDefSchema = z.object({
  key: z.string().regex(keyRegex, "ключ: латиница/цифры/_, с буквы"),
  label: z.string().min(1, "укажите подпись"),
  type: z.enum(FIELD_TYPES),
  required: z.boolean().optional(),
  multiple: z.boolean().optional(),
  options: z.array(z.string()).optional(),
  refCollectionKey: z.string().optional(),
  /** Под-поля для type: "group". */
  fields: z.array(subFieldDefSchema).optional(),
});

export const collectionSchema = z.object({
  key: z
    .string()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Только строчные латинские буквы, цифры и дефис",
    ),
  name: z.string().min(2, "Минимум 2 символа"),
  fields: z.array(fieldDefSchema).min(1, "Добавьте хотя бы одно поле"),
});

export type FieldDefValues = z.infer<typeof fieldDefSchema>;
export type CollectionValues = z.infer<typeof collectionSchema>;
