const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
    name: "Katyusha",
    alternateName: "Катюша",
    description:
        "Студия веб-дизайна, брендинга и разработки. " +
        "Создаём бренды, сайты, VFX, CRM-системы и Telegram-боты.",
    url: "https://katyusha.com",
    logo: "https://katyusha.com/icon.svg",
    foundingLocation: {
        "@type": "Place",
        name: "Магнитогорск, Россия",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Магнитогорск",
            addressRegion: "Челябинская область",
            addressCountry: "RU",
        },
        geo: {
            "@type": "GeoCoordinates",
            latitude: 53.4,
            longitude: 59.0,
        },
    },
    address: {
        "@type": "PostalAddress",
        addressLocality: "Магнитогорск",
        addressRegion: "Челябинская область",
        addressCountry: "RU",
    },
    geo: {
        "@type": "GeoCoordinates",
        latitude: 53.4,
        longitude: 59.0,
    },
    areaServed: [
        { "@type": "Country", name: "Russia", sameAs: "https://www.wikidata.org/wiki/Q159" },
        {
            "@type": "Place",
            name: "Worldwide",
            description: "Работаем удалённо с клиентами по всему миру",
        },
    ],
    serviceType: [
        "Веб-дизайн",
        "Брендинг",
        "Айдентика",
        "VFX",
        "2D-графика",
        "Веб-разработка",
        "CRM-разработка",
        "Telegram-боты",
        "Разработка на Rust",
        "Бизнес-автоматизация",
    ],
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Услуги студии Katyusha",
        itemListElement: [
            {
                "@type": "OfferCatalog",
                name: "Дизайн",
                description:
                    "Веб-дизайн, 2D-графика, айдентика, VFX, саунд-дизайн",
            },
            {
                "@type": "OfferCatalog",
                name: "Разработка",
                description:
                    "Сайты, CRM, Telegram-боты, Rust/TS-сервисы, бизнес ПО",
            },
        ],
    },
    knowsLanguage: ["ru", "en"],
    priceRange: "$$$",
    sameAs: [],
};

export function OrganizationSchema() {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(organizationSchema),
            }}
        />
    );
}
