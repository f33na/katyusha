"use client";

import { WithStyling } from "@/shared/lib/props";
import NumberFlow from "@number-flow/react";
import { useRef } from "react";
import { useInView } from "motion/react";

type ServiceCostProps = WithStyling<{ amount: number }>;

export const ServiceCost = ({ amount, className, style }: ServiceCostProps) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false });
    return (
        <NumberFlow
            className={className}
            style={style}
            ref={ref}
            prefix="от "
            suffix=" $"
            value={isInView ? amount : 0}
        />
    );
};
