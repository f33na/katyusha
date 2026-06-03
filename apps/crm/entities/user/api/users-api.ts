import type { CreateUserDto, User } from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

export async function listUsers(): Promise<User[]> {
  const token = await getToken();
  return apiFetch<User[]>("/users", { token });
}

export async function getUser(id: string): Promise<User> {
  const token = await getToken();
  return apiFetch<User>(`/users/${id}`, { token });
}

export async function createUser(dto: CreateUserDto): Promise<User> {
  const token = await getToken();
  return apiFetch<User>("/users", { method: "POST", body: dto, token });
}
