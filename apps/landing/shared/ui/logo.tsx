import { cn } from "./cn";
import { Props } from "../lib/props";

export const Logo = () => {
    return <span></span>;
};

export const TextedLogo = (props: Props<HTMLSpanElement>) => {
    return (
        <span {...props} className={cn("", props.className)}>
            katyusha
        </span>
    );
};

