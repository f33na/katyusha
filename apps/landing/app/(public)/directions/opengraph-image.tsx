import { renderOgImage } from "@/shared/lib/og";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "Направления студии Katyusha: дизайн и разработка";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
    return renderOgImage({
        eyebrow: "направления",
        title: "Дизайн и разработка",
        subtitle: "Полный цикл от идеи до запуска",
    });
}
