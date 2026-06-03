import type { Entry } from "@katyusha/model";
import { fetchPublishedEntries } from "@/shared/api";
import type { BaseContacts } from "../model/base";
import { grichContacts } from "../model/grich";
import { fenContacts } from "../model/fen";

const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** Запись CRM-коллекции `contacts` → BaseContacts. */
function toContacts(entry: Entry): BaseContacts {
  const d = entry.data;
  return {
    telegram: {
      href: str(d.telegramHref),
      nickname: str(d.telegramNickname),
    },
  };
}

export type SiteContacts = {
  grich: BaseContacts;
  fen: BaseContacts;
};

/** Контакты из CRM (если контент-API настроен), иначе статический фолбэк. */
export async function getContacts(): Promise<SiteContacts> {
  const remote = await fetchPublishedEntries("contacts");
  if (!remote || remote.length === 0) {
    return { grich: grichContacts, fen: fenContacts };
  }
  const bySlug = new Map(remote.map((e) => [e.slug ?? "", toContacts(e)]));
  return {
    grich: bySlug.get("grich") ?? grichContacts,
    fen: bySlug.get("fen") ?? fenContacts,
  };
}
