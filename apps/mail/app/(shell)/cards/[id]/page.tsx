import { CardEditorPage } from "@/views/card-editor";

type Props = {
    params: Promise<{ id: string }>;
};

export default async function CardEditorRoute({ params }: Props) {
    const { id } = await params;
    return <CardEditorPage templateId={id} />;
}
