import { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

type FieldProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export const Field = ({ className, children, ...rest }: FieldProps) => (
  <div className={cn("flex flex-col gap-2", className)} {...rest}>
    {children}
  </div>
);

type FieldLabelProps = LabelHTMLAttributes<HTMLLabelElement>;

export const FieldLabel = ({ className, children, ...rest }: FieldLabelProps) => (
  <label
    className={cn("text-mb-common sm:text-common text-sub/60 leading-tight", className)}
    {...rest}
  >
    {children}
  </label>
);

type FieldErrorProps = HTMLAttributes<HTMLSpanElement> & {
  message?: string;
};

export const FieldError = ({ className, message, ...rest }: FieldErrorProps) => {
  if (!message) return null;
  return (
    <span
      className={cn("text-mb-common sm:text-common text-red-500/80 leading-tight", className)}
      {...rest}
    >
      {message}
    </span>
  );
};
