import { ImageResponse } from "next/og";
import { ogImageContent } from "@/shared/lib/og/og-image-content";

export const runtime = "edge";
export const alt = "Development | Katyusha";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
    return new ImageResponse(ogImageContent({ subtitle: "Development" }), { ...size });
}
