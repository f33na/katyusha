"use server";

import { revalidatePath } from "next/cache";
import type { AssignableProjectRole } from "@katyusha/model";
import { addMember, updateMember, removeMember } from "@/entities/project";
import { ApiFetchError } from "@/shared/api";
import { addMemberSchema } from "./schema";

export type AddMemberState = { error?: string; ok?: boolean; nonce?: number };

function projectPath(projectId: string): string {
  return `/projects/${projectId}`;
}

export async function addMemberAction(
  _prev: AddMemberState,
  formData: FormData,
): Promise<AddMemberState> {
  const projectId = String(formData.get("projectId") ?? "");
  if (!projectId) return { error: "Не указан проект" };

  const parsed = addMemberSchema.safeParse({
    email: formData.get("email"),
    role: formData.get("role"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте поля" };
  }

  try {
    await addMember(projectId, parsed.data);
  } catch (e) {
    return {
      error:
        e instanceof ApiFetchError ? e.message : "Не удалось добавить участника",
    };
  }

  revalidatePath(projectPath(projectId));
  return { ok: true, nonce: Date.now() };
}

/** Смена роли участника (вызывается напрямую из клиента в transition). */
export async function updateMemberRole(
  projectId: string,
  userId: string,
  role: AssignableProjectRole,
): Promise<void> {
  await updateMember(projectId, userId, { role });
  revalidatePath(projectPath(projectId));
}

export async function removeMemberAction(formData: FormData): Promise<void> {
  const projectId = String(formData.get("projectId") ?? "");
  const userId = String(formData.get("userId") ?? "");
  if (projectId && userId) {
    await removeMember(projectId, userId);
    revalidatePath(projectPath(projectId));
  }
}
