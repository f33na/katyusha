import type { AdminStats, Project } from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

export async function getAdminStats(): Promise<AdminStats> {
  const token = await getToken();
  return apiFetch<AdminStats>("/admin/stats", { token });
}

export async function getUserProjects(userId: string): Promise<Project[]> {
  const token = await getToken();
  return apiFetch<Project[]>(`/admin/users/${userId}/projects`, { token });
}
