"use client";

import { useActionState } from "react";
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Input,
} from "@/shared/ui";
import { loginAction, type LoginState } from "../model/login-action";

const initial: LoginState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initial);

  return (
    <form action={action} className="flex w-full max-w-sm flex-col gap-5">
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          error={Boolean(state.error)}
        />
      </Field>

      <Field>
        <FieldLabel htmlFor="password">Пароль</FieldLabel>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          error={Boolean(state.error)}
        />
      </Field>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Входим…" : "Войти"}
      </Button>
    </form>
  );
}
