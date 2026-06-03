import type {
  CreateEntryDto,
  Entry,
  UpdateEntryDto,
} from "@katyusha/model";
import { apiFetch } from "@/shared/api";
import { getToken } from "@/entities/session";

export async function listEntries(collectionId: string): Promise<Entry[]> {
  const token = await getToken();
  return apiFetch<Entry[]>(`/collections/${collectionId}/entries`, { token });
}

export async function getEntry(id: string): Promise<Entry> {
  const token = await getToken();
  return apiFetch<Entry>(`/entries/${id}`, { token });
}

export async function createEntry(
  collectionId: string,
  dto: CreateEntryDto,
): Promise<Entry> {
  const token = await getToken();
  return apiFetch<Entry>(`/collections/${collectionId}/entries`, {
    method: "POST",
    body: dto,
    token,
  });
}

export async function updateEntry(
  id: string,
  dto: UpdateEntryDto,
): Promise<Entry> {
  const token = await getToken();
  return apiFetch<Entry>(`/entries/${id}`, {
    method: "PATCH",
    body: dto,
    token,
  });
}

export async function deleteEntry(id: string): Promise<void> {
  const token = await getToken();
  await apiFetch<void>(`/entries/${id}`, { method: "DELETE", token });
}
