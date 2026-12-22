import type { Work } from "../model/types";

const quoted = (title: string): string => {
    const clean = title.trim().replace(/\.+$/, "");
    return clean.includes("«") ? clean : `«${clean}»`;
};

const capitalize = (text: string): string =>
    text.charAt(0).toUpperCase() + text.slice(1);

/**
 * Russian alt text that says what the picture shows, not only the title:
 * a frame of an edit, a cover or poster, a site screenshot.
 * `index` numbers the gallery images that follow the cover (2, 3, …).
 */
export const workImageAlt = (work: Work, index?: number): string => {
    const name = quoted(work.title);
    const base =
        work.category === "video"
            ? `Кадр из видео-эдита ${name} (${work.year})`
            : work.category === "graphic"
              ? `${capitalize(work.kind)} ${name} (${work.year})`
              : `Скриншот проекта ${name} (${work.year})`;
    return index === undefined ? base : `${base}, изображение ${index}`;
};
