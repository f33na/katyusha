import type { AdminStats } from "@katyusha/model";
import { MediumHead, Text } from "@/shared/ui";

const cells: { key: keyof AdminStats; label: string }[] = [
  { key: "users", label: "Пользователи" },
  { key: "projects", label: "Проекты" },
  { key: "collections", label: "Коллекции" },
  { key: "entries", label: "Записи" },
  { key: "publishedEntries", label: "Опубликовано" },
];

export function StatsGrid({ stats }: { stats: AdminStats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cells.map(({ key, label }) => (
        <div
          key={key}
          className="flex flex-col gap-2 border border-sub/15 p-5"
        >
          <MediumHead tag="p" textSize="medium-head" className="tabular-nums">
            {stats[key]}
          </MediumHead>
          <Text className="text-hint" textSize="common">
            {label}
          </Text>
        </div>
      ))}
    </div>
  );
}
