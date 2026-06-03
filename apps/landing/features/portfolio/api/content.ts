import type { Entry } from "@katyusha/model";
import type { Work, WorkCategorySlug } from "@/entities/work";
import { fetchPublishedEntries } from "@/shared/api";
import { works as staticWorks } from "../model/works";

const str = (v: unknown): string => (typeof v === "string" ? v : "");
const strArr = (v: unknown): string[] | undefined =>
  Array.isArray(v) ? v.map(String) : undefined;

/** CRM-запись → доменная модель Work. Ключи data повторяют поля Work. */
function toWork(entry: Entry): Work {
  const d = entry.data;
  return {
    slug: entry.slug ?? str(d.slug),
    title: str(d.title),
    category: (str(d.category) || "web") as WorkCategorySlug,
    year: str(d.year),
    kind: str(d.kind),
    summary: str(d.summary),
    cover: d.cover ? str(d.cover) : undefined,
    externalHref: d.externalHref ? str(d.externalHref) : undefined,
    description: strArr(d.description),
    role: d.role ? str(d.role) : undefined,
    gallery: strArr(d.gallery),
    hasShowcase: Boolean(d.hasShowcase) || undefined,
  };
}

/** Работы из CRM (если контент-API настроен и доступен), иначе статический фолбэк. */
export async function getWorks(): Promise<Work[]> {
  const remote = await fetchPublishedEntries("works");
  if (!remote || remote.length === 0) return staticWorks;
  return remote.map(toWork);
}
