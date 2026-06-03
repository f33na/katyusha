"use client";

import { useActionState, useState } from "react";
import {
  Button,
  Checkbox,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SmallHead,
} from "@/shared/ui";
import {
  createCollectionAction,
  type CollectionState,
} from "../model/collection-actions";
import { FIELD_TYPES, type FieldDefValues } from "../model/schema";

type SubRow = {
  key: string;
  label: string;
  type: FieldDefValues["type"];
  required: boolean;
  multiple: boolean;
  options: string; // CSV для select
};

type Row = SubRow & {
  subFields: SubRow[]; // под-поля для type: "group"
};

const emptySub: SubRow = {
  key: "",
  label: "",
  type: "text",
  required: false,
  multiple: false,
  options: "",
};

const emptyRow: Row = { ...emptySub, subFields: [] };

// group исключаем из под-полей — вложенность только на один уровень.
const subTypeOptions = FIELD_TYPES.filter((t) => t !== "group").map((t) => ({
  value: t,
  label: t,
}));
const typeOptions = FIELD_TYPES.map((t) => ({ value: t, label: t }));

const initial: CollectionState = {};

function subToField(r: SubRow): FieldDefValues {
  return {
    key: r.key.trim(),
    label: r.label.trim() || r.key.trim(),
    type: r.type,
    required: r.required || undefined,
    multiple: r.multiple || undefined,
    options:
      r.type === "select"
        ? r.options.split(",").map((o) => o.trim()).filter(Boolean)
        : undefined,
  };
}

/** Преобразует строки UI в FieldDef[] для сериализации в hidden input. */
function toFields(rows: Row[]): FieldDefValues[] {
  return rows
    .filter((r) => r.key.trim())
    .map((r) => ({
      ...subToField(r),
      fields:
        r.type === "group"
          ? r.subFields.filter((s) => s.key.trim()).map(subToField)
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

/** Строка одного под-поля группы. */
function SubFieldRow({
  row,
  onChange,
  onRemove,
}: {
  row: SubRow;
  onChange: (p: Partial<SubRow>) => void;
  onRemove: () => void;
}) {
  return (
    <div className="flex flex-col gap-2 border border-sub/10 p-2">
      <div className="flex gap-2">
        <Input
          value={row.key}
          onChange={(e) => onChange({ key: e.target.value })}
          placeholder="key"
          className="px-3 py-2"
        />
        <Input
          value={row.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="подпись"
          className="px-3 py-2"
        />
      </div>
      <div className="flex items-center gap-3">
        <Select
          options={subTypeOptions}
          value={row.type}
          onChange={(v) => onChange({ type: v as SubRow["type"] })}
          className="flex-1"
        />
        <Checkbox
          checked={row.required}
          onChange={(e) => onChange({ required: e.target.checked })}
          label="обяз."
        />
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onRemove}
          aria-label="Удалить под-поле"
        >
          ✕
        </Button>
      </div>
      {row.type === "select" && (
        <Input
          value={row.options}
          onChange={(e) => onChange({ options: e.target.value })}
          placeholder="вариант1, вариант2"
          className="px-3 py-2"
        />
      )}
    </div>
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

  const patchSub = (i: number, j: number, p: Partial<SubRow>) =>
    setRows((rs) =>
      rs.map((r, idx) =>
        idx === i
          ? {
              ...r,
              subFields: r.subFields.map((s, sidx) =>
                sidx === j ? { ...s, ...p } : s,
              ),
            }
          : r,
      ),
    );

  return (
    <form action={action} className="flex flex-col gap-4 border border-sub/15 p-5">
      <SmallHead tag="h2" textSize="small-head">
        Новая коллекция
      </SmallHead>

      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="fields" value={JSON.stringify(toFields(rows))} />

      <Input name="name" placeholder="Название (Работы)" required />
      <Input name="key" placeholder="key (works)" required />

      <div className="flex flex-col gap-3">
        <FieldLabel>Поля</FieldLabel>
        {rows.map((row, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 border border-sub/10 p-3"
          >
            <div className="flex gap-2">
              <Input
                value={row.key}
                onChange={(e) => patch(i, { key: e.target.value })}
                placeholder="key"
                className="px-3 py-2"
              />
              <Input
                value={row.label}
                onChange={(e) => patch(i, { label: e.target.value })}
                placeholder="подпись"
                className="px-3 py-2"
              />
            </div>
            <div className="flex items-center gap-3">
              <Select
                options={typeOptions}
                value={row.type}
                onChange={(v) => patch(i, { type: v as Row["type"] })}
                className="flex-1"
              />
              <Checkbox
                checked={row.required}
                onChange={(e) => patch(i, { required: e.target.checked })}
                label="обяз."
              />
              <Checkbox
                checked={row.multiple}
                onChange={(e) => patch(i, { multiple: e.target.checked })}
                label="список"
              />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  setRows((rs) => rs.filter((_, idx) => idx !== i))
                }
                aria-label="Удалить поле"
              >
                ✕
              </Button>
            </div>
            {row.type === "select" && (
              <Input
                value={row.options}
                onChange={(e) => patch(i, { options: e.target.value })}
                placeholder="вариант1, вариант2"
                className="px-3 py-2"
              />
            )}
            {row.type === "group" && (
              <div className="flex flex-col gap-2 border-l-2 border-sub/20 pl-3">
                <FieldLabel>Под-поля группы</FieldLabel>
                {row.subFields.map((sub, j) => (
                  <SubFieldRow
                    key={j}
                    row={sub}
                    onChange={(p) => patchSub(i, j, p)}
                    onRemove={() =>
                      patch(i, {
                        subFields: row.subFields.filter((_, sidx) => sidx !== j),
                      })
                    }
                  />
                ))}
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="self-start"
                  onClick={() =>
                    patch(i, { subFields: [...row.subFields, { ...emptySub }] })
                  }
                >
                  + под-поле
                </Button>
              </div>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={() => setRows((rs) => [...rs, { ...emptyRow }])}
        >
          + поле
        </Button>
      </div>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Создаём…" : "Создать коллекцию"}
      </Button>
    </form>
  );
}
