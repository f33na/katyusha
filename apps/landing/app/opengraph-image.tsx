import { renderOgImage } from "@/shared/lib/og";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "Katyusha — студия веб-дизайна и разработки из Магнитогорска";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
    return renderOgImage({
        eyebrow: "студия",
        title: "Katyusha",
        subtitle: "Сайты, айдентика, VFX, CRM и Telegram-боты",
    });
}
