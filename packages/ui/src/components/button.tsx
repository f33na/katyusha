import { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react";
import { cn } from "../utils/cn";

export type ComponentVariant = "classic" | "secondary" | "accent";
export type ComponentSize = "sm" | "md" | "lg";

const variantClasses: Record<ComponentVariant, string> = {
  classic: "bg-sub text-primary! border-sub hover:bg-primary hover:text-sub!",
  secondary: "bg-transparent text-sub border-sub hover:bg-sub hover:text-white",
  accent: "bg-accent text-white border-accent hover:opacity-80",
};

const sizeClasses: Record<ComponentSize, string> = {
  sm: "px-3 py-1.5 text-mb-common sm:text-common",
  md: "px-5 py-2.5 text-mb-common sm:text-common",
  lg: "px-8 py-4 text-mb-big sm:text-big",
};

const baseClass =
  "inline-flex items-center justify-center font-normal leading-tight -tracking-[5%] border cursor-pointer transition-colors duration-200";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ComponentVariant;
  size?: ComponentSize;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: ComponentVariant;
  size?: ComponentSize;
  as: "a";
};

export const Button = ({
  children,
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: ButtonProps) => (
  <button
    className={cn(
      baseClass,
      variantClasses[variant],
      sizeClasses[size],
      className,
    )}
    {...rest}
  >
    {children}
  </button>
);

export const ButtonAnchor = ({
  children,
  variant = "secondary",
  size = "md",
  className,
  ...rest
}: Omit<ButtonLinkProps, "as">) => (
  <a
    className={cn(
      baseClass,
      variantClasses[variant],
      sizeClasses[size],
      className,
    )}
    {...rest}
  >
    {children}
  </a>
);
