import Link from "next/link";
import type { Collection } from "@katyusha/model";
import { Badge, SmallHead, Text } from "@/shared/ui";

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
      className="flex flex-col gap-2 border border-sub/15 p-5 transition-colors duration-200 hover:border-sub"
    >
      <div className="flex items-start justify-between gap-3">
        <SmallHead tag="h3" textSize="small-head">
          {collection.name}
        </SmallHead>
        <Badge variant="secondary">/{collection.key}</Badge>
      </div>
      <Text className="text-hint" textSize="common">
        {collection.fields.length} полей
      </Text>
    </Link>
  );
}
