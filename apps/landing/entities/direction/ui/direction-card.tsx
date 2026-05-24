import Link from "next/link";
import { Direction } from "../model/types";
import { cn, MediumHead, Text } from "@/shared/ui";

type DirectionCardProps = {
    direction: Direction;
    serviceCount: number;
    href: string;
    className?: string;
};

export const DirectionCard = ({
    direction,
    serviceCount,
    href,
    className,
}: DirectionCardProps) => {
    return (
        <Link
            href={href}
            className={cn(
                "group flex flex-col gap-5 sm:gap-10 border-sub border sm:border-2 p-5 sm:p-10 hover:bg-sub transition-colors duration-300",
                className
            )}
        >
            <div className="flex items-start justify-between">
                <MediumHead tag="h3">{direction.title}</MediumHead>
                <Text className="text-hint tabular-nums">{serviceCount} услуг</Text>
            </div>
            <Text className="text-hint max-w-xs">{direction.description}</Text>
            <Text className="mt-auto group-hover:underline">
                Подробнее →
            </Text>
        </Link>
    );
};
