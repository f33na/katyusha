/**
 * Seed: заливает статический контент лендинга в CRM через публичное API.
 * Идемпотентен — upsert проекта, коллекций (по key) и записей (по slug).
 *
 * Запуск (backend должен быть поднят):
 *   npm run seed:landing -w @katyusha/backend
 * Переменные: API_URL (по умолч. http://localhost:3000/api),
 *   SEED_EMAIL / SEED_PASSWORD (владелец проекта).
 */
import type { Collection, Entry, Project } from "@katyusha/model";
import {
  projectSeed,
  seedCollections,
  type CollectionSpec,
  type EntrySeed,
} from "./seed-data";

const API_URL = process.env.API_URL ?? "http://localhost:3000/api";
const EMAIL = process.env.SEED_EMAIL ?? "admin@katyusha.team";
const PASSWORD = process.env.SEED_PASSWORD ?? "katyusha";

let token = "";

async function api<T>(
  path: string,
  init: { method?: string; body?: unknown } = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${init.method ?? "GET"} ${path} → ${res.status}: ${text}`);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

async function login(): Promise<void> {
  const res = await api<{ tokens: { accessToken: string } }>("/auth/login", {
    method: "POST",
    body: { email: EMAIL, password: PASSWORD },
  });
  token = res.tokens.accessToken;
}

async function ensureProject(): Promise<string> {
  const projects = await api<Project[]>("/projects");
  const existing = projects.find((p) => p.slug === projectSeed.slug);
  if (existing) return existing.id;
  const created = await api<Project>("/projects", {
    method: "POST",
    body: projectSeed,
  });
  return created.id;
}

async function ensureCollection(
  projectId: string,
  spec: CollectionSpec,
): Promise<string> {
  const list = await api<Collection[]>(`/projects/${projectId}/collections`);
  const existing = list.find((c) => c.key === spec.key);
  if (existing) {
    // держим схему в актуальном состоянии
    await api<Collection>(`/collections/${existing.id}`, {
      method: "PATCH",
      body: { name: spec.name, fields: spec.fields },
    });
    return existing.id;
  }
  const created = await api<Collection>(
    `/projects/${projectId}/collections`,
    { method: "POST", body: spec },
  );
  return created.id;
}

async function upsertEntry(
  collectionId: string,
  existing: Entry[],
  seed: EntrySeed,
): Promise<"created" | "updated"> {
  const match = existing.find((e) => e.slug === seed.slug);
  const body = { slug: seed.slug, status: "published", data: seed.data };
  if (match) {
    await api<Entry>(`/entries/${match.id}`, { method: "PATCH", body });
    return "updated";
  }
  await api<Entry>(`/collections/${collectionId}/entries`, {
    method: "POST",
    body,
  });
  return "created";
}

async function main(): Promise<void> {
  console.log(`→ seed → ${API_URL} as ${EMAIL}`);
  await login();
  const projectId = await ensureProject();
  console.log(`✓ проект ${projectSeed.slug} (${projectId})`);

  for (const { entries, ...spec } of seedCollections) {
    const collectionId = await ensureCollection(projectId, spec);
    const existing = await api<Entry[]>(
      `/collections/${collectionId}/entries`,
    );
    let created = 0;
    let updated = 0;
    for (const seed of entries) {
      const r = await upsertEntry(collectionId, existing, seed);
      if (r === "created") created++;
      else updated++;
    }
    console.log(
      `✓ ${spec.key}: ${entries.length} записей (создано ${created}, обновлено ${updated})`,
    );
  }
  console.log("✓ готово");
}

main().catch((e) => {
  console.error("✗ seed упал:", e instanceof Error ? e.message : e);
  process.exit(1);
});
