import { NextRequest, NextResponse } from "next/server";
import type { MediaAsset } from "@katyusha/model";
import { API_BASE_URL } from "@/shared/api";
import { getToken } from "@/entities/session";

/** Проксирует загрузку файла на backend /media, добавляя Bearer-токен из cookie. */
export async function POST(req: NextRequest) {
  const token = await getToken();
  if (!token) {
    return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
  }

  const incoming = await req.formData();
  const file = incoming.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Файл не передан" }, { status: 400 });
  }

  const body = new FormData();
  body.append("file", file, file.name);

  const res = await fetch(`${API_BASE_URL}/media`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body,
  });

  const data = (await res.json().catch(() => null)) as
    | (MediaAsset & { message?: string })
    | null;

  if (!res.ok) {
    return NextResponse.json(
      { error: data?.message ?? "Не удалось загрузить файл" },
      { status: res.status },
    );
  }

  return NextResponse.json(data as MediaAsset);
}
