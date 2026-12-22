import { SmallHead } from "@/shared/ui";
import { WorkCard, type Work } from "@/entities/work";

export const RelatedWorks = ({ works }: { works: Work[] }) => {
    if (works.length === 0) return null;

    return (
        <section className="flex flex-col gap-5 sm:gap-7.5">
            <SmallHead tag="h2" className="text-hint">
                ДРУГИЕ РАБОТЫ
            </SmallHead>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1 gap-y-2.5 sm:gap-y-5">
                {works.map((work) => (
                    <li key={work.slug}>
                        <WorkCard work={work} />
                    </li>
                ))}
            </ul>
        </section>
    );
};
