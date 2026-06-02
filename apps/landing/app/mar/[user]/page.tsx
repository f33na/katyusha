import { forbidden } from "next/navigation";
import { marMetadata, PasswordView } from "@/views/mar";

export const metadata = marMetadata;

type PageProps = {
    params: Promise<{ user: string }>;
};

// Шаг 02 — пароль. Сегмент {user} проверяется на сервере.
export default async function Page({ params }: PageProps) {
    const { user } = await params;

    if (user !== process.env.MAR_USER) forbidden();

    return <PasswordView user={user} />;
}
