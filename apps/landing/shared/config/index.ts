export const DOMAIN =
    process.env.NODE_ENV === "production" ? "katyusha.com" : "localhost";

export const URL =
    process.env.NODE_ENV === "production"
        ? `https://${DOMAIN}`
        : `http://${DOMAIN}:3000`;

