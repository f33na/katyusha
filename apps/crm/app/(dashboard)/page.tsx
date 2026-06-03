import { listProjects, ProjectCard } from "@/entities/project";
import { CreateProjectForm } from "@/features/projects";
import { MediumHead, Text } from "@/shared/ui";

export default async function DashboardPage() {
  const projects = await listProjects();

  return (
    <div className="grid gap-8 md:grid-cols-[1fr_320px]">
      <section className="flex flex-col gap-5">
        <MediumHead tag="h1" textSize="medium-head">
          Проекты
        </MediumHead>
        {projects.length === 0 ? (
          <Text className="text-hint">
            Пока нет проектов. Создайте первый справа.
          </Text>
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
