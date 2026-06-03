"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  Button,
  Field,
  FieldError,
  Input,
  SmallHead,
} from "@/shared/ui";
import {
  createProjectAction,
  type CreateProjectState,
} from "../model/create-project-action";

const initial: CreateProjectState = {};

export function CreateProjectForm() {
  const [state, action, pending] = useActionState(createProjectAction, initial);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form
      ref={formRef}
      action={action}
      className="flex flex-col gap-4 border border-sub/15 p-5"
    >
      <SmallHead tag="h2" textSize="small-head">
        Новый проект
      </SmallHead>

      <Field>
        <Input name="name" placeholder="Название" required />
      </Field>
      <Field>
        <Input
          name="slug"
          placeholder="slug (например, katyusha-landing)"
          required
        />
      </Field>
      <Field>
        <Input name="domain" placeholder="Домен (опционально)" />
      </Field>

      <FieldError message={state.error} />

      <Button type="submit" variant="classic" disabled={pending}>
        {pending ? "Создаём…" : "Создать проект"}
      </Button>
    </form>
  );
}
