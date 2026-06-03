import Link from "next/link";
import type { Collection } from "@katyusha/model";

export function CollectionCard({
  projectId,
  collection,
}: {
  projectId: string;
  collection: Collection;
}) {
  return (
    <Link
      href={`/projects/${projectId}/collections/${collection.id}`}
      className="block rounded-lg border border-black/10 p-4 hover:border-black/30"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="font-medium">{collection.name}</h3>
        <span className="text-xs text-black/50">/{collection.key}</span>
      </div>
      <p className="mt-1 text-sm text-black/50">
        {collection.fields.length} полей
      </p>
    </Link>
  );
}
