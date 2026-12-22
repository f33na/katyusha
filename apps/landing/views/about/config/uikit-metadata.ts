import type { Metadata } from "next";
import { noIndexMetadata } from "@/shared/lib/seo";

// A working page for the team: it duplicates the design system, not content.
export const uikitMetadata: Metadata = {
    title: "UI kit",
    ...noIndexMetadata,
};
