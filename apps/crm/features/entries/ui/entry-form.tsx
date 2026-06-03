"use client";

import { useActionState, useState } from "react";
import type { FieldDef } from "@katyusha/model";
import { uploadMedia } from "@/entities/media";
import { createEntryAction, type EntryState } from "../model/entry-actions";

const initial: EntryState = {};

/** Загрузка изображения: файл → backend → URL в data. */
function ImageField({
  value,
  onChange,
}: {
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const url = typeof value === "string" ? value : "";

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const asset = await uploadMedia(file);
      onChange(asset.url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ошибка загрузки");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept="image/*"
          disabled={busy}
          onChange={(e) => handleFile(e.target.files?.[0])}
          className="text-sm"
        />
        {busy && <span className="text-xs text-black/50">Загрузка…</span>}
      </div>
      <input
        type="url"
        value={url}
        placeholder="или вставьте URL изображения"
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-black/15 px-3 py-2 text-sm"
      />
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt="превью"
          className="h-24 w-auto rounded border border-black/10 object-cover"
        />
      )}
      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}

/** Приводит сырое значение из инпута к типу поля для JSON data. */
function coerce(field: FieldDef, raw: unknown): unknown {
  if (field.type === "number") return raw === "" ? undefined : Number(raw);
  if (field.type === "boolean") return Boolean(raw);
  return raw;
}

function FieldInput({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const base = "rounded border border-black/15 px-3 py-2";

  switch (field.type) {
    case "image":
      return <ImageField value={value} onChange={onChange} />;
    case "boolean":
      return (
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
        />
      );
    case "richtext":
      return (
        <textarea
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className={base}
        />
      );
    case "number":
      return (
        <input
          type="number"
          value={value === undefined ? "" : String(value)}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      );
    case "date":
      return (
        <input
          type="date"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      );
    case "select":
      return (
        <select
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        >
          <option value="">—</option>
          {(field.options ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      );
    default:
      return (
        <input
          type="text"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={base}
        />
      );
  }
}

type FormProps = {
  projectId: string;
  collectionId: string;
  fields: FieldDef[];
};

export function EntryForm(props: FormProps) {
  const [state, action, pending] = useActionState(createEntryAction, initial);
  // nonce меняется после успешного создания → ремоунт с чистыми полями (без эффекта).
  return (
    <EntryFields
      key={state.nonce ?? 0}
      {...props}
      state={state}
      action={action}
      pending={pending}
    />
  );
}

function EntryFields({
  projectId,
  collectionId,
  fields,
  state,
  action,
  pending,
}: FormProps & {
  state: EntryState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  const [values, setValues] = useState<Record<string, unknown>>({});

  const data = Object.fromEntries(
    fields.map((f) => [f.key, coerce(f, values[f.key])]),
  );

  return (
    <form
      action={action}
      className="flex flex-col gap-3 rounded-lg border border-black/10 p-4"
    >
      <h2 className="font-medium">Новая запись</h2>

      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="collectionId" value={collectionId} />
      <input type="hidden" name="data" value={JSON.stringify(data)} />

      {fields.map((field) => (
        <label key={field.key} className="flex flex-col gap-1 text-sm">
          <span>
            {field.label}
            {field.required && <span className="text-red-600"> *</span>}
          </span>
          <FieldInput
            field={field}
            value={values[field.key]}
            onChange={(v) => setValues((s) => ({ ...s, [field.key]: v }))}
          />
        </label>
      ))}

      <div className="flex gap-2">
        <input
          name="slug"
          placeholder="slug (опционально)"
          className="flex-1 rounded border border-black/15 px-3 py-2 text-sm"
        />
        <select
          name="status"
          defaultValue="draft"
          className="rounded border border-black/15 px-3 py-2 text-sm"
        >
          <option value="draft">черновик</option>
          <option value="published">опубликовать</option>
        </select>
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-3 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Сохраняем…" : "Создать запись"}
      </button>
    </form>
  );
}
