import { getContacts } from "@/entities/contacts/api/content";
import { studioContacts } from "@/entities/contacts";
import { getAllServices } from "@/features/services";
import { SITE_LANGUAGE, SITE_NAME, SITE_URL, absoluteUrl } from "@/shared/config";
import { JsonLd, ORGANIZATION_ID, WEBSITE_ID } from "@/shared/lib/seo";

const DESCRIPTION =
    "Студия веб-дизайна, брендинга и разработки из Магнитогорска. " +
    "Создаём бренды, сайты, VFX, CRM-системы и Telegram-боты. Работаем по всему миру.";

/** Organization and WebSite nodes for every page; inner pages point to them by @id. */
export const SiteSchema = async () => {
    const [team, services] = await Promise.all([getContacts(), getAllServices()]);
    const { address, geo, emails, socials } = studioContacts;
    const telegrams = [team.grich.telegram.href, team.fen.telegram.href].filter(Boolean);
    const costs = services
        .flatMap((service) => service.subs)
        .flatMap((sub) => (typeof sub.cost === "number" ? [sub.cost] : []));
    const minCost = costs.length ? Math.min(...costs) : undefined;

    const organization = {
        // ProfessionalService is a LocalBusiness: the address and the price range apply.
        "@type": "ProfessionalService",
        "@id": ORGANIZATION_ID,
        name: SITE_NAME,
        alternateName: ["Катюша", "Katyusha Studio"],
        description: DESCRIPTION,
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: absoluteUrl("/icon/512"), width: 512, height: 512 },
        image: absoluteUrl("/opengraph-image"),
        email: emails[0],
        address: {
            "@type": "PostalAddress",
            streetAddress: address.street,
            addressLocality: address.locality,
            addressRegion: address.region,
            addressCountry: address.country,
        },
        geo: { "@type": "GeoCoordinates", ...geo },
        areaServed: [
            { "@type": "Country", name: "Россия" },
            { "@type": "Place", name: "Весь мир" },
        ],
        contactPoint: emails.map((email) => ({
            "@type": "ContactPoint",
            contactType: "customer service",
            email,
            availableLanguage: ["ru", "en"],
        })),
        sameAs: [...telegrams, ...socials.map((social) => social.href)],
        knowsLanguage: ["ru", "en"],
        ...(minCost !== undefined && { priceRange: `от ${minCost} USD` }),
        currenciesAccepted: "USD",
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Услуги студии Katyusha",
            itemListElement: [
                { "@type": "OfferCatalog", name: "Дизайн", url: absoluteUrl("/directions/design") },
                { "@type": "OfferCatalog", name: "Разработка", url: absoluteUrl("/directions/development") },
            ],
        },
    };

    const website = {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: SITE_LANGUAGE,
        publisher: { "@id": ORGANIZATION_ID },
    };

    return (
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organization, website] }} />
    );
};
