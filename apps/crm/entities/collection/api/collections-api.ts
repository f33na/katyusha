import type {
  Collection,
  CreateCollectionDto,
  UpdateCollectionDto,
} from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

export async function listCollections(
  projectId: string,
): Promise<Collection[]> {
  const token = await getToken();
  return apiFetch<Collection[]>(`/projects/${projectId}/collections`, { token });
}

export async function getCollection(id: string): Promise<Collection> {
  const token = await getToken();
  return apiFetch<Collection>(`/collections/${id}`, { token });
}

export async function createCollection(
  projectId: string,
  dto: CreateCollectionDto,
): Promise<Collection> {
  const token = await getToken();
  return apiFetch<Collection>(`/projects/${projectId}/collections`, {
    method: "POST",
    body: dto,
    token,
  });
}

export async function updateCollection(
  id: string,
  dto: UpdateCollectionDto,
): Promise<Collection> {
  const token = await getToken();
  return apiFetch<Collection>(`/collections/${id}`, {
    method: "PATCH",
    body: dto,
    token,
  });
}

export async function deleteCollection(id: string): Promise<void> {
  const token = await getToken();
  await apiFetch<void>(`/collections/${id}`, { method: "DELETE", token });
}
