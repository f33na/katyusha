import { WithChilrden } from "@/shared/lib/props";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { PageTransition } from "./page-transition";

export const PublicLayout = ({ children }: WithChilrden) => {
    return (
        <>
            <Header />
            <PageTransition>{children}</PageTransition>
            <Footer />
        </>
    );
};

