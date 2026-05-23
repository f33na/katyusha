import { Props } from "@katyusha/lib";
import { cn } from "../utils/cn";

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
