import type { Project } from "@katyusha/model";

const statusLabel: Record<Project["status"], string> = {
  active: "активен",
  archived: "в архиве",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-black/10 p-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium">{project.name}</h3>
        <span className="text-xs text-black/50">
          {statusLabel[project.status]}
        </span>
      </div>
      <p className="mt-1 text-sm text-black/60">/{project.slug}</p>
      {project.domain && (
        <p className="mt-1 text-sm text-black/40">{project.domain}</p>
      )}
    </article>
  );
}
