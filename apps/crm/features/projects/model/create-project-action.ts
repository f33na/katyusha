"use server";

import { revalidatePath } from "next/cache";
import { createProject } from "@/entities/project";
import { ApiFetchError } from "@/shared/api";
import { projectSchema } from "./schema";

export type CreateProjectState = { error?: string; ok?: boolean };

export async function createProjectAction(
  _prev: CreateProjectState,
  formData: FormData,
): Promise<CreateProjectState> {
  const parsed = projectSchema.safeParse({
    name: formData.get("name"),
    slug: formData.get("slug"),
    domain: (formData.get("domain") as string) || undefined,
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Проверьте поля" };
  }

  try {
    await createProject(parsed.data);
  } catch (e) {
    return {
      error: e instanceof ApiFetchError ? e.message : "Не удалось создать проект",
    };
  }

  revalidatePath("/");
  return { ok: true };
}
