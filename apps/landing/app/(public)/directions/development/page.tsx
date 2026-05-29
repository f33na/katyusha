import { DirectionServicesPage } from "@/views/directions";
import { developmentMetadata } from "@/views/directions/config/development-metadata";

export const metadata = developmentMetadata;

export default function DevelopmentPage() {
    return <DirectionServicesPage slug="development" />;
}
