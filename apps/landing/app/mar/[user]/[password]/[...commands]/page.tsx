import { forbidden } from "next/navigation";
import { solveMar } from "@/features/mar";
import { marMetadata, MachineBoard, VersePage } from "@/views/mar";

export const metadata = marMetadata;

type PageProps = {
    params: Promise<{ user: string; password: string; commands: string[] }>;
};

// Программа опкодов = сегменты пути. Собралось слово → стих, иначе — машина в этом состоянии.
export default async function Page({ params }: PageProps) {
    const { user, password, commands } = await params;

    const result = await solveMar(user, password, commands);

    if (!result.ok) forbidden();
    if (result.solved) return <VersePage poem={result.poem} />;

    const target = process.env.MAR_MATCH;
    if (!target) forbidden();

    return (
        <MachineBoard
            target={target}
            user={user}
            password={password}
            commands={commands.map(Number).filter(Number.isInteger)}
        />
    );
}
