import { directionOgImage } from "@/views/directions";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "Разработка: услуги и цены студии Katyusha";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function OgImage() {
    return directionOgImage("development");
}
