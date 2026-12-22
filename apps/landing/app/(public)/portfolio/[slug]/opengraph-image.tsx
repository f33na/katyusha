import { getAllWorkSlugs } from "@/features/portfolio";
import { workOgImage } from "@/views/portfolio";
import { OG_CONTENT_TYPE, OG_SIZE } from "@/shared/lib/og";

export const alt = "Работа из портфолио студии Katyusha";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export async function generateStaticParams() {
    const slugs = await getAllWorkSlugs();
    return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function OgImage({ params }: Props) {
    const { slug } = await params;
    return workOgImage(slug);
}
