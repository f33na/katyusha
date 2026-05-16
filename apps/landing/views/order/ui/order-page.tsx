import { Page } from "@/widgets/page";

import {
    MotionBigText,
    MotionExtraLargeHead,
    MotionText,
    Section,
    textOnceStaticAnimtaion,
} from "@/shared/ui";
import Link from "next/link";
import { fenContacts, grichContacts } from "@/entities/contacts";
import { CloseButton } from "@/shared/lib/nav";

export const OrderPage = () => {
    return (
        <Page className="relative">
            <header className="w-full center-gor h-12 fixed top-0 left-0">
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
                containerClassName="center-gor gap-3 sm:gap-10"
            >
                <MotionExtraLargeHead
                    className="text-accent -tracking-[7%]"
                    {...textOnceStaticAnimtaion}
                >
                    LETS’S TALK
                </MotionExtraLargeHead>
                <MotionText
                    className="text-primary"
                    {...textOnceStaticAnimtaion}
                >
                    телеграм:{" "}
                    <Link
                        className="hover:underline"
                        target="_blank"
                        href={grichContacts.telegram.href}
                    >
                        {grichContacts.telegram.nickname}
                    </Link>{" "}
                    <Link
                        target="_blank"
                        className="hover:underline"
                        href={fenContacts.telegram.href}
                    >
                        {fenContacts.telegram.nickname}
                    </Link>
                </MotionText>
            </Section>
        </Page>
    );
};

