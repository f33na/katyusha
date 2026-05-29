"use client";

import {
  Controller,
  ControllerProps,
  FieldPath,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import { Field, FieldError, FieldLabel, Input, Textarea } from "@katyusha/ui";
import { ComponentProps } from "react";

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = Pick<ControllerProps<TFieldValues, TName>, "name">;

type FormInputFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
  label?: string;
  type?: "input" | "textarea";
  inputProps?: ComponentProps<typeof Input> | ComponentProps<typeof Textarea>;
};

export const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  type = "input",
  inputProps = {},
}: FormInputFieldProps<TFieldValues, TName>) => {
  const { control, formState } = useFormContext<TFieldValues>();
  const error = formState.errors[name];
  const errorMessage = error?.message as string | undefined;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <Field>
          {label && (
            <FieldLabel htmlFor={String(name)}>{label}</FieldLabel>
          )}
          {type === "textarea" ? (
            <Textarea
              id={String(name)}
              error={!!error}
              {...(inputProps as ComponentProps<typeof Textarea>)}
              {...field}
            />
          ) : (
            <Input
              id={String(name)}
              error={!!error}
              {...(inputProps as ComponentProps<typeof Input>)}
              {...field}
            />
          )}
          <FieldError message={errorMessage} />
        </Field>
      )}
    />
  );
};
