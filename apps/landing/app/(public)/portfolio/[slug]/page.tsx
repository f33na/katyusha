import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allWorkSlugs, getWorkBySlug } from "@/features/portfolio";
import { WorkPage, buildWorkMetadata, getShowcase } from "@/views/portfolio";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return allWorkSlugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;

    const showcase = getShowcase(slug);
    if (showcase) return showcase.metadata;

    const work = getWorkBySlug(slug);
    if (!work) return {};

    return buildWorkMetadata(work);
}

export default async function WorkRoute({ params }: PageProps) {
    const { slug } = await params;

    // Самописный showcase имеет приоритет над базовым шаблоном.
    const showcase = getShowcase(slug);
    if (showcase) {
        const { Component } = showcase;
        return <Component />;
    }

    const work = getWorkBySlug(slug);
    if (!work) notFound();

    return <WorkPage work={work} />;
}
