import Link from "next/link";
import type { SiteContacts } from "@/entities/contacts/api/content";
import { Text } from "@/shared/ui";

// Ссылки стоят строками друг под другом: на телефоне растим саму строку, а не слой над соседней.
const linkClassName =
    "underline-offset-4 hover:underline max-sm:-my-2 max-sm:inline-flex max-sm:min-h-11 max-sm:min-w-11 max-sm:items-center";

export const FooterContacts = ({ grich, fen }: SiteContacts) => (
    <div className="grid grid-cols-1 gap-8 border-b border-primary/25 pb-10 min-[400px]:grid-cols-2 lg:grid-cols-4">
        <Text className="max-w-xs text-primary">
            Продуманный дизайн, понятная структура, результат для бизнеса.
        </Text>
        <div className="flex min-w-0 flex-col gap-2">
            <Text className="text-primary">Магнитогорск</Text>
            <Text className="wrap-anywhere text-accent">
                <a className={linkClassName} href="mailto:katyusha_mgn@gmail.com">
                    katyusha_mgn@gmail.com
                </a>
                <br />
                пр-кт Ленина 82
            </Text>
            <Text className="text-primary">наша почта</Text>
            <Text className="wrap-anywhere text-accent">
                <a className={linkClassName} href="mailto:googlrct@gmail.com">
                    googlrct@gmail.com
                </a>
            </Text>
        </div>
        <div className="flex flex-col gap-2">
            <Text className="text-primary">соц сети</Text>
            <Text className="text-accent">
                инстаграм: @gplaya__
                <br />
                ютуб: @grich_edits
                <br />
                пинтерест: @grich14
            </Text>
        </div>
        <div className="flex flex-col gap-2">
            <Text className="text-primary">напишите нам</Text>
            <Text className="text-accent">
                <Link className={linkClassName} href={grich.telegram.href}>
                    {grich.telegram.nickname}
                </Link>{" "}
                <Link className={linkClassName} href={fen.telegram.href}>
                    {fen.telegram.nickname}
                </Link>
            </Text>
        </div>
    </div>
);
