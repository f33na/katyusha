import { HTMLAttributes } from "react";
import { cn } from "../utils/cn";
import { ComponentVariant } from "./button";

const headerVariant: Record<ComponentVariant, string> = {
    classic: "bg-sub text-white border-b-2 border-primary/25",
    secondary: "bg-primary text-sub border-b-2 border-sub",
    accent: "bg-accent text-white border-b-2 border-primary/35",
};

const rowVariant: Record<ComponentVariant, string> = {
    classic: "border-b border-primary/10 text-white",
    secondary: "border-b border-sub/10 text-sub",
    accent: "border-b border-primary/10 text-white",
};

const wrapperVariant: Record<ComponentVariant, string> = {
    classic: "bg-sub",
    secondary: "bg-primary border border-sub",
    accent: "bg-accent",
};

export type TableColumn<T extends Record<string, unknown> = Record<string, unknown>> = {
    key: keyof T;
    label: string;
    className?: string;
};

type TableProps<T extends Record<string, unknown>> = HTMLAttributes<HTMLDivElement> & {
    columns: TableColumn<T>[];
    rows: T[];
    variant?: ComponentVariant;
};

export const Table = <T extends Record<string, unknown>>({
    columns,
    rows,
    variant = "secondary",
    className,
    ...rest
}: TableProps<T>) => (
    <div className={cn("overflow-x-auto", wrapperVariant[variant], className)} {...rest}>
        <table className="w-full text-mb-common sm:text-common font-normal leading-tight -tracking-[5%]">
            <thead>
                <tr className={headerVariant[variant]}>
                    {columns.map((col) => (
                        <th
                            key={String(col.key)}
                            className={cn("px-4 py-3 text-left font-normal", col.className)}
                        >
                            {col.label}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row, i) => (
                    <tr key={i} className={rowVariant[variant]}>
                        {columns.map((col) => (
                            <td key={String(col.key)} className={cn("px-4 py-3", col.className)}>
                                {String(row[col.key] ?? "")}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
