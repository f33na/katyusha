import type { ID } from "./common";

export type FieldType =
  | "text"
  | "richtext"
  | "number"
  | "boolean"
  | "date"
  | "image"
  | "select"
  | "reference"
  | "group";

export type FieldDef = {
  key: string;
  label: string;
  type: FieldType;
  required?: boolean;
  multiple?: boolean;
  /** Варианты для type: "select". */
  options?: string[];
  /** Ключ целевой коллекции для type: "reference". */
  refCollectionKey?: string;
  /**
   * Под-поля для type: "group". Значение — объект по этим под-полям
   * (или массив таких объектов при multiple: true). Например услуга:
   * subs (group, multiple) c под-полями title + cost.
   */
  fields?: FieldDef[];
};

export type Collection = {
  id: ID;
  projectId: ID;
  key: string;
  name: string;
  fields: FieldDef[];
  createdAt: string;
  updatedAt: string;
};

export type CreateCollectionDto = {
  key: string;
  name: string;
  fields: FieldDef[];
};

export type UpdateCollectionDto = Partial<Pick<Collection, "name" | "fields">>;

export type EntryStatus = "draft" | "published";

export type Entry = {
  id: ID;
  collectionId: ID;
  slug?: string;
  status: EntryStatus;
  data: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};

export type CreateEntryDto = {
  slug?: string;
  status?: EntryStatus;
  data: Record<string, unknown>;
};

export type UpdateEntryDto = Partial<CreateEntryDto>;
