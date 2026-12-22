import type { Metadata } from "next";
import { buildPageMetadata } from "@/shared/lib/seo";

export const designMetadata: Metadata = buildPageMetadata({
    path: "/directions/design",
    title: "Веб-дизайн, 2D-графика, брендинг и VFX под ключ",
    description:
        "Дизайн от студии Katyusha: UX/UI и веб-дизайн, графика для соцсетей, обложки, айдентика, леттеринг, VFX и цветокоррекция. Цены от 50 $, работаем онлайн.",
    socialTitle: "Дизайн",
    socialDescription:
        "Веб-дизайн, 2D-графика, айдентика, леттеринг и VFX от студии Katyusha.",
    keywords: ["веб-дизайн", "UX/UI дизайн", "айдентика", "брендинг", "леттеринг", "VFX", "дизайн обложек"],
});
