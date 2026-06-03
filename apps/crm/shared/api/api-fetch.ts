import { API_BASE_URL } from "./config";

export class ApiFetchError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiFetchError";
  }
}

export type ApiFetchOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  token?: string;
  cache?: RequestCache;
};

/** Тонкая обёртка над fetch к backend: JSON + Bearer-токен + нормализация ошибок Nest. */
export async function apiFetch<T>(
  path: string,
  opts: ApiFetchOptions = {},
): Promise<T> {
  const { method = "GET", body, token, cache = "no-store" } = opts;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    method,
    cache,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (res.status === 204) return undefined as T;

  const data: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const raw =
      (data as { message?: string | string[]; error?: string } | null) ?? {};
    const message = raw.message ?? raw.error ?? `Ошибка запроса (${res.status})`;
    throw new ApiFetchError(
      Array.isArray(message) ? message.join(", ") : message,
      res.status,
    );
  }

  return data as T;
}
