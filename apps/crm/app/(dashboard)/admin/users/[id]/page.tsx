import Link from "next/link";
import type { Project } from "@katyusha/model";
import { getUser } from "@/entities/user";
import { getUserProjects } from "@/entities/admin";
import { roleLabels } from "@/features/users";
import {
  Badge,
  MediumHead,
  SmallHead,
  Text,
  type ComponentVariant,
} from "@/shared/ui";

const statusVariant: Record<Project["status"], ComponentVariant> = {
  active: "accent",
  archived: "secondary",
};

const statusLabel: Record<Project["status"], string> = {
  active: "активен",
  archived: "в архиве",
};

export default async function AdminUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [user, projects] = await Promise.all([
    getUser(id),
    getUserProjects(id),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/admin"
          className="text-hint underline-hovered-text self-start text-common"
        >
          ← Администрирование
        </Link>
        <div className="flex items-center gap-3">
          <MediumHead tag="h1" textSize="medium-head">
            {user.firstName} {user.lastName}
          </MediumHead>
          <Badge variant="secondary">{roleLabels[user.role]}</Badge>
        </div>
        <Text className="text-hint">{user.email}</Text>
      </div>

      <section className="flex flex-col gap-4">
        <SmallHead tag="h2" textSize="small-head">
          Проекты пользователя
        </SmallHead>
        {projects.length === 0 ? (
          <Text className="text-hint">У пользователя нет проектов.</Text>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col gap-2 border border-sub/15 p-5"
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
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
