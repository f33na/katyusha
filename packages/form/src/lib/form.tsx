"use client";

import { FormHTMLAttributes, ReactNode } from "react";
import {
  DefaultValues,
  FieldValues,
  FormProvider,
  SubmitHandler,
  useForm,
  UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodType } from "zod";

type RenderChildren<TFieldValues extends FieldValues> = (
  methods: UseFormReturn<TFieldValues>,
) => ReactNode;

type FormProps<TFieldValues extends FieldValues> = Omit<
  FormHTMLAttributes<HTMLFormElement>,
  "onSubmit" | "children"
> & {
  schema: ZodType<TFieldValues>;
  defaultValues?: DefaultValues<TFieldValues>;
  onSubmit: SubmitHandler<TFieldValues>;
  children: RenderChildren<TFieldValues>;
};

export const Form = <TFieldValues extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  children,
  ...rest
}: FormProps<TFieldValues>) => {
  const methods = useForm<TFieldValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} {...rest}>
        {children(methods)}
      </form>
    </FormProvider>
  );
};
