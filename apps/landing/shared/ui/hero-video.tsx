"use client";

import { cn } from "@/shared/ui";
import { useEffect, useRef } from "react";
import { preload } from "react-dom";

export type HeroVideoSource = {
    src: string;
    type: string;
    media?: string;
};

type HeroVideoProps = {
    sources: HeroVideoSource[];
    poster: string;
    className?: string;
};

type Drawable = CanvasImageSource & { width: number; height: number };

// Draws the source over the whole canvas with "object-fit: cover" cropping.
const drawCover = (ctx: CanvasRenderingContext2D, source: Drawable, sw0: number, sh0: number) => {
    const cw = ctx.canvas.width;
    const ch = ctx.canvas.height;
    if (!sw0 || !sh0 || !cw || !ch) return;
    const sr = sw0 / sh0;
    const cr = cw / ch;
    let sx = 0, sy = 0, sw = sw0, sh = sh0;
    if (sr > cr) {
        sw = sh0 * cr;
        sx = (sw0 - sw) / 2;
    } else {
        sh = sw0 / cr;
        sy = (sh0 - sh) / 2;
    }
    ctx.drawImage(source, sx, sy, sw, sh, 0, 0, cw, ch);
};

export const HeroVideo = ({ sources, poster, className }: HeroVideoProps) => {
    // The poster is the first frame: it shows at once, before the video can play.
    preload(poster, { as: "image", fetchPriority: "high" });

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const image = new Image();
        image.decoding = "async";
        image.src = poster;

        const updateSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        const draw = () => {
            if (video.readyState >= 2) {
                drawCover(ctx, video as Drawable, video.videoWidth, video.videoHeight);
            } else if (image.complete && image.naturalWidth) {
                drawCover(ctx, image, image.naturalWidth, image.naturalHeight);
            }
            rafRef.current = requestAnimationFrame(draw);
        };

        // The video element is hidden and only feeds the canvas. Chrome does not
        // autoplay a video it cannot see, so start it from code.
        const play = () => {
            video.play().catch(() => undefined);
        };
        play();
        video.addEventListener("canplay", play);

        updateSize();

        const ro = new ResizeObserver(updateSize);
        ro.observe(canvas);

        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
            video.removeEventListener("canplay", play);
            ro.disconnect();
        };
    }, [poster]);

    return (
        <>
            <video
                ref={videoRef}
                poster={poster}
                preload="auto"
                muted
                autoPlay
                loop
                playsInline
                className="hidden"
            >
                {sources.map((source) => (
                    <source key={source.src} {...source} />
                ))}
            </video>
            <canvas
                ref={canvasRef}
                className={cn("w-full h-full", className)}
            />
        </>
    );
};
