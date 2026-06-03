import Link from "next/link";
import { getProject } from "@/entities/project";
import { listCollections, CollectionCard } from "@/entities/collection";
import { CreateCollectionForm, DeleteCollectionButton } from "@/features/collections";
import { MediumHead, SmallHead, Text } from "@/shared/ui";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, collections] = await Promise.all([
    getProject(id),
    listCollections(id),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href="/"
          className="text-hint underline-hovered-text self-start text-common"
        >
          ← Проекты
        </Link>
        <MediumHead tag="h1" textSize="medium-head">
          {project.name}
        </MediumHead>
        <Text className="text-hint">/{project.slug}</Text>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <SmallHead tag="h2" textSize="small-head">
            Коллекции
          </SmallHead>
          {collections.length === 0 ? (
            <Text className="text-hint">
              Пока нет коллекций. Создайте первую справа.
            </Text>
          ) : (
            <div className="grid gap-3">
              {collections.map((collection) => (
                <div key={collection.id} className="flex items-start gap-3">
                  <div className="flex-1">
                    <CollectionCard projectId={id} collection={collection} />
                  </div>
                  <DeleteCollectionButton id={collection.id} projectId={id} />
                </div>
              ))}
            </div>
          )}
        </section>

        <aside>
          <CreateCollectionForm projectId={id} />
        </aside>
      </div>
    </div>
  );
}
