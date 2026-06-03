import type { Entry } from "@katyusha/model";
import { CONTENT_API_URL, CONTENT_PROJECT } from "@/shared/config";

const REVALIDATE = 300; // секунд: ISR-кэш контента из CRM

/**
 * Тянет опубликованные записи коллекции из CRM (public read-only API).
 * Возвращает null, если контент-API не настроен или недоступен —
 * вызывающий код падает на статический фолбэк.
 */
export async function fetchPublishedEntries(
  collectionKey: string,
): Promise<Entry[] | null> {
  if (!CONTENT_API_URL) return null;
  try {
    const res = await fetch(
      `${CONTENT_API_URL}/public/${CONTENT_PROJECT}/${collectionKey}`,
      { next: { revalidate: REVALIDATE } },
    );
    if (!res.ok) return null;
    return (await res.json()) as Entry[];
  } catch {
    return null;
  }
}
