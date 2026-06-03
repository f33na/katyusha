import type { Metadata } from "next";
import { orderMetadata, OrderPage } from "@/views/order";
import { withPageMeta } from "@/shared/api/pages";

export const generateMetadata = (): Promise<Metadata> =>
  withPageMeta("order", orderMetadata);

export default OrderPage;

