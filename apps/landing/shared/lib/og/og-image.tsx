import { readFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ImageResponse } from "next/og";

// Satori renders only flex layout with inline styles: no grid, no CSS variables,
// so the token values are repeated here (packages/ui/src/styles/tokens.css).
const PRIMARY = "#f7f7f5";
const SUB = "#000000";
const HINT = "#6e6e6e";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const COVER_WIDTH = 540;

// The images are prerendered at build time, when the working directory is apps/landing.
const fontPath = (file: string) => join(process.cwd(), "application/styles/font", file);

const loadFonts = async () => {
    const [regular, medium] = await Promise.all([
        readFile(fontPath("HelveticaNeue-Regular.otf")),
        readFile(fontPath("HelveticaNeue-Medium.otf")),
    ]);
    return [
        { name: "Helvetica Neue", data: regular, weight: 400 as const, style: "normal" as const },
        { name: "Helvetica Neue", data: medium, weight: 500 as const, style: "normal" as const },
    ];
};

/**
 * A JPEG copy of a /public cover made by scripts/og-covers.sh (Satori cannot read WebP).
 * Returns undefined for a cover without a copy, e.g. a work that came from the CRM.
 */
const loadCover = async (cover: string | undefined): Promise<string | undefined> => {
    if (!cover || /^https?:/.test(cover)) return undefined;
    const name = basename(cover).replace(/\.[a-z0-9]+$/i, ".jpg");
    try {
        const data = await readFile(join(process.cwd(), "shared/assets/og-covers", name));
        return `data:image/jpeg;base64,${data.toString("base64")}`;
    } catch {
        return undefined;
    }
};

export type OgImageInput = {
    /** A small line above the title: the section or the work type. */
    eyebrow: string;
    title: string;
    /** One line under the title. */
    subtitle?: string;
    /** A /public path of the cover; the right panel shows it. */
    cover?: string;
};

const titleSize = (title: string, narrow: boolean): number => {
    const max = narrow ? 76 : 112;
    if (title.length <= 12) return max;
    if (title.length <= 24) return Math.round(max * 0.72);
    return Math.round(max * 0.52);
};

/** The site style: black type on off-white, hairlines like the section borders. */
export const renderOgImage = async ({ eyebrow, title, subtitle, cover }: OgImageInput) => {
    const [fonts, coverSrc] = await Promise.all([loadFonts(), loadCover(cover)]);
    const narrow = Boolean(coverSrc);

    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    width: "100%",
                    height: "100%",
                    background: PRIMARY,
                    color: SUB,
                    fontFamily: "Helvetica Neue",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        flex: 1,
                        padding: "56px 64px",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-end",
                            borderBottom: `2px solid ${SUB}`,
                            paddingBottom: 16,
                            fontSize: 26,
                        }}
                    >
                        <span style={{ fontWeight: 500, letterSpacing: "-0.03em" }}>katyusha</span>
                        <span style={{ color: HINT }}>{eyebrow}</span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                        <div
                            style={{
                                display: "flex",
                                fontSize: titleSize(title, narrow),
                                fontWeight: 500,
                                letterSpacing: "-0.05em",
                                lineHeight: 1,
                                textTransform: "uppercase",
                            }}
                        >
                            {title}
                        </div>
                        {subtitle && (
                            <div style={{ display: "flex", fontSize: 32, color: HINT, lineHeight: 1.25 }}>
                                {subtitle}
                            </div>
                        )}
                    </div>

                    <div
                        style={{
                            display: "flex",
                            justifyContent: "space-between",
                            borderTop: `2px solid ${SUB}`,
                            paddingTop: 16,
                            fontSize: 22,
                        }}
                    >
                        <span>Студия дизайна и разработки</span>
                        {/* Next to a cover the column is too narrow for both lines. */}
                        {!narrow && <span style={{ color: HINT }}>Магнитогорск · worldwide</span>}
                    </div>
                </div>

                {coverSrc && (
                    <div style={{ display: "flex", width: COVER_WIDTH, borderLeft: `2px solid ${SUB}` }}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- Satori draws plain img only */}
                        <img
                            src={coverSrc}
                            alt=""
                            width={COVER_WIDTH}
                            height={OG_SIZE.height}
                            style={{ objectFit: "cover" }}
                        />
                    </div>
                )}
            </div>
        ),
        { ...OG_SIZE, fonts },
    );
};
