import { listProjects, ProjectCard } from "@/entities/project";
import { CreateProjectForm } from "@/features/projects";

export default async function DashboardPage() {
  const projects = await listProjects();

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_320px]">
      <section className="flex flex-col gap-4">
        <h1 className="text-lg font-semibold">Проекты</h1>
        {projects.length === 0 ? (
          <p className="text-sm text-black/50">
            Пока нет проектов. Создайте первый справа.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      <aside>
        <CreateProjectForm />
      </aside>
    </div>
  );
}
