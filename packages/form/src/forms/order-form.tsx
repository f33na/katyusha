"use client";

import { Button } from "@katyusha/ui";
import { Form } from "../lib/form";
import { FormField } from "../lib/form-field";
import { orderSchema, OrderFormValues } from "../schemas/order";

type OrderFormProps = {
  onSubmit: (data: OrderFormValues) => Promise<void> | void;
  className?: string;
};

const defaultValues: OrderFormValues = {
  name: "",
  contact: "",
  project: "",
  budget: "",
};

export const OrderForm = ({ onSubmit, className }: OrderFormProps) => (
  <Form
    schema={orderSchema}
    defaultValues={defaultValues}
    onSubmit={onSubmit}
    className={className}
  >
    {({ formState }) => (
      <div className="flex flex-col gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FormField<OrderFormValues>
            name="name"
            label="имя"
            inputProps={{ placeholder: "Иван Петров" }}
          />
          <FormField<OrderFormValues>
            name="contact"
            label="контакт"
            inputProps={{ placeholder: "@username, email или телефон" }}
          />
        </div>
        <FormField<OrderFormValues>
          name="project"
          label="задача"
          type="textarea"
          inputProps={{
            placeholder: "Расскажите о проекте, цели, сроках...",
            rows: 5,
          }}
        />
        <FormField<OrderFormValues>
          name="budget"
          label="бюджет (необязательно)"
          inputProps={{ placeholder: "от 100 000 ₽" }}
        />
        <Button
          type="submit"
          variant="accent"
          size="lg"
          className="self-start"
          disabled={formState.isSubmitting}
        >
          {formState.isSubmitting ? "отправляем..." : "отправить заявку"}
        </Button>
      </div>
    )}
  </Form>
);
