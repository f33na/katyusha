import type { User } from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "./token";

/** Текущий пользователь по токену из cookie; null — если не авторизован. */
export async function getCurrentUser(): Promise<User | null> {
  const token = await getToken();
  if (!token) return null;
  try {
    return await apiFetch<User>("/auth/me", { token });
  } catch {
    return null;
  }
}
