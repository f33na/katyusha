export const DOMAIN =
  process.env.NODE_ENV === "production" ? "katyusha.team" : "localhost";

export const URL =
  process.env.NODE_ENV === "production"
    ? `https://${DOMAIN}`
    : `http://${DOMAIN}:3000`;

/**
 * Контент-источник (CRM public API). Если не задан — лендинг работает
 * на статических данных из features/* (фолбэк), как и прежде.
 */
export const CONTENT_API_URL = process.env.CONTENT_API_URL ?? "";
export const CONTENT_PROJECT = process.env.CONTENT_PROJECT ?? "katyusha-landing";
