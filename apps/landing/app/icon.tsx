import { renderIcon } from "@/shared/lib/og";

// One route, three sizes: /icon/32 for the tab, /icon/192 and /icon/512 for the
// manifest and the logo in the structured data.
const SIZES = [32, 192, 512] as const;

export function generateImageMetadata() {
    return SIZES.map((size) => ({
        id: String(size),
        size: { width: size, height: size },
        contentType: "image/png",
    }));
}

type Props = { id: Promise<string> };

export default async function Icon({ id }: Props) {
    return renderIcon(Number(await id));
}
