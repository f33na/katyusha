"use client";

import { useState } from "react";
import type { Entry, FieldDef } from "@katyusha/model";
// Leaf-импорт минуя барель @/entities/entry: барель реэкспортит server-only
// entries-api (getToken → next/headers), что ломает клиентский бандл.
import { EntryCard } from "@/entities/entry/ui/entry-card";
import { Button } from "@/shared/ui";
import { DeleteEntryButton } from "./delete-entry-button";
import { EntryForm } from "./entry-form";

type Props = {
  entry: Entry;
  fields: FieldDef[];
  projectId: string;
  collectionId: string;
  editable: boolean;
};

/** Строка записи: карточка + (для editable) правка/удаление. */
export function EntryRow({
  entry,
  fields,
  projectId,
  collectionId,
  editable,
}: Props) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <div className="flex flex-col gap-2">
        <EntryForm
          projectId={projectId}
          collectionId={collectionId}
          fields={fields}
          entry={entry}
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={() => setEditing(false)}
        >
          Свернуть
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-3">
      <div className="flex-1">
        <EntryCard entry={entry} />
      </div>
      {editable && (
        <>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setEditing(true)}
          >
            Изменить
          </Button>
          <DeleteEntryButton
            id={entry.id}
            collectionId={collectionId}
            projectId={projectId}
          />
        </>
      )}
    </div>
  );
}
