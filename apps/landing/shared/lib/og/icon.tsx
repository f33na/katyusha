import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const PRIMARY = "#f7f7f5";
const SUB = "#000000";

/**
 * The studio mark: a lowercase "k" in off-white on black. The letter stays inside
 * the central 60%, so the same picture works as a maskable PWA icon.
 */
export const renderIcon = async (size: number) => {
    const bold = await readFile(
        join(process.cwd(), "application/styles/font/HelveticaNeue-Bold.otf"),
    );
    return new ImageResponse(
        (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%",
                    height: "100%",
                    background: SUB,
                    color: PRIMARY,
                    fontFamily: "Helvetica Neue",
                    fontWeight: 700,
                    fontSize: Math.round(size * 0.72),
                    lineHeight: 1,
                    letterSpacing: "-0.05em",
                    // The tall ascender of "k" pulls the glyph up; this centres it by eye.
                    paddingTop: Math.round(size * 0.1),
                }}
            >
                k
            </div>
        ),
        {
            width: size,
            height: size,
            fonts: [{ name: "Helvetica Neue", data: bold, weight: 700, style: "normal" }],
        },
    );
};
