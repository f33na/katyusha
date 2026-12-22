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
                <Link href="/" aria-label="На главную" className="tap">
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
                className="bg-sub min-h-svh"
                // На телефоне форма сверху: клавиатура не закрывает поле и «далее».
                containerClassName="h-svh justify-start items-center pt-20 sm:justify-center sm:pt-0"
            >
                <OrderFormWrapper />
            </Section>
        </Page>
    );
};

