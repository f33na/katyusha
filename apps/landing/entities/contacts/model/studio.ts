export type StudioSocial = {
    platform: "instagram" | "youtube" | "pinterest" | "telegram";
    href: string;
};

export type StudioContacts = {
    emails: string[];
    address: {
        street: string;
        locality: string;
        region: string;
        country: string;
    };
    geo: { latitude: number; longitude: number };
    socials: StudioSocial[];
};

/**
 * Studio-level contacts for structured data. The footer shows the same values
 * as text (widgets/footer/ui/footer-contacts.tsx); keep both in sync.
 */
export const studioContacts: StudioContacts = {
    emails: ["katyusha_mgn@gmail.com", "googlrct@gmail.com"],
    address: {
        street: "пр-кт Ленина, 82",
        locality: "Магнитогорск",
        region: "Челябинская область",
        country: "RU",
    },
    geo: { latitude: 53.42, longitude: 59.0 },
    socials: [
        { platform: "instagram", href: "https://www.instagram.com/gplaya__/" },
        { platform: "youtube", href: "https://www.youtube.com/@grich_edits" },
        { platform: "pinterest", href: "https://www.pinterest.com/grich14/" },
    ],
};
