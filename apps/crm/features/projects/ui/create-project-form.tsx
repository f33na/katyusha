"use client";

import { useActionState, useEffect, useRef } from "react";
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
      className="flex flex-col gap-3 rounded-lg border border-black/10 p-4"
    >
      <h2 className="font-medium">Новый проект</h2>

      <input
        name="name"
        placeholder="Название"
        required
        className="rounded border border-black/15 px-3 py-2"
      />
      <input
        name="slug"
        placeholder="slug (например, katyusha-landing)"
        required
        className="rounded border border-black/15 px-3 py-2"
      />
      <input
        name="domain"
        placeholder="Домен (опционально)"
        className="rounded border border-black/15 px-3 py-2"
      />

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-black px-3 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Создаём…" : "Создать проект"}
      </button>
    </form>
  );
}
