import { isMobileWideWidth } from "@/shared/lib/is";
import {
    MotionExtraLargeHead,
    MotionSection,
    MotionText,
    sectionInViewAnimation,
    textInViewAnimation,
    textInViewAnimationWithDelay,
} from "@/shared/ui";

export const BeingFormSection = () => {
    return (
        <MotionSection
            id="about"
            containerClassName="gap-5 sm:gap-12.5"
            {...sectionInViewAnimation}
        >
            <MotionExtraLargeHead {...textInViewAnimation} tag="h2">
                БУДУЩЕЕ НАЧИНАЕТСЯ С ФОРМЫ.
            </MotionExtraLargeHead>
            <article className="flex gap-4.5 flex-col md:flex-row">
                <div className="flex-1 basis-113.75 hidden md:block" />
                <MotionText
                    {...textInViewAnimationWithDelay(0)}
                    className="flex-1 self-start md:h-full md:self-start md:basis-113.75"
                >
                    «Катюша» — студия дизайна, работающая на стыке смысла и
                    визуального языка.
                    <br />
                    Мы создаём бренды, которые выдерживают время.
                </MotionText>
                <MotionText
                    {...textInViewAnimationWithDelay(
                        isMobileWideWidth() ? 0 : 1
                    )}
                    className="flex-1 md:h-full order-3 md:order-2 self-end text-end md:text-start md:self-start md:basis-113.75"
                >
                    Визуал. Движение. Цифровая среда.
                    <br />
                    <br />
                    GFX
                    <br />
                    Саунд-дизайн
                    <br />
                    Веб-дизайн
                    <br />
                    Девелопинг
                    <br />
                    2D
                    <br />
                    VFX
                    <br />
                    3D
                </MotionText>
                <MotionText
                    {...textInViewAnimationWithDelay(
                        isMobileWideWidth() ? 0 : 2
                    )}
                    className="flex-1 md:h-full self-center order-2 md:order-3 md:self-start md:basis-113.75"
                >
                    Базируемся в Магнитогорске. Работаем Worldwide
                </MotionText>
            </article>
        </MotionSection>
    );
};

