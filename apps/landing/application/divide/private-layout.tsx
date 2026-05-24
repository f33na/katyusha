import { WithChilrden } from "@/shared/lib/props";

// Приватные маршруты (mar) без хедера и футера
export const PrivateLayout = ({ children }: WithChilrden) => {
    return <>{children}</>;
};

