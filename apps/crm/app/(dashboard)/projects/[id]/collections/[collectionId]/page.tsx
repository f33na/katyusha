import Link from "next/link";
import { getCollection } from "@/entities/collection";
import { listEntries, EntryCard } from "@/entities/entry";
import { EntryForm, DeleteEntryButton } from "@/features/entries";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ id: string; collectionId: string }>;
}) {
  const { id, collectionId } = await params;
  const [collection, entries] = await Promise.all([
    getCollection(collectionId),
    listEntries(collectionId),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Link
          href={`/projects/${id}`}
          className="text-sm text-black/50 hover:text-black"
        >
          ← {collection.name}
        </Link>
        <h1 className="mt-1 text-lg font-semibold">
          Записи · {collection.name}
        </h1>
        <p className="text-sm text-black/50">
          {collection.fields.map((f) => f.key).join(", ")}
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-3">
          <h2 className="font-medium">Записи</h2>
          {entries.length === 0 ? (
            <p className="text-sm text-black/50">Пока нет записей.</p>
          ) : (
            <div className="grid gap-3">
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3">
                  <div className="flex-1">
                    <EntryCard entry={entry} />
                  </div>
                  <DeleteEntryButton
                    id={entry.id}
                    collectionId={collectionId}
                    projectId={id}
                  />
                </div>
              ))}
            </div>
          )}
        </section>

        <aside>
          <EntryForm
            projectId={id}
            collectionId={collectionId}
            fields={collection.fields}
          />
        </aside>
      </div>
    </div>
  );
}
