import { Page } from "@/widgets/page";
import { MotionBigText, Section, textOnceStaticAnimtaion } from "@/shared/ui";
import { CloseButton } from "@/shared/lib/nav";
import { OrderFormWrapper } from "@/features/form/order-form-wrapper";

export const OrderPage = () => {
    return (
        <Page className="relative">
            <header className="w-full center-gor h-12 fixed top-0 left-0 z-10">
                <CloseButton>
                    <MotionBigText
                        className="text-primary"
                        {...textOnceStaticAnimtaion}
                    >
                        закрыть
                    </MotionBigText>
                </CloseButton>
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

