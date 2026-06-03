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
  addMemberAction,
  type AddMemberState,
} from "../model/member-actions";
import { MEMBER_ROLES, memberRoleLabels } from "../model/schema";

const initial: AddMemberState = {};

const roleOptions = MEMBER_ROLES.map((r) => ({
  value: r,
  label: memberRoleLabels[r],
}));

export function AddMemberForm({ projectId }: { projectId: string }) {
  const [state, action, pending] = useActionState(addMemberAction, initial);
  return (
    <Fields key={state.nonce ?? 0} projectId={projectId} state={state} action={action} pending={pending} />
  );
}

function Fields({
  projectId,
  state,
  action,
  pending,
}: {
  projectId: string;
  state: AddMemberState;
  action: (formData: FormData) => void;
  pending: boolean;
}) {
  const [role, setRole] = useState<string>("viewer");

  return (
    <form action={action} className="flex flex-col gap-4 border border-sub/15 p-5">
      <SmallHead tag="h2" textSize="small-head">
        Добавить участника
      </SmallHead>

      <input type="hidden" name="projectId" value={projectId} />
      <input type="hidden" name="role" value={role} />

      <Field>
        <Input name="email" type="email" placeholder="email пользователя" required />
      </Field>
      <Field>
        <FieldLabel>Роль</FieldLabel>
        <Select options={roleOptions} value={role} onChange={setRole} />
      </Field>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Добавляем…" : "Добавить"}
      </Button>
    </form>
  );
}
