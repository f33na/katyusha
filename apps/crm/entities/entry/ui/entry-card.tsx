import type { Entry } from "@katyusha/model";
import { Badge, Text, type ComponentVariant } from "@/shared/ui";

const statusVariant: Record<Entry["status"], ComponentVariant> = {
  draft: "secondary",
  published: "accent",
};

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
    <article className="flex flex-col gap-2 border border-sub/15 p-5">
      <div className="flex items-center justify-between gap-3">
        <Text tag="p" className="text-sub" textSize="common">
          {entry.slug || entry.id.slice(0, 8)}
        </Text>
        <Badge variant={statusVariant[entry.status]}>
          {statusLabel[entry.status]}
        </Badge>
      </div>
      <Text className="truncate text-hint" textSize="common">
        {preview(entry.data)}
      </Text>
    </article>
  );
}
