import type { Metadata } from "next";
import { DirectionServicesPage } from "@/views/directions";
import { developmentMetadata } from "@/views/directions/config/development-metadata";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("directions-development", developmentMetadata);

export default function DevelopmentPage() {
    return <DirectionServicesPage slug="development" />;
}
