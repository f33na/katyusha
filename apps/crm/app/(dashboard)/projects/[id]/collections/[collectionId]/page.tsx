import Link from "next/link";
import { getMyAccess } from "@/entities/project";
import { getCollection } from "@/entities/collection";
import { listEntries, EntryCard } from "@/entities/entry";
import { EntryForm, DeleteEntryButton } from "@/features/entries";
import { canEdit } from "@/shared/lib/permissions";
import { Badge, MediumHead, SmallHead, Text } from "@/shared/ui";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ id: string; collectionId: string }>;
}) {
  const { id, collectionId } = await params;
  const [collection, entries, access] = await Promise.all([
    getCollection(collectionId),
    listEntries(collectionId),
    getMyAccess(id),
  ]);

  const editable = canEdit(access.role);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link
          href={`/projects/${id}`}
          className="text-hint underline-hovered-text self-start text-common"
        >
          ← {collection.name}
        </Link>
        <div className="flex items-center gap-3">
          <MediumHead tag="h1" textSize="medium-head">
            Записи · {collection.name}
          </MediumHead>
          {!editable && <Badge variant="secondary">только чтение</Badge>}
        </div>
        <Text className="text-hint">
          {collection.fields.map((f) => f.key).join(", ")}
        </Text>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_360px]">
        <section className="flex flex-col gap-4">
          <SmallHead tag="h2" textSize="small-head">
            Записи
          </SmallHead>
          {entries.length === 0 ? (
            <Text className="text-hint">Пока нет записей.</Text>
          ) : (
            <div className="grid gap-3">
              {entries.map((entry) => (
                <div key={entry.id} className="flex items-start gap-3">
                  <div className="flex-1">
                    <EntryCard entry={entry} />
                  </div>
                  {editable && (
                    <DeleteEntryButton
                      id={entry.id}
                      collectionId={collectionId}
                      projectId={id}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {editable && (
          <aside>
            <EntryForm
              projectId={id}
              collectionId={collectionId}
              fields={collection.fields}
            />
          </aside>
        )}
      </div>
    </div>
  );
}
