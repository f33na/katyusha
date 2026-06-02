import type { ExternalSource } from "../model/types";

/**
 * Определяет платформу внешней ссылки работы по host и отдаёт
 * человекочитаемые подписи. Используется и в карточке, и на детальной странице.
 */
export const externalSource = (href?: string): ExternalSource | null => {
    if (!href) return null;

    let host = "";
    try {
        host = new URL(href).host.replace(/^www\./, "");
    } catch {
        return null;
    }

    if (host.includes("youtube") || host.includes("youtu.be"))
        return { platform: "youtube", label: "Смотреть на YouTube", short: "YouTube" };
    if (host.includes("instagram"))
        return { platform: "instagram", label: "Смотреть в Instagram", short: "Instagram" };
    if (host.includes("pinterest"))
        return { platform: "pinterest", label: "Смотреть на Pinterest", short: "Pinterest" };

    return { platform: "site", label: "Открыть сайт", short: "Сайт" };
};
