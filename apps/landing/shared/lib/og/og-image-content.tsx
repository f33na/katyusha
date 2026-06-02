// Satori (ImageResponse) supports only flex layout and inline styles — no grid, no CSS vars.
// Cyrillic needs an explicit font load; we use English to avoid that dependency.

const BG = "#0a0a0a";
const FG = "#f7f7f5";
const HINT = "#6e6e6e";
const ACCENT = "#ac8d74";

interface OgImageProps {
    subtitle?: string;
}

export function ogImageContent({ subtitle }: OgImageProps = {}) {
    return (
        <div
            style={{
                background: BG,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "72px 80px",
                fontFamily: "sans-serif",
            }}
        >
            {/* Top: brand mark */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                    style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        background: ACCENT,
                    }}
                />
                <span
                    style={{
                        color: HINT,
                        fontSize: 16,
                        letterSpacing: "0.25em",
                        textTransform: "uppercase",
                    }}
                >
                    katyusha.com
                </span>
            </div>

            {/* Centre: main headline */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {subtitle ? (
                    <>
                        <span
                            style={{
                                color: FG,
                                fontSize: 88,
                                fontWeight: 700,
                                letterSpacing: "-0.03em",
                                lineHeight: 1,
                            }}
                        >
                            {subtitle}
                        </span>
                        <span
                            style={{
                                color: HINT,
                                fontSize: 28,
                                letterSpacing: "-0.01em",
                                lineHeight: 1.3,
                            }}
                        >
                            Design & Development Studio
                        </span>
                    </>
                ) : (
                    <>
                        <span
                            style={{
                                color: FG,
                                fontSize: 96,
                                fontWeight: 700,
                                letterSpacing: "-0.04em",
                                lineHeight: 1,
                            }}
                        >
                            KATYUSHA
                        </span>
                        <span
                            style={{
                                color: HINT,
                                fontSize: 32,
                                letterSpacing: "-0.01em",
                                lineHeight: 1.3,
                            }}
                        >
                            Design & Development Studio
                        </span>
                    </>
                )}
            </div>

            {/* Bottom: geo + domain */}
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                }}
            >
                <span style={{ color: HINT, fontSize: 17 }}>
                    Based in Russia · Worldwide
                </span>
                <span
                    style={{
                        color: ACCENT,
                        fontSize: 17,
                        letterSpacing: "0.06em",
                    }}
                >
                    Web design · Branding · Dev
                </span>
            </div>
        </div>
    );
}
