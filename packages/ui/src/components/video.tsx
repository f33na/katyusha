import { WithStyling } from "@katyusha/lib";
import { cn } from "../utils/cn";

type VideoProps = WithStyling<{
    src: string;
}>;

export const Video = ({ src, className, style }: VideoProps) => {
    return (
        <video
            muted
            autoPlay
            loop
            playsInline
            className={cn("w-full h-full object-cover duration-300", className)}
            style={style}
        >
            <source src={src} type="video/mp4" />
        </video>
    );
};
