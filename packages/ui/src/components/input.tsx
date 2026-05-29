import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "../utils/cn";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...rest }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full px-4 py-3 text-common bg-transparent border border-sub/30",
        "placeholder:text-sub/40 text-sub",
        "outline-none transition-colors duration-200",
        "focus:border-sub/70",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        error && "border-red-500/60 focus:border-red-500",
        className,
      )}
      {...rest}
    />
  ),
);

Input.displayName = "Input";
