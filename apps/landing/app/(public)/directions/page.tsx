import type { Metadata } from "next";
import { DirectionsPage } from "@/views/directions";
import { directionsMetadata } from "@/views/directions/config/directions-metadata";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("directions", directionsMetadata);

export default DirectionsPage;
