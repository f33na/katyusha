"use client";

import { useActionState, useState } from "react";
import type { Entry, EntryStatus, FieldDef } from "@katyusha/model";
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
import {
  createEntryAction,
  updateEntryAction,
  type EntryState,
} from "../model/entry-actions";

const initial: EntryState = {};

const statusOptions = [
  { value: "draft", label: "черновик" },
  { value: "published", label: "опубликовать" },
];

const isObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

/** Пустое значение поля для нового элемента списка / инициализации. */
function emptyValue(field: FieldDef): unknown {
  if (field.type === "group") {
    return Object.fromEntries(
      (field.fields ?? []).map((f) => [f.key, f.multiple ? [] : emptyValue(f)]),
    );
  }
  if (field.type === "boolean") return false;
  return "";
}

/** Приводит сырое значение к типу для JSON data (рекурсивно). */
function buildValue(field: FieldDef, value: unknown): unknown {
  if (field.multiple) {
    const arr = Array.isArray(value) ? value : [];
    const built = arr.map((v) => buildSingle(field, v));
    // у скаляров отбрасываем пустые элементы; группы оставляем как есть
    return field.type === "group"
      ? built
      : built.filter((v) => v !== undefined && v !== "");
  }
  return buildSingle(field, value);
}

function buildSingle(field: FieldDef, value: unknown): unknown {
  if (field.type === "group") {
    const obj = isObject(value) ? value : {};
    return Object.fromEntries(
      (field.fields ?? []).map((f) => [f.key, buildValue(f, obj[f.key])]),
    );
  }
  if (field.type === "number")
    return value === "" || value === undefined ? undefined : Number(value);
  if (field.type === "boolean") return Boolean(value);
  return value;
}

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

/** Скалярный инпут по типу поля (без group/multiple). */
function ScalarInput({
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

/** Под-форма группы: рендерит под-поля по field.fields. */
function GroupInput({
  fields,
  value,
  onChange,
}: {
  fields: FieldDef[];
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  const obj = isObject(value) ? value : {};
  return (
    <div className="flex flex-col gap-3 border-l-2 border-sub/20 pl-3">
      {fields.map((f) => (
        <Field key={f.key}>
          <FieldLabel>
            {f.label}
            {f.required && <span className="text-red-500"> *</span>}
          </FieldLabel>
          <FieldControl
            field={f}
            value={obj[f.key]}
            onChange={(v) => onChange({ ...obj, [f.key]: v })}
          />
        </Field>
      ))}
    </div>
  );
}

/** Одно значение поля (скаляр или группа), без учёта multiple. */
function SingleControl({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  if (field.type === "group") {
    return (
      <GroupInput
        fields={field.fields ?? []}
        value={value}
        onChange={onChange}
      />
    );
  }
  return <ScalarInput field={field} value={value} onChange={onChange} />;
}

/** Контрол поля с учётом multiple: одиночное значение или список с +/✕. */
function FieldControl({
  field,
  value,
  onChange,
}: {
  field: FieldDef;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  if (!field.multiple) {
    return <SingleControl field={field} value={value} onChange={onChange} />;
  }

  const arr = Array.isArray(value) ? value : [];
  const setItem = (i: number, v: unknown) =>
    onChange(arr.map((it, idx) => (idx === i ? v : it)));
  const removeItem = (i: number) =>
    onChange(arr.filter((_, idx) => idx !== i));

  return (
    <div className="flex flex-col gap-2">
      {arr.map((item, i) => (
        <div key={i} className="flex items-start gap-2">
          <div className="flex-1">
            <SingleControl
              field={field}
              value={item}
              onChange={(v) => setItem(i, v)}
            />
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => removeItem(i)}
            aria-label="Удалить элемент"
          >
            ✕
          </Button>
        </div>
      ))}
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="self-start"
        onClick={() => onChange([...arr, emptyValue(field)])}
      >
        + элемент
      </Button>
    </div>
  );
}

type FormProps = {
  projectId: string;
  collectionId: string;
  fields: FieldDef[];
  /** Запись для редактирования; если не задана — режим создания. */
  entry?: Entry;
};

export function EntryForm(props: FormProps) {
  const isEdit = Boolean(props.entry);
  const [state, action, pending] = useActionState(
    isEdit ? updateEntryAction : createEntryAction,
    initial,
  );
  // nonce меняется после успешного создания → ремоунт с чистыми полями (без эффекта).
  return (
    <EntryFields
      key={isEdit ? "edit" : (state.nonce ?? 0)}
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
  entry,
  state,
  action,
  pending,
}: FormProps & {
  state: EntryState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  const isEdit = Boolean(entry);
  const [values, setValues] = useState<Record<string, unknown>>(
    () => entry?.data ?? {},
  );
  const [status, setStatus] = useState<EntryStatus>(entry?.status ?? "draft");
  const [slug, setSlug] = useState(entry?.slug ?? "");

  const data = Object.fromEntries(
    fields.map((f) => [f.key, buildValue(f, values[f.key])]),
  );

  return (
    <form action={action} className="flex flex-col gap-4 border border-sub/15 p-5">
      <SmallHead tag="h2" textSize="small-head">
        {isEdit ? "Редактировать запись" : "Новая запись"}
      </SmallHead>

      {entry && <input type="hidden" name="entryId" value={entry.id} />}
      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="collectionId" value={collectionId} />
      <input type="hidden" name="data" value={JSON.stringify(data)} />
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="slug" value={slug} />

      {fields.map((field) => (
        <Field key={field.key}>
          <FieldLabel>
            {field.label}
            {field.required && <span className="text-red-500"> *</span>}
          </FieldLabel>
          <FieldControl
            field={field}
            value={values[field.key]}
            onChange={(v) => setValues((s) => ({ ...s, [field.key]: v }))}
          />
        </Field>
      ))}

      <div className="flex gap-2">
        <Input
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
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
        {pending
          ? "Сохраняем…"
          : isEdit
            ? "Сохранить изменения"
            : "Создать запись"}
      </Button>
    </form>
  );
}
