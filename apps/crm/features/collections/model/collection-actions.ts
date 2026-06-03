"use server";

import { revalidatePath } from "next/cache";
import { createCollection, deleteCollection } from "@/entities/collection";
import { ApiFetchError } from "@/shared/api";
import { collectionSchema } from "./schema";

export type CollectionState = { error?: string; ok?: boolean; nonce?: number };

export async function createCollectionAction(
  _prev: CollectionState,
  formData: FormData,
): Promise<CollectionState> {
  const projectId = String(formData.get("projectId") ?? "");
  if (!projectId) return { error: "Не указан проект" };

  let fields: unknown;
  try {
    fields = JSON.parse(String(formData.get("fields") ?? "[]"));
  } catch {
    return { error: "Некорректное описание полей" };
  }

  const parsed = collectionSchema.safeParse({
    key: formData.get("key"),
    name: formData.get("name"),
    fields,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте поля" };
  }

  try {
    await createCollection(projectId, parsed.data);
  } catch (e) {
    return {
      error:
        e instanceof ApiFetchError ? e.message : "Не удалось создать коллекцию",
    };
  }

  revalidatePath(`/projects/${projectId}`);
  return { ok: true, nonce: Date.now() };
}

export async function deleteCollectionAction(formData: FormData): Promise<void> {
  const id = String(formData.get("id") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  if (id) await deleteCollection(id);
  if (projectId) revalidatePath(`/projects/${projectId}`);
}
