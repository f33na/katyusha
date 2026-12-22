import { findWork, getAllWorks } from "@/features/portfolio";
import { renderOgImage } from "@/shared/lib/og";

/** Preview of /portfolio with the live work count. */
export const portfolioOgImage = async () => {
    const works = await getAllWorks();
    return renderOgImage({
        eyebrow: "портфолио",
        title: "Портфолио",
        subtitle: `${works.length} работ: сайты, видео-эдиты, 2D-графика`,
    });
};

/** Preview of a work: its title and type, with the cover on the right. */
export const workOgImage = async (slug: string) => {
    const work = await findWork(slug);
    if (!work) throw new Error(`No work "${slug}" for the Open Graph image`);
    return renderOgImage({
        eyebrow: `${work.kind}, ${work.year}`,
        title: work.title,
        cover: work.cover,
    });
};
