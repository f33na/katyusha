import { Page } from "@/widgets/page";
import {
    MotionLargeHead,
    MotionSection,
    MotionText,
    Section,
    sectionInViewAnimation,
    textInViewAnimation,
    textInViewAnimationWithDelay,
} from "@/shared/ui";
import Link from "next/link";
import * as m from "motion/react-client";
import { DirectionCard } from "@/entities/direction";
import { getDirectionMap } from "@/features/services";
import { getAboutContent } from "../api/content";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID, breadcrumbList } from "@/shared/lib/seo";
import { absoluteUrl } from "@/shared/config";

const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "AboutPage",
            url: absoluteUrl("/about"),
            name: "О студии Katyusha",
            isPartOf: { "@id": WEBSITE_ID },
            about: { "@id": ORGANIZATION_ID },
        },
        breadcrumbList([{ name: "О студии", path: "/about" }]),
    ],
};

const once = { once: true };

export const AboutPage = async () => {
    const [directionMap, content] = await Promise.all([
        getDirectionMap(),
        getAboutContent(),
    ]);
    const bundles = Object.values(directionMap);
    const { heroWords, intro1, intro2, aboutP1, aboutP2, principles, uikitBlurb } =
        content;

    return (
        <Page className="gap-15 sm:gap-40 pb-7.5 sm:pb-20">
            <JsonLd data={aboutSchema} />
            <Section
                asScreen
                containerClassName="justify-center gap-5 sm:gap-12.5"
            >
                <h1 className="font-bold leading-tight text-sub -tracking-[5%] text-mb-extra-large-head sm:text-extra-large-head">
                    {heroWords.map(
                        (word, i, arr) => (
                            <m.span
                                key={word}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.7,
                                    delay: i * 0.14,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                viewport={once}
                                style={{ display: "inline-block" }}
                            >
                                {word}
                                {i < arr.length - 1 && " "}
                            </m.span>
                        ),
                    )}
                </h1>
                <article className="flex gap-4.5 flex-col md:flex-row">
                    <div className="flex-1 md:basis-113.75 hidden md:block" />
                    <MotionText
                        {...textInViewAnimationWithDelay(0)}
                        viewport={once}
                        className="flex-1 md:basis-113.75"
                    >
                        {intro1}
                    </MotionText>
                    <MotionText
                        {...textInViewAnimationWithDelay(1)}
                        viewport={once}
                        className="flex-1 md:basis-113.75 text-end md:text-start"
                    >
                        {intro2}
                    </MotionText>
                </article>
            </Section>

            <MotionSection
                containerClassName="gap-7 sm:gap-15"
                {...sectionInViewAnimation}
                viewport={once}
            >
                <MotionLargeHead {...textInViewAnimation} viewport={once} tag="h2">
                    О СТУДИИ
                </MotionLargeHead>
                <div className="flex flex-col md:flex-row gap-7 sm:gap-10">
                    <MotionText
                        {...textInViewAnimationWithDelay(0)}
                        viewport={once}
                        className="flex-1"
                    >
                        {aboutP1}
                    </MotionText>
                    <MotionText
                        {...textInViewAnimationWithDelay(1)}
                        viewport={once}
                        className="flex-1"
                    >
                        {aboutP2}
                    </MotionText>
                </div>
            </MotionSection>

            <MotionSection
                containerClassName="gap-7 sm:gap-15"
                {...sectionInViewAnimation}
                viewport={once}
            >
                <MotionLargeHead {...textInViewAnimation} viewport={once} tag="h2">
                    ПРИНЦИПЫ
                </MotionLargeHead>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-10">
                    {principles.map(({ title, text }, i) => (
                        <MotionText
                            key={title}
                            {...textInViewAnimationWithDelay(i)}
                            viewport={once}
                        >
                            <span className="block text-primary font-bold mb-2">
                                {title}
                            </span>
                            {text}
                        </MotionText>
                    ))}
                </div>
            </MotionSection>

            <MotionSection
                containerClassName="gap-7 sm:gap-15"
                {...sectionInViewAnimation}
                viewport={once}
            >
                <MotionLargeHead {...textInViewAnimation} viewport={once} tag="h2">
                    НАПРАВЛЕНИЯ
                </MotionLargeHead>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    {bundles.map(({ direction, services }) => {
                        const subCount = services.flatMap((s) => s.subs).length;
                        return (
                            <li key={direction.slug}>
                                <DirectionCard
                                    direction={direction}
                                    serviceCount={subCount}
                                    href={`/directions/${direction.slug}`}
                                    className="h-full"
                                />
                            </li>
                        );
                    })}
                </ul>
            </MotionSection>

            <MotionSection
                containerClassName="gap-7 sm:gap-10"
                {...sectionInViewAnimation}
                viewport={once}
            >
                <div className="border-t border-sub pt-7 sm:pt-10 flex flex-col md:flex-row md:justify-between gap-7 sm:gap-10 md:items-end">
                    <MotionLargeHead {...textInViewAnimation} viewport={once} tag="h2">
                        KATYUSHA UI KIT
                    </MotionLargeHead>
                    <div className="flex flex-col gap-4 sm:gap-5 md:max-w-sm">
                        <MotionText {...textInViewAnimationWithDelay(0)} viewport={once}>
                            {uikitBlurb}
                        </MotionText>
                        <Link
                            href="/about/uikit"
                            className="text-sub hover:underline font-bold -tracking-[5%] leading-tight text-mb-common sm:text-common self-start"
                        >
                            Смотреть компоненты →
                        </Link>
                    </div>
                </div>
            </MotionSection>
        </Page>
    );
};
