"use client";

import { WithStyling } from "@/shared/lib/props";
import { Service } from "./services-section";
import NumberFlow from "@number-flow/react";
import { useRef } from "react";
import { useInView } from "motion/react";

type ServicesCounterProps = WithStyling<{ services: Service[] }>;
export const ServicesCounter = ({
    services,
    className,
    style,
}: ServicesCounterProps) => {
    const subServicesCount = services.flatMap(({ subs }) => subs).length;

    const ref = useRef(null);
    const isInView = useInView(ref, { once: false });
    return (
        <NumberFlow
            className={className}
            style={style}
            ref={ref}
            prefix="("
            suffix=")"
            value={isInView ? subServicesCount : 0}
        />
    );
};

