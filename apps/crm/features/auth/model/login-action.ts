"use server";

import { redirect } from "next/navigation";
import type { AuthResponse } from "@katyusha/model";
import { apiFetch, ApiFetchError } from "@/shared/api";
import { setToken } from "@/entities/session";
import { loginSchema } from "./schema";

export type LoginState = { error?: string };

export async function loginAction(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте поля" };
  }

  try {
    const res = await apiFetch<AuthResponse>("/auth/login", {
      method: "POST",
      body: parsed.data,
    });
    await setToken(res.tokens.accessToken);
  } catch (e) {
    return {
      error: e instanceof ApiFetchError ? e.message : "Не удалось войти",
    };
  }

  redirect("/");
}
