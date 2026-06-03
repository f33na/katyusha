import type { MediaAsset } from "@katyusha/model";

/** Загружает файл через Next route-handler /api/media (он добавит токен). */
export async function uploadMedia(file: File): Promise<MediaAsset> {
  const body = new FormData();
  body.append("file", file);

  const res = await fetch("/api/media", { method: "POST", body });
  const data = (await res.json().catch(() => null)) as
    | (MediaAsset & { error?: string })
    | null;

  if (!res.ok || !data) {
    throw new Error(data?.error ?? "Не удалось загрузить файл");
  }
  return data;
}
