"use client";

import { useActionState, useState } from "react";
import type { EntryStatus, FieldDef } from "@katyusha/model";
import { uploadMedia } from "@/entities/media";
import {
  Button,
  Checkbox,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SmallHead,
  Textarea,
} from "@/shared/ui";
import { createEntryAction, type EntryState } from "../model/entry-actions";

const initial: EntryState = {};

const statusOptions = [
  { value: "draft", label: "черновик" },
  { value: "published", label: "опубликовать" },
];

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
          className="text-common text-hint file:mr-3 file:cursor-pointer file:border file:border-sub/30 file:bg-transparent file:px-3 file:py-1.5 file:text-sub"
        />
        {busy && <span className="text-common text-hint">Загрузка…</span>}
      </div>
      <Input
        type="url"
        value={url}
        placeholder="или вставьте URL изображения"
        onChange={(e) => onChange(e.target.value)}
      />
      {url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={url}
          alt="превью"
          className="h-24 w-auto border border-sub/15 object-cover"
        />
      )}
      <FieldError message={error ?? undefined} />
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
  switch (field.type) {
    case "image":
      return <ImageField value={value} onChange={onChange} />;
    case "boolean":
      return (
        <Checkbox
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          label="да"
        />
      );
    case "richtext":
      return (
        <Textarea
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
        />
      );
    case "number":
      return (
        <Input
          type="number"
          value={value === undefined ? "" : String(value)}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "date":
      return (
        <Input
          type="date"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "select":
      return (
        <Select
          options={(field.options ?? []).map((o) => ({ value: o, label: o }))}
          value={String(value ?? "")}
          onChange={(v) => onChange(v)}
          placeholder="—"
        />
      );
    default:
      return (
        <Input
          type="text"
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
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
  const [status, setStatus] = useState<EntryStatus>("draft");

  const data = Object.fromEntries(
    fields.map((f) => [f.key, coerce(f, values[f.key])]),
  );

  return (
    <form action={action} className="flex flex-col gap-4 border border-sub/15 p-5">
      <SmallHead tag="h2" textSize="small-head">
        Новая запись
      </SmallHead>

      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="collectionId" value={collectionId} />
      <input type="hidden" name="data" value={JSON.stringify(data)} />
      <input type="hidden" name="status" value={status} />

      {fields.map((field) => (
        <Field key={field.key}>
          <FieldLabel>
            {field.label}
            {field.required && <span className="text-red-500"> *</span>}
          </FieldLabel>
          <FieldInput
            field={field}
            value={values[field.key]}
            onChange={(v) => setValues((s) => ({ ...s, [field.key]: v }))}
          />
        </Field>
      ))}

      <div className="flex gap-2">
        <Input
          name="slug"
          placeholder="slug (опционально)"
          className="flex-1"
        />
        <Select
          options={statusOptions}
          value={status}
          onChange={(v) => setStatus(v as EntryStatus)}
          className="w-44"
        />
      </div>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Сохраняем…" : "Создать запись"}
      </Button>
    </form>
  );
}
