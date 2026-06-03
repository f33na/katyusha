import type {
  AddProjectMemberDto,
  ProjectAccess,
  ProjectMember,
  ProjectMemberDetail,
  UpdateProjectMemberDto,
} from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

/** Роль текущего пользователя в проекте (для гейтинга UI). */
export async function getMyAccess(projectId: string): Promise<ProjectAccess> {
  const token = await getToken();
  return apiFetch<ProjectAccess>(`/projects/${projectId}/me`, { token });
}

export async function listMembers(
  projectId: string,
): Promise<ProjectMemberDetail[]> {
  const token = await getToken();
  return apiFetch<ProjectMemberDetail[]>(`/projects/${projectId}/members`, {
    token,
  });
}

export async function addMember(
  projectId: string,
  dto: AddProjectMemberDto,
): Promise<ProjectMember> {
  const token = await getToken();
  return apiFetch<ProjectMember>(`/projects/${projectId}/members`, {
    method: "POST",
    body: dto,
    token,
  });
}

export async function updateMember(
  projectId: string,
  userId: string,
  dto: UpdateProjectMemberDto,
): Promise<ProjectMember> {
  const token = await getToken();
  return apiFetch<ProjectMember>(`/projects/${projectId}/members/${userId}`, {
    method: "PATCH",
    body: dto,
    token,
  });
}

export async function removeMember(
  projectId: string,
  userId: string,
): Promise<void> {
  const token = await getToken();
  await apiFetch<void>(`/projects/${projectId}/members/${userId}`, {
    method: "DELETE",
    token,
  });
}
