import { renderOgImage } from "@/shared/lib/og";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "Заказать проект в студии Katyusha";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
    return renderOgImage({
        eyebrow: "заказ",
        title: "Заказать проект",
        subtitle: "Дизайн, сайты, CRM и Telegram-боты под ключ",
    });
}
