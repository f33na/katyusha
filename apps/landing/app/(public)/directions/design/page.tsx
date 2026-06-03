import type { Metadata } from "next";
import { DirectionServicesPage } from "@/views/directions";
import { designMetadata } from "@/views/directions/config/design-metadata";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("directions-design", designMetadata);

export default function DesignPage() {
    return <DirectionServicesPage slug="design" />;
}
