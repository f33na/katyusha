import Link from "next/link";
import {
  getProject,
  getMyAccess,
  listMembers,
} from "@/entities/project";
import { listCollections, CollectionCard } from "@/entities/collection";
import { CreateCollectionForm, DeleteCollectionButton } from "@/features/collections";
import { AddMemberForm, MemberRow } from "@/features/members";
import { canEdit, canManageMembers } from "@/shared/lib/permissions";
import { Badge, MediumHead, SmallHead, Text } from "@/shared/ui";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, collections, access, members] = await Promise.all([
    getProject(id),
    listCollections(id),
    getMyAccess(id),
    listMembers(id),
  ]);

  const editable = canEdit(access.role);
  const owner = canManageMembers(access.role);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-hint underline-hovered-text self-start text-common"
        >
          ← Проекты
        </Link>
        <div className="flex items-center gap-3">
          <MediumHead tag="h1" textSize="medium-head">
            {project.name}
          </MediumHead>
          {!editable && <Badge variant="secondary">только чтение</Badge>}
        </div>
        <Text className="text-hint">/{project.slug}</Text>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <SmallHead tag="h2" textSize="small-head">
            Коллекции
          </SmallHead>
          {collections.length === 0 ? (
            <Text className="text-hint">
              {editable
                ? "Пока нет коллекций. Создайте первую справа."
                : "Пока нет коллекций."}
            </Text>
          ) : (
            <div className="grid gap-3">
              {collections.map((collection) => (
                <div key={collection.id} className="flex items-start gap-3">
                  <div className="flex-1">
                    <CollectionCard projectId={id} collection={collection} />
                  </div>
                  {editable && (
                    <DeleteCollectionButton id={collection.id} projectId={id} />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {editable && (
          <aside>
            <CreateCollectionForm projectId={id} />
          </aside>
        )}
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <SmallHead tag="h2" textSize="small-head">
            Участники
          </SmallHead>
          <div className="flex flex-col gap-3">
            {members.map((member) => (
              <MemberRow
                key={member.id}
                projectId={id}
                member={member}
                canManage={owner}
              />
            ))}
          </div>
        </section>

        {owner && (
          <aside>
            <AddMemberForm projectId={id} />
          </aside>
        )}
      </div>
    </div>
  );
}
