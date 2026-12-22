import {
    cn,
    MotionExtraLargeHead,
    textInViewAnimation,
} from "@/shared/ui";
import type { ReactNode } from "react";

type SectionHeadingProps = {
    children: ReactNode;
    /** Ссылка или переключатель справа, на той же линейке. */
    meta?: ReactNode;
    className?: string;
};

/** Общая шапка секций главной: крупный заголовок на линейке. */
export const SectionHeading = ({
    children,
    meta,
    className,
}: SectionHeadingProps) => (
    <div
        className={cn(
            "flex items-end justify-between gap-4 border-b border-sub pb-2 sm:border-b-2 sm:pb-4",
            className,
        )}
    >
        <MotionExtraLargeHead tag="h2" {...textInViewAnimation}>
            {children}
        </MotionExtraLargeHead>
        {meta && <div className="shrink-0">{meta}</div>}
    </div>
);
