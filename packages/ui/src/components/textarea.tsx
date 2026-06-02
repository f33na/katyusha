import { TextareaHTMLAttributes, forwardRef } from "react";
import { cn } from "../utils/cn";

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  error?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...rest }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full px-4 py-3 text-common bg-transparent border border-sub/30",
        "placeholder:text-sub/40 text-sub resize-none",
        "outline-none transition-colors duration-200",
        "focus:border-sub/70",
        error && "border-red-500/60 focus:border-red-500",
        className,
      )}
      {...rest}
    />
  ),
);

Textarea.displayName = "Textarea";
