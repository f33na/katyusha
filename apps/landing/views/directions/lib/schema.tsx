import type { Direction } from "@/entities/direction";
import type { Service } from "@/entities/service";
import { absoluteUrl } from "@/shared/config";
import { JsonLd, ORGANIZATION_ID, breadcrumbList } from "@/shared/lib/seo";

const DIRECTIONS_CRUMB = { name: "Направления", path: "/directions" };

const offer = (title: string, cost: number | undefined) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: title },
    ...(cost !== undefined && {
        price: cost,
        priceCurrency: "USD",
        // The site shows "от N $": the price is the lower bound of the estimate.
        priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: cost,
            priceCurrency: "USD",
        },
    }),
});

const serviceNode = (service: Service, url: string) => {
    const costs = service.subs.flatMap((sub) => (sub.cost === undefined ? [] : [sub.cost]));
    return {
        "@type": "Service",
        name: service.title,
        serviceType: service.title,
        url,
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Place", name: "Весь мир" },
        ...(costs.length > 0 && {
            offers: {
                "@type": "AggregateOffer",
                lowPrice: Math.min(...costs),
                highPrice: Math.max(...costs),
                priceCurrency: "USD",
                offerCount: costs.length,
            },
        }),
        hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.title,
            itemListElement: service.subs.map((sub) => offer(sub.title, sub.cost)),
        },
    };
};

/** /directions/[slug]: every service of the direction with its prices, and breadcrumbs. */
export const DirectionServicesSchema = ({
    direction,
    services,
}: {
    direction: Direction;
    services: Service[];
}) => {
    const path = `/directions/${direction.slug}`;
    const url = absoluteUrl(path);
    return (
        <JsonLd
            data={{
                "@context": "https://schema.org",
                "@graph": [
                    ...services.map((service) => serviceNode(service, url)),
                    breadcrumbList([DIRECTIONS_CRUMB, { name: direction.label, path }]),
                ],
            }}
        />
    );
};

/** /directions: breadcrumbs only; the services live on the direction pages. */
export const DirectionsSchema = () => (
    <JsonLd
        data={{ "@context": "https://schema.org", ...breadcrumbList([DIRECTIONS_CRUMB]) }}
    />
);
