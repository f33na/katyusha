import { LoginForm } from "@/features/auth";
import { SmallHead, Text } from "@/shared/ui";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-6">
      <div className="flex flex-col items-center gap-2">
        <SmallHead tag="h1">KATYUSHA CRM</SmallHead>
        <Text className="text-hint" textSize="common">
          Вход в панель управления
        </Text>
      </div>
      <LoginForm />
    </main>
  );
}
