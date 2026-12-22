import { WithStyling } from "@/shared/lib/props";

type ServiceCostProps = WithStyling<{ amount: number }>;

const format = new Intl.NumberFormat("en-US");

/** Цена обычным текстом: поисковик и скринридер без JavaScript видят настоящую сумму. */
export const ServiceCost = ({ amount, className, style }: ServiceCostProps) => (
    <span className={className} style={style}>
        {`от ${format.format(amount)} $`}
    </span>
);
