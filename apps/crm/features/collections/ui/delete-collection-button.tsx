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
      <button
        type="submit"
        className="text-sm text-black/40 hover:text-red-600"
      >
        Удалить
      </button>
    </form>
  );
}
