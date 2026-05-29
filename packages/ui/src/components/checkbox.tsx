import { InputHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "../utils/cn";

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
  error?: boolean;
};

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, error, id, disabled, ...rest }, ref) => {
    const inputId =
      id ?? (typeof label === "string" ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <label
        htmlFor={inputId}
        className={cn(
          "inline-flex items-start gap-3",
          disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer",
          className,
        )}
      >
        <span className="relative mt-0.5 shrink-0 w-[18px] h-[18px]">
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            className="peer sr-only"
            {...rest}
          />
          <span
            className={cn(
              "absolute inset-0 border border-sub/30 transition-colors duration-150",
              "peer-checked:bg-sub peer-checked:border-sub",
              "peer-focus-visible:border-sub/70",
              error && "border-red-500/60",
            )}
          />
          <span className="absolute inset-0 hidden peer-checked:flex items-center justify-center pointer-events-none">
            <span className="w-2 h-2 bg-primary" />
          </span>
        </span>
        {label && (
          <span className="text-mb-common sm:text-common text-sub/70 leading-tight select-none">
            {label}
          </span>
        )}
      </label>
    );
  },
);

Checkbox.displayName = "Checkbox";
