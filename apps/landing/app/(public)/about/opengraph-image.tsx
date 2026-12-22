import { renderOgImage } from "@/shared/lib/og";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "О студии Katyusha";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
    return renderOgImage({
        eyebrow: "о студии",
        title: "Будущее начинается с формы",
        subtitle: "Смысл, система, время, контекст",
    });
}
