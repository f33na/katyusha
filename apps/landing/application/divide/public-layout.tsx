import { WithChilrden } from "@/shared/lib/props";
import { Footer } from "@/widgets/footer";
import { Header } from "@/widgets/header";
import { getNavigation } from "@/widgets/header/api/content";
import { PageTransition } from "./page-transition";

export const PublicLayout = async ({ children }: WithChilrden) => {
    const navigation = await getNavigation();
    return (
        <>
            <Header navigation={navigation} />
            <PageTransition>{children}</PageTransition>
            <Footer />
        </>
    );
};

