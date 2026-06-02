import { cn, Text } from "@/shared/ui";

type WorkMetaProps = {
    items: { term: string; value: string }[];
    className?: string;
};

/** Мета-данные работы: тип, год, направление, роль — в виде описи с разделителями. */
export const WorkMeta = ({ items, className }: WorkMetaProps) => {
    return (
        <div
            className={cn(
                "grid grid-cols-2 sm:grid-cols-4 border-sub border-y sm:border-y-2",
                className
            )}
        >
            {items.map(({ term, value }, index) => (
                <div
                    key={term}
                    className={cn(
                        "flex flex-col gap-1.5 py-3 sm:py-5 pr-3 sm:px-5 sm:first:pl-0",
                        // вертикальные разделители: на десктопе между всеми, на мобиле между парами
                        index !== 0 && "sm:border-sub sm:border-l",
                        index % 2 !== 0 && "border-sub border-l pl-3 sm:pl-5",
                        // горизонтальный разделитель для второго ряда на мобиле
                        index >= 2 && "border-sub border-t sm:border-t-0"
                    )}
                >
                    <Text className="text-hint text-mb-common sm:text-common">
                        {term}
                    </Text>
                    <Text>{value}</Text>
                </div>
            ))}
        </div>
    );
};
