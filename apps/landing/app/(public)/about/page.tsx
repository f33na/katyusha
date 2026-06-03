import type { Metadata } from "next";
import { AboutPage } from "@/views/about";
import { aboutMetadata } from "@/views/about/config/about-metadata";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("about", aboutMetadata);

export default AboutPage;
