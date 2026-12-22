"use client";

import { WithStyling } from "@/shared/lib/props";
import type { Service } from "@/entities/service";
import NumberFlow from "@number-flow/react";

type ServicesCounterProps = WithStyling<{ services: Service[] }>;

export const ServicesCounter = ({ services, className, style }: ServicesCounterProps) => {
    const subServicesCount = services.flatMap(({ subs }) => subs).length;
    return (
        <NumberFlow
            className={className}
            style={style}
            prefix="("
            suffix=")"
            // Настоящее число сразу в HTML; крутится оно при смене направления.
            value={subServicesCount}
        />
    );
};
