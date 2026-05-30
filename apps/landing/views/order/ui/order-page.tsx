import { Page } from "@/widgets/page";
import { MotionBigText, Section, textOnceStaticAnimtaion } from "@/shared/ui";
import { OrderFormWrapper } from "@/features/form/order-form-wrapper";
import Link from "next/link";

export const OrderPage = () => {
    return (
        <Page className="relative">
            <header className="w-full center-gor h-12 fixed top-0 left-0 z-10">
                {/* Серверная ссылка-выход: работает при заходе в том же табе и из поиска,
                    попадает в SSR-HTML (в отличие от попап-only CloseButton) */}
                <Link href="/" aria-label="На главную">
                    <MotionBigText
                        className="text-primary hover:underline"
                        {...textOnceStaticAnimtaion}
                    >
                        закрыть
                    </MotionBigText>
                </Link>
            </header>
            <Section
                asScreen
                className="bg-sub"
                containerClassName="justify-center items-center"
            >
                <OrderFormWrapper />
            </Section>
        </Page>
    );
};

