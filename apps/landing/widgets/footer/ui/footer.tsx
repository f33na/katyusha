import { getContacts } from "@/entities/contacts/api/content";
import { BigText, Section, Text } from "@/shared/ui";
import Link from "next/link";

export const Footer = async () => {
    const { grich: grichContacts, fen: fenContacts } = await getContacts();
    return (
        <footer className="relative flex flex-col w-full min-h-67.5 sm:min-h-82.5 bg-sub gap-10">
            <Section className="flex-1">
                <div className="sm:flex hidden flex-wrap py-12.5 gap-10">
                    <Text className="flex-1 text-primary">
                        Продуманный дизайн, понятная
                        <br />
                        структура, результат для бизнеса.
                    </Text>
                    <div className="flex flex-col gap-2 flex-1">
                        <Text className="text-primary">Магнитогорск</Text>
                        <Text className="text-accent">
                            katyusha_mgn@gmail.com
                            <br />
                            пр-кт Ленина 82
                        </Text>
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                        <Text className="text-primary">наша почта</Text>
                        <Text className="text-accent">googlrct@gmail.com</Text>
                    </div>
                    <div className="flex flex-col gap-2.5 flex-1">
                        <div className="flex gap-2 flex-col">
                            <Text className="text-primary">соц сети</Text>
                            <Text className="text-accent">
                                инстаграм: @gplaya__
                                <br />
                                ютуб: @grich_edits
                                <br />
                                пинтерест: @grich14
                            </Text>
                        </div>
                        <div className="flex gap-2 flex-col">
                            <Text className="text-primary">напишите нам</Text>
                            <Text className="text-accent">
                                <Link
                                    className="hover:underline"
                                    href={grichContacts.telegram.href}
                                >
                                    {grichContacts.telegram.nickname}
                                </Link>{" "}
                                <Link
                                    className="hover:underline"
                                    href={fenContacts.telegram.href}
                                >
                                    {fenContacts.telegram.nickname}
                                </Link>
                            </Text>
                        </div>
                    </div>
                </div>
                <div className="flex-1 items-center justify-center flex-col flex sm:hidden">
                    <BigText className="text-center text-primary">
                        телеграм для связи с нами:
                    </BigText>
                    <nav>
                        <Link
                            className="text-mb-big text-accent"
                            href={grichContacts.telegram.href}
                        >
                            {grichContacts.telegram.nickname}
                        </Link>{" "}
                        <Link
                            className="text-mb-big text-accent"
                            href={fenContacts.telegram.href}
                        >
                            {fenContacts.telegram.nickname}
                        </Link>
                    </nav>
                </div>
            </Section>
            <Section
                className="absolute bottom-0"
                containerClassName="pb-5 flex w-full flex-row justify-between"
            >
                <Text className="text-primary">Dev by 33</Text>
                <Text className="text-primary">Design by 14</Text>
            </Section>
        </footer>
    );
};

