"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkUser } from "@/features/mar/model/auth.actions";
import { CredentialStage } from "./credential-stage";
import { MarShell } from "./mar-shell";

// Загадка-подсказка для логина — понять должен только знающий человек.
const LOGIN_RIDDLE = "Ты";

export const LoginView = () => {
  const router = useRouter();
  const [user, setUser] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startNav] = useTransition();

  // Верный логин → шаг по адресу на /mar/{user}.
  const submit = () => {
    startNav(async () => {
      const value = user.trim();
      const ok = await checkUser(value);
      if (!ok) {
        setError("Не сходится. Подумай ещё.");
        return;
      }
      router.push(`/mar/${encodeURIComponent(value)}`);
    });
  };

  return (
    <MarShell>
      <CredentialStage
        step="01"
        label="имя"
        riddle={LOGIN_RIDDLE}
        placeholder="логин"
        submitLabel="дальше"
        value={user}
        error={error}
        busy={pending}
        onChange={(value) => {
          setUser(value);
          setError(null);
        }}
        onSubmit={submit}
      />
    </MarShell>
  );
};
