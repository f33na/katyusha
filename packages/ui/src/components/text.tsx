// 75 - h1
// 60 - h2
// 35 - h3
// 25 - h4
// 24 - big text
// 18 - text

import { HTMLMotionProps } from "motion/react";
import { Props } from "@katyusha/lib";
import { cn } from "../utils/cn";

import * as m from "motion/react-client";

type TextSize =
    | "big"
    | "common"
    | "extra-large-head"
    | "large-head"
    | "medium-head"
    | "small-head";

const textSizeMapping: Record<
    TextSize,
    `text-mb-${TextSize} sm:text-${TextSize}`
> = {
    "extra-large-head": "text-mb-extra-large-head sm:text-extra-large-head",
    "large-head": "text-mb-large-head sm:text-large-head",
    "medium-head": "text-mb-medium-head sm:text-medium-head",
    "small-head": "text-mb-small-head sm:text-small-head",
    big: "text-mb-big sm:text-big",
    common: "text-mb-common sm:text-common",
};

type Tag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p";

type TextProps<T = object> = Props & {
    tag?: Tag;
    textSize?: TextSize;
} & T;

export const typographyBaseClassName =
    "font-normal leading-tight text-sub -tracking-[5%]";

export const extraLargeHeadClassName = typographyBaseClassName;

export const ExtraLargeHead = ({
    children,
    className,
    style,
    tag = "h1",
    textSize = "extra-large-head",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(extraLargeHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionExtraLargeHead = ({
    children,
    className,
    style,
    tag = "h1",
    textSize = "extra-large-head",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(extraLargeHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const largeHeadClassName = typographyBaseClassName;

export const LargeHead = ({
    children,
    className,
    style,
    tag = "h2",
    textSize = "large-head",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(largeHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionLargeHead = ({
    children,
    className,
    style,
    tag = "h2",
    textSize = "large-head",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(largeHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const mediumHeadClassName = typographyBaseClassName;

export const MediumHead = ({
    children,
    className,
    style,
    tag = "h3",
    textSize = "medium-head",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(mediumHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionMediumHead = ({
    children,
    className,
    style,
    tag = "h3",
    textSize = "medium-head",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(mediumHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const smallHeadClassName = typographyBaseClassName;

export const SmallHead = ({
    children,
    className,
    style,
    tag = "h4",
    textSize = "small-head",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(smallHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionSmallHead = ({
    children,
    className,
    style,
    tag = "h4",
    textSize = "small-head",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(smallHeadClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const bigTextClassName = typographyBaseClassName;

export const BigText = ({
    children,
    className,
    style,
    tag = "p",
    textSize = "big",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(bigTextClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionBigText = ({
    children,
    className,
    style,
    tag = "p",
    textSize = "big",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(bigTextClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const textClassName = typographyBaseClassName;

export const Text = ({
    children,
    className,
    style,
    tag = "p",
    textSize = "common",
    ...rest
}: TextProps) => {
    const Tag = tag;

    return (
        <Tag
            className={
                cn(textClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};

export const MotionText = ({
    children,
    className,
    style,
    tag = "p",
    textSize = "common",
    ...rest
}: TextProps<HTMLMotionProps<Tag>>) => {
    const Tag = m[tag];

    return (
        <Tag
            className={
                cn(textClassName, "leading-tight", className) +
                (textSize ? " " + textSizeMapping[textSize] : "")
            }
            style={style}
            {...rest}
        >
            {children}
        </Tag>
    );
};
