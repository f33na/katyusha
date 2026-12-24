import { getContacts } from "@/entities/contacts/api/content";
import { SectionContainer, Text } from "@/shared/ui";
import { FooterContacts } from "./footer-contacts";
import { StudioClock } from "./studio-clock";

export const Footer = async () => {
    const contacts = await getContacts();
    return (
        <footer className="w-full bg-sub">
            <SectionContainer className="gap-10 pb-5 pt-12.5">
                <FooterContacts {...contacts} />
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <StudioClock />
                    <Text className="max-w-xs text-primary lg:text-right">
                        Столько сейчас у нас в Магнитогорске. Работаем worldwide.
                    </Text>
                </div>
                <div className="flex justify-between gap-4">
                    <Text className="text-primary">Dev by 33</Text>
                    <Text className="text-primary">Design by 14</Text>
                </div>
            </SectionContainer>
        </footer>
    );
};
