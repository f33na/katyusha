import { DirectionServicesPage } from "@/views/directions";
import { designMetadata } from "@/views/directions/config/design-metadata";

export const metadata = designMetadata;

export default function DesignPage() {
    return <DirectionServicesPage slug="design" />;
}
