import Image from "next/image";
import { PortfolioGroup } from "./portfolio-section";
import { Text } from "@/shared/ui";
import Link from "next/link";

type PortfolioWorkProps = Omit<PortfolioGroup["works"][number], "id">;

export const PortfolioWork = ({
    description,
    title,
    year,
    image,
    href,
}: PortfolioWorkProps) => {
    return (
        <article className="flex sm:flex-col gap-2 sm:gap-5">
            <div className="basis-1/2 relative aspect-170/90 sm:aspect-450/575 border-sub border">
                {image && (
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover"
                    />
                )}
            </div>
            <section className="basis-1/2 border-sub border-t sm:border-0! pt-2 sm:pt-0 flex flex-col sm:flex-row sm:justify-between items-end sm:items-stretch gap-0.5">
                <Link
                    href={href}
                    target="_blank"
                    className="sm:flex-9 sm:pl-2.5 text-end sm:text-start hover:underline"
                >
                    <Text>{title}</Text>
                </Link>
                <div className="flex flex-col-reverse sm:flex-row flex-4 justify-between sm:gap-2.5">
                    <Text className="text-hint">{year}</Text>
                    <Text className="text-hint">{description}</Text>
                </div>
            </section>
        </article>
    );
};

