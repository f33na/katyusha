import Link from "next/link";
import type { Project } from "@katyusha/model";
import { Badge, SmallHead, Text, type ComponentVariant } from "@/shared/ui";

const statusVariant: Record<Project["status"], ComponentVariant> = {
  active: "accent",
  archived: "secondary",
};

const statusLabel: Record<Project["status"], string> = {
  active: "активен",
  archived: "в архиве",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="flex flex-col gap-3 border border-sub/15 p-5 transition-colors duration-200 hover:border-sub"
    >
      <div className="flex items-start justify-between gap-3">
        <SmallHead tag="h3" textSize="small-head">
          {project.name}
        </SmallHead>
        <Badge variant={statusVariant[project.status]}>
          {statusLabel[project.status]}
        </Badge>
      </div>
      <Text className="text-hint" textSize="common">
        /{project.slug}
      </Text>
      {project.domain && (
        <Text className="text-hint/70" textSize="common">
          {project.domain}
        </Text>
      )}
    </Link>
  );
}
