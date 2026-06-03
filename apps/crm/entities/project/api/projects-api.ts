import type {
  CreateProjectDto,
  Project,
  UpdateProjectDto,
} from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

export async function listProjects(): Promise<Project[]> {
  const token = await getToken();
  return apiFetch<Project[]>("/projects", { token });
}

export async function getProject(id: string): Promise<Project> {
  const token = await getToken();
  return apiFetch<Project>(`/projects/${id}`, { token });
}

export async function createProject(dto: CreateProjectDto): Promise<Project> {
  const token = await getToken();
  return apiFetch<Project>("/projects", { method: "POST", body: dto, token });
}

export async function updateProject(
  id: string,
  dto: UpdateProjectDto,
): Promise<Project> {
  const token = await getToken();
  return apiFetch<Project>(`/projects/${id}`, {
    method: "PATCH",
    body: dto,
    token,
  });
}

export async function deleteProject(id: string): Promise<void> {
  const token = await getToken();
  await apiFetch<void>(`/projects/${id}`, { method: "DELETE", token });
}
