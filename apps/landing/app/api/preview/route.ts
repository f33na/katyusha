import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { CONTENT_PREVIEW_TOKEN } from "@/shared/config";

/**
 * Включает режим превью черновиков: /api/preview?token=<secret>&path=/portfolio/...
 * Без корректного токена — 401. Дальше fetchPublishedEntries отдаёт черновики.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const token = searchParams.get("token");
  const path = searchParams.get("path") || "/";

  if (!CONTENT_PREVIEW_TOKEN || token !== CONTENT_PREVIEW_TOKEN) {
    return NextResponse.json({ error: "Неверный токен" }, { status: 401 });
  }

  (await draftMode()).enable();
  redirect(path);
}
