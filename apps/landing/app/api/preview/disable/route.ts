import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";

/** Выключает режим превью и возвращает на указанный путь (или на главную). */
export async function GET(req: NextRequest) {
  const path = req.nextUrl.searchParams.get("path") || "/";
  (await draftMode()).disable();
  redirect(path);
}
