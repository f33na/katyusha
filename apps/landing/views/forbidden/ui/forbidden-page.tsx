import { StatusScreen } from "@/widgets/status-screen";

export const ForbiddenPage = () => {
    return (
        <StatusScreen
            code="403"
            title="Этот раздел закрыт."
            actions={[
                { label: "На главную", href: "/" },
                { label: "Оставить заявку", href: "/order" },
            ]}
        />
    );
};
