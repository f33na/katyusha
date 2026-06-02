"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { checkAuth } from "@/features/mar/model/auth.actions";
import { CredentialStage } from "./credential-stage";
import { MarShell } from "./mar-shell";

// Загадка-подсказка для пароля.
const PASSWORD_RIDDLE = "Я";

type PasswordViewProps = {
  user: string;
};

export const PasswordView = ({ user }: PasswordViewProps) => {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startNav] = useTransition();

  // Верная пара → шаг по адресу на /mar/{user}/{password} (машина).
  const submit = () => {
    startNav(async () => {
      const value = password.trim();
      const ok = await checkAuth(user, value);
      if (!ok) {
        setError("Не сходится. Подумай ещё.");
        return;
      }
      router.push(
        `/mar/${encodeURIComponent(user)}/${encodeURIComponent(value)}`,
      );
    });
  };

  return (
    <MarShell>
      <CredentialStage
        step="02"
        label="слово"
        riddle={PASSWORD_RIDDLE}
        placeholder="пароль"
        type="password"
        submitLabel="войти"
        value={password}
        error={error}
        busy={pending}
        onChange={(value) => {
          setPassword(value);
          setError(null);
        }}
        onSubmit={submit}
        onBack={() => router.push("/mar")}
      />
    </MarShell>
  );
};
