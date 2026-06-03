import type { Metadata } from "next";
import { homeMetadata, HomePage } from "@/views/home";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("home", homeMetadata);

export default HomePage;

