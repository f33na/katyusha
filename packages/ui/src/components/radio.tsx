import { InputHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "../utils/cn";

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: ReactNode;
  error?: boolean;
};

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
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
            type="radio"
            disabled={disabled}
            className="peer sr-only"
            {...rest}
          />
          <span
            className={cn(
              "absolute inset-0 rounded-full border border-sub/30 transition-colors duration-150",
              "peer-checked:border-sub",
              "peer-focus-visible:border-sub/70",
              error && "border-red-500/60",
            )}
          />
          <span className="absolute inset-0 hidden peer-checked:flex items-center justify-center pointer-events-none">
            <span className="w-2 h-2 rounded-full bg-sub" />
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

Radio.displayName = "Radio";

// ─── RadioGroup ───────────────────────────────────────────────────────────────

type RadioOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};

type RadioGroupProps = {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  options: RadioOption[];
  error?: boolean;
  className?: string;
  orientation?: "vertical" | "horizontal";
};

export const RadioGroup = ({
  name,
  value,
  onChange,
  options,
  error,
  className,
  orientation = "vertical",
}: RadioGroupProps) => (
  <div
    className={cn(
      "flex gap-4",
      orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
      className,
    )}
  >
    {options.map((opt) => (
      <Radio
        key={opt.value}
        id={`${name}-${opt.value}`}
        name={name}
        value={opt.value}
        label={opt.label}
        error={error}
        disabled={opt.disabled}
        checked={value === opt.value}
        onChange={() => onChange?.(opt.value)}
      />
    ))}
  </div>
);
