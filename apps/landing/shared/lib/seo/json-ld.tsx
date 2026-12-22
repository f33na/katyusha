type JsonLdProps = {
    data: Record<string, unknown>;
};

/**
 * Renders schema.org data. "<" is escaped, so a "</script>" inside a CMS string
 * cannot close the tag and inject markup.
 */
export const JsonLd = ({ data }: JsonLdProps) => (
    <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
            __html: JSON.stringify(data).replace(/</g, "\\u003c"),
        }}
    />
);
