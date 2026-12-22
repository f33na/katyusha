import type { Metadata } from "next";
import { AboutPage, aboutMetadata } from "@/views/about";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("about", aboutMetadata);

export default AboutPage;
