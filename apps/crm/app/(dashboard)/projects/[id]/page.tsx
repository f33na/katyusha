import Link from "next/link";
import { getProject } from "@/entities/project";
import { listCollections, CollectionCard } from "@/entities/collection";
import { CreateCollectionForm, DeleteCollectionButton } from "@/features/collections";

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
      <div>
        <Link href="/" className="text-sm text-black/50 hover:text-black">
          ← Проекты
        </Link>
        <h1 className="mt-1 text-lg font-semibold">{project.name}</h1>
        <p className="text-sm text-black/50">/{project.slug}</p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-3">
          <h2 className="font-medium">Коллекции</h2>
          {collections.length === 0 ? (
            <p className="text-sm text-black/50">
              Пока нет коллекций. Создайте первую справа.
            </p>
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
