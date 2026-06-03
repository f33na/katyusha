"use client";

import { useActionState, useState } from "react";
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Input,
  Select,
  SmallHead,
} from "@/shared/ui";
import {
  createUserAction,
  type CreateUserState,
} from "../model/create-user-action";
import { USER_ROLES, roleLabels } from "../model/schema";

const initial: CreateUserState = {};

const roleOptions = USER_ROLES.map((r) => ({ value: r, label: roleLabels[r] }));

export function CreateUserForm() {
  const [state, action, pending] = useActionState(createUserAction, initial);
  // nonce меняется после успеха → ремоунт с чистой формой (без эффекта).
  return <UserFields key={state.nonce ?? 0} state={state} action={action} pending={pending} />;
}

function UserFields({
  state,
  action,
  pending,
}: {
  state: CreateUserState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  const [role, setRole] = useState<string>("viewer");

  return (
    <form action={action} className="flex flex-col gap-4 border border-sub/15 p-5">
      <SmallHead tag="h2" textSize="small-head">
        Новый пользователь
      </SmallHead>

      <input type="hidden" name="role" value={role} />

      <Field>
        <Input name="email" type="email" placeholder="email" required />
      </Field>
      <div className="flex gap-2">
        <Input name="firstName" placeholder="Имя" required className="flex-1" />
        <Input name="lastName" placeholder="Фамилия" required className="flex-1" />
      </div>
      <Field>
        <Input
          name="password"
          type="password"
          placeholder="Пароль (мин. 6)"
          required
        />
      </Field>
      <Field>
        <FieldLabel>Роль</FieldLabel>
        <Select options={roleOptions} value={role} onChange={setRole} />
      </Field>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Создаём…" : "Создать пользователя"}
      </Button>
    </form>
  );
}
