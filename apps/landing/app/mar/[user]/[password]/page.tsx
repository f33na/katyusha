import { forbidden } from "next/navigation";
import { auth } from "@/features/mar";
import { marMetadata, MachineBoard } from "@/views/mar";

export const metadata = marMetadata;

type PageProps = {
    params: Promise<{ user: string; password: string }>;
};

// Шаг 03 — машина без опкодов. Дальше программа живёт в сегментах [...commands].
export default async function Page({ params }: PageProps) {
    const { user, password } = await params;

    if (!auth(user, password)) forbidden();

    const target = process.env.MAR_MATCH;
    if (!target) forbidden();

    return (
        <MachineBoard
            target={target}
            user={user}
            password={password}
            commands={[]}
        />
    );
}
