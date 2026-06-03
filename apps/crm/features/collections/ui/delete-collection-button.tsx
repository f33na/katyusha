import { Button } from "@/shared/ui";
import { deleteCollectionAction } from "../model/collection-actions";

export function DeleteCollectionButton({
  id,
  projectId,
}: {
  id: string;
  projectId: string;
}) {
  return (
    <form action={deleteCollectionAction}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="projectId" value={projectId} />
      <Button type="submit" variant="secondary" size="sm">
        Удалить
      </Button>
    </form>
  );
}
