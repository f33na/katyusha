import type { Entry } from "@katyusha/model";

const statusLabel: Record<Entry["status"], string> = {
  draft: "черновик",
  published: "опубликовано",
};

/** Краткое превью data: первые пары ключ-значение. */
function preview(data: Record<string, unknown>): string {
  return Object.entries(data)
    .slice(0, 3)
    .map(([key, value]) => `${key}: ${String(value)}`)
    .join(" · ");
}

export function EntryCard({ entry }: { entry: Entry }) {
  return (
    <article className="rounded-lg border border-black/10 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">
          {entry.slug || entry.id.slice(0, 8)}
        </span>
        <span className="text-xs text-black/50">
          {statusLabel[entry.status]}
        </span>
      </div>
      <p className="mt-1 truncate text-sm text-black/50">{preview(entry.data)}</p>
    </article>
  );
}
