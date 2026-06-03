import { Button } from "@/shared/ui";
import { deleteEntryAction } from "../model/entry-actions";

export function DeleteEntryButton({
  id,
  collectionId,
  projectId,
}: {
  id: string;
  collectionId: string;
  projectId: string;
}) {
  return (
    <form action={deleteEntryAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="collectionId" value={collectionId} />
      <input type="hidden" name="projectId" value={projectId} />
      <Button type="submit" variant="secondary" size="sm">
        Удалить
      </Button>
    </form>
  );
}
