import { WithChilrden } from "@/shared/lib/props";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";

export const PublicLayout = ({ children }: WithChilrden) => {
    return (
        <>
            <Header />
            {children}
            <Footer />
        </>
    );
};

