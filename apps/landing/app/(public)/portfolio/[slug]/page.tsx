import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllWorkSlugs, findWork } from "@/features/portfolio";
import { WorkPage, buildWorkMetadata, getShowcase } from "@/views/portfolio";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    const slugs = await getAllWorkSlugs();
    return slugs.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;

    const showcase = getShowcase(slug);
    if (showcase) return showcase.metadata;

    const work = await findWork(slug);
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

    const work = await findWork(slug);
    if (!work) notFound();

    return <WorkPage work={work} />;
}
