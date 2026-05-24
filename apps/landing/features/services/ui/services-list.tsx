import type { Service } from "@/entities/service";
import { BigText, cn, MediumHead } from "@/shared/ui";
import { ServiceCost } from "./service-cost";
import * as m from "motion/react-client";

type ServicesListProps = {
    services: Service[];
    className?: string;
};

export const ServicesList = ({ services, className }: ServicesListProps) => {
    return (
        <ul className={cn("border-sub border-y sm:border-y-2 flex flex-col", className)}>
            {services.map(({ subs, title, directionSlug, id }, serviceIndex) => (
                <li
                    key={`${directionSlug}-${id}`}
                    className={cn(
                        "flex py-2 sm:py-4",
                        serviceIndex !== 0 && "border-sub border-t sm:border-t-2"
                    )}
                >
                    <MediumHead className="basis-2/5 sm:basis-1/2">{title}</MediumHead>
                    <ul className="flex flex-col basis-3/5 sm:basis-1/2">
                        {subs.map(({ id, title, cost }, subIndex) => (
                            <m.li
                                key={id}
                                className={cn(
                                    "py-2 sm:py-4",
                                    subIndex !== 0
                                        ? "border-sub border-t sm:border-t-2"
                                        : "pt-0 sm:pt-0",
                                    subs.length === subIndex + 1 && "pb-0 sm:pb-0"
                                )}
                            >
                                <m.div className="flex items-center justify-between">
                                    <BigText className="leading-none">{title}</BigText>
                                    {typeof cost !== "undefined" && (
                                        <ServiceCost
                                            className="leading-none text-mb-big sm:text-big text-hint shrink-0"
                                            amount={cost}
                                        />
                                    )}
                                </m.div>
                            </m.li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    );
};
