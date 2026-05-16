import {
    MotionExtraLargeHead,
    MotionSmallHead,
    SectionContainer,
    SectionWithoutContainer,
    textInViewAnimation,
} from "@/shared/ui";
import Image from "next/image";
import Link from "next/link";

export const OrderSection = () => {
    return (
        <SectionWithoutContainer className="aspect-2453/1853">
            <Image
                src="/images/katyusha-book.webp"
                alt="Katyusha Order"
                priority
                width={2453}
                height={1653}
                className="-translate-x-[15.5%] scale-120 absolute"
            />
            <SectionContainer className="flex-row items-end justify-between">
                <MotionExtraLargeHead
                    tag="h2"
                    className="blend-text bottom-0"
                    {...textInViewAnimation}
                >
                    НАЧНЕМ РАБОТУ
                    <br />
                    НАД ВАШИМ
                    <br />
                    ПРОЕКТОМ
                </MotionExtraLargeHead>
                <Link
                    href="/order"
                    target="_blank"
                    rel="opener"
                    id="order"
                    className="z-10"
                >
                    <MotionSmallHead
                        className="hover:underline"
                        {...textInViewAnimation}
                    >
                        ЗАКАЗАТЬ ДИЗАЙН
                    </MotionSmallHead>
                </Link>
            </SectionContainer>
        </SectionWithoutContainer>
    );
};

