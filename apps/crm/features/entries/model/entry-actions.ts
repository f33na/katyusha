"use server";

import { revalidatePath } from "next/cache";
import type { EntryStatus } from "@katyusha/model";
import { createEntry, updateEntry, deleteEntry } from "@/entities/entry";
import { ApiFetchError } from "@/shared/api";

export type EntryState = { error?: string; ok?: boolean; nonce?: number };

function entryPath(projectId: string, collectionId: string): string {
  return `/projects/${projectId}/collections/${collectionId}`;
}

export async function createEntryAction(
  _prev: EntryState,
  formData: FormData,
): Promise<EntryState> {
  const collectionId = String(formData.get("collectionId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (!collectionId) return { error: "Не указана коллекция" };

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(String(formData.get("data") ?? "{}"));
  } catch {
    return { error: "Некорректные данные записи" };
  }

  const slug = (String(formData.get("slug") ?? "") || undefined) as
    | string
    | undefined;
  const status = (String(formData.get("status") ?? "draft") ||
    "draft") as EntryStatus;

  try {
    await createEntry(collectionId, { slug, status, data });
  } catch (e) {
    return {
      error: e instanceof ApiFetchError ? e.message : "Не удалось создать запись",
    };
  }

  revalidatePath(entryPath(projectId, collectionId));
  return { ok: true, nonce: Date.now() };
}

export async function updateEntryAction(
  _prev: EntryState,
  formData: FormData,
): Promise<EntryState> {
  const entryId = String(formData.get("entryId") ?? "");
  const collectionId = String(formData.get("collectionId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (!entryId) return { error: "Не указана запись" };

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(String(formData.get("data") ?? "{}"));
  } catch {
    return { error: "Некорректные данные записи" };
  }

  const slug = String(formData.get("slug") ?? "");
  const status = (String(formData.get("status") ?? "draft") ||
    "draft") as EntryStatus;

  try {
    await updateEntry(entryId, { slug, status, data });
  } catch (e) {
    return {
      error:
        e instanceof ApiFetchError ? e.message : "Не удалось сохранить запись",
    };
  }

  revalidatePath(entryPath(projectId, collectionId));
  return { ok: true, nonce: Date.now() };
}

export async function deleteEntryAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const collectionId = String(formData.get("collectionId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (id) await deleteEntry(id);
  if (projectId && collectionId)
    revalidatePath(entryPath(projectId, collectionId));
}
