import { CSSProperties, HTMLAttributes, ReactNode } from "react";
import type { Obj } from "./obj";

export type WithChilrden<T extends Obj = object, C = ReactNode> = T & {
    children?: Readonly<C>;
};

export type WithStyling<T extends Obj = object> = T & {
    className?: string;
    style?: CSSProperties;
};

export type WithBase<T extends Obj = object, C = ReactNode> = WithChilrden<
    WithStyling<T>,
    C
>;

export type Props<T = HTMLDivElement> = HTMLAttributes<T>;
