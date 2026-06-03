"use client";

import { useActionState, useState } from "react";
import {
  createCollectionAction,
  type CollectionState,
} from "../model/collection-actions";
import { FIELD_TYPES, type FieldDefValues } from "../model/schema";

type Row = {
  key: string;
  label: string;
  type: FieldDefValues["type"];
  required: boolean;
  options: string; // CSV для select
};

const emptyRow: Row = {
  key: "",
  label: "",
  type: "text",
  required: false,
  options: "",
};

const initial: CollectionState = {};

/** Преобразует строки UI в FieldDef[] для сериализации в hidden input. */
function toFields(rows: Row[]): FieldDefValues[] {
  return rows
    .filter((r) => r.key.trim())
    .map((r) => ({
      key: r.key.trim(),
      label: r.label.trim() || r.key.trim(),
      type: r.type,
      required: r.required || undefined,
      options:
        r.type === "select"
          ? r.options
              .split(",")
              .map((o) => o.trim())
              .filter(Boolean)
          : undefined,
    }));
}

export function CreateCollectionForm({ projectId }: { projectId: string }) {
  const [state, action, pending] = useActionState(
    createCollectionAction,
    initial,
  );
  // nonce меняется после успешного создания → ремоунт с чистой формой (без эффекта).
  return (
    <CollectionFields
      key={state.nonce ?? 0}
      projectId={projectId}
      state={state}
      action={action}
      pending={pending}
    />
  );
}

function CollectionFields({
  projectId,
  state,
  action,
  pending,
}: {
  projectId: string;
  state: CollectionState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  const [rows, setRows] = useState<Row[]>([{ ...emptyRow }]);

  const patch = (i: number, p: Partial<Row>) =>
    setRows((rs) => rs.map((r, idx) => (idx === i ? { ...r, ...p } : r)));

  return (
    <form
      action={action}
      className="flex flex-col gap-3 rounded-lg border border-black/10 p-4"
    >
      <h2 className="font-medium">Новая коллекция</h2>

      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="fields" value={JSON.stringify(toFields(rows))} />

      <input
        name="name"
        placeholder="Название (Работы)"
        required
        className="rounded border border-black/15 px-3 py-2"
      />
      <input
        name="key"
        placeholder="key (works)"
        required
        className="rounded border border-black/15 px-3 py-2"
      />

      <div className="flex flex-col gap-2">
        <span className="text-sm text-black/60">Поля</span>
        {rows.map((row, i) => (
          <div key={i} className="flex flex-wrap items-center gap-2">
            <input
              value={row.key}
              onChange={(e) => patch(i, { key: e.target.value })}
              placeholder="key"
              className="w-28 rounded border border-black/15 px-2 py-1 text-sm"
            />
            <input
              value={row.label}
              onChange={(e) => patch(i, { label: e.target.value })}
              placeholder="подпись"
              className="w-32 rounded border border-black/15 px-2 py-1 text-sm"
            />
            <select
              value={row.type}
              onChange={(e) =>
                patch(i, { type: e.target.value as Row["type"] })
              }
              className="rounded border border-black/15 px-2 py-1 text-sm"
            >
              {FIELD_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            {row.type === "select" && (
              <input
                value={row.options}
                onChange={(e) => patch(i, { options: e.target.value })}
                placeholder="вариант1, вариант2"
                className="w-40 rounded border border-black/15 px-2 py-1 text-sm"
              />
            )}
            <label className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                checked={row.required}
                onChange={(e) => patch(i, { required: e.target.checked })}
              />
              об.
            </label>
            <button
              type="button"
              onClick={() => setRows((rs) => rs.filter((_, idx) => idx !== i))}
              className="text-sm text-black/40 hover:text-red-600"
            >
              ✕
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setRows((rs) => [...rs, { ...emptyRow }])}
          className="self-start text-sm text-black/60 hover:text-black"
        >
          + поле
        </button>
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-3 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Создаём…" : "Создать коллекцию"}
      </button>
    </form>
  );
}
