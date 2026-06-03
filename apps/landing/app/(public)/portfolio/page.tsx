import type { Metadata } from "next";
import { PortfolioPage, portfolioMetadata } from "@/views/portfolio";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("portfolio", portfolioMetadata);

export default PortfolioPage;
