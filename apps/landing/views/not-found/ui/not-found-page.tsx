import { StatusScreen } from "@/widgets/status-screen";

export const NotFoundPage = () => {
    return (
        <StatusScreen
            code="404"
            title="Этой страницы нет в нашем портфолио."
            actions={[
                { label: "На главную", href: "/" },
                { label: "Смотреть направления", href: "/directions" },
            ]}
        />
    );
};
