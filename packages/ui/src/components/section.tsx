import { HTMLMotionProps } from "motion/react";
import { Props } from "@katyusha/lib";
import { cn } from "../utils/cn";

import * as m from "motion/react-client";

type SectionProps<T = object> = Props & {
    asScreen?: boolean;
    containerClassName?: string;
    id?: string;
} & T;

export const Section = ({
    className,
    children,
    style,
    asScreen,
    containerClassName,
    id,
    ...rest
}: SectionProps) => {
    return (
        <section
            id={id}
            className={cn("flex w-full", asScreen && "min-h-screen", className)}
            style={style}
            {...rest}
        >
            <SectionContainer
                className={cn(asScreen && "h-screen", containerClassName)}
            >
                {children}
            </SectionContainer>
        </section>
    );
};

export const MotionSection = ({
    className,
    children,
    style,
    asScreen,
    containerClassName,
    id,
    ...rest
}: SectionProps<HTMLMotionProps<"section">>) => {
    return (
        <m.section
            id={id}
            className={cn("flex w-full", asScreen && "min-h-screen", className)}
            style={style}
            {...rest}
        >
            <SectionContainer
                className={cn(asScreen && "h-screen", containerClassName)}
            >
                {children}
            </SectionContainer>
        </m.section>
    );
};

export const SectionContainer = ({
    children,
    className,
    style,
    ...rest
}: Props) => {
    return (
        <div
            style={style}
            className={cn(
                "flex flex-col mx-auto w-full px-3 sm:px-12.5 max-w-480",
                className
            )}
            {...rest}
        >
            {children}
        </div>
    );
};

export const MotionSectionContainer = ({
    children,
    className,
    style,
    ...rest
}: Props & HTMLMotionProps<"div">) => {
    return (
        <m.div
            style={style}
            className={cn(
                "flex flex-col mx-auto w-full px-12.5 max-w-480",
                className
            )}
            {...rest}
        >
            {children}
        </m.div>
    );
};

export const SectionWithoutContainer = ({
    asScreen,
    children,
    className,
    id,
    style,
    ...rest
}: Omit<SectionProps, "containerClassName">) => {
    return (
        <section
            id={id}
            className={cn("flex w-full", asScreen && "min-h-screen", className)}
            style={style}
            {...rest}
        >
            {children}
        </section>
    );
};

export const MotionSectionWithoutContainer = ({
    asScreen,
    children,
    className,
    id,
    style,
    ...rest
}: Omit<SectionProps<HTMLMotionProps<"section">>, "containerClassName">) => {
    return (
        <m.section
            id={id}
            className={cn("flex w-full", asScreen && "min-h-screen", className)}
            style={style}
            {...rest}
        >
            {children}
        </m.section>
    );
};
