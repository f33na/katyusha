"use server";

import { revalidatePath } from "next/cache";
import { createUser } from "@/entities/user";
import { ApiFetchError } from "@/shared/api";
import { userSchema } from "./schema";

export type CreateUserState = { error?: string; ok?: boolean; nonce?: number };

export async function createUserAction(
  _prev: CreateUserState,
  formData: FormData,
): Promise<CreateUserState> {
  const parsed = userSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    role: formData.get("role"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте поля" };
  }

  try {
    await createUser(parsed.data);
  } catch (e) {
    return {
      error:
        e instanceof ApiFetchError
          ? e.message
          : "Не удалось создать пользователя",
    };
  }

  revalidatePath("/admin");
  return { ok: true, nonce: Date.now() };
}
