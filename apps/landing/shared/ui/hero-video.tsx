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
    /** What the video shows; the canvas is the visible element, so it carries the label. */
    label: string;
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

export const HeroVideo = ({ sources, poster, label, className }: HeroVideoProps) => {
    // The poster is the first frame: it shows at once, before the video can play.
    preload(poster, { as: "image", fetchPriority: "high" });

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const image = new Image();
        image.decoding = "async";
        image.src = poster;

        let visible = true;
        let frameHandle = 0;
        let rafHandle = 0;
        // The canvas copies the video only when a new frame comes, not every display frame.
        const frameCallbacks = "requestVideoFrameCallback" in video;

        const draw = () => {
            if (video.readyState >= 2) {
                drawCover(ctx, video as Drawable, video.videoWidth, video.videoHeight);
            } else if (image.complete && image.naturalWidth) {
                drawCover(ctx, image, image.naturalWidth, image.naturalHeight);
            }
        };

        const onVideoFrame = () => {
            draw();
            if (visible) frameHandle = video.requestVideoFrameCallback(onVideoFrame);
        };

        let lastTime = -1;
        const onAnimationFrame = () => {
            if (video.currentTime !== lastTime) {
                lastTime = video.currentTime;
                draw();
            }
            if (visible) rafHandle = requestAnimationFrame(onAnimationFrame);
        };

        const stopLoop = () => {
            if (frameCallbacks) video.cancelVideoFrameCallback(frameHandle);
            cancelAnimationFrame(rafHandle);
        };

        const startLoop = () => {
            stopLoop();
            if (frameCallbacks) frameHandle = video.requestVideoFrameCallback(onVideoFrame);
            else rafHandle = requestAnimationFrame(onAnimationFrame);
        };

        // The video element is hidden and only feeds the canvas. Chrome does not
        // autoplay a video it cannot see, so start it from code.
        const play = () => {
            if (visible) video.play().catch(() => undefined);
        };

        const updateSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
            // A new size clears the canvas; a paused video sends no frame to redraw it.
            draw();
        };

        // Off screen the video pauses: no decoding and no drawing that nobody sees.
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) {
                play();
                startLoop();
            } else {
                stopLoop();
                video.pause();
            }
        });

        image.addEventListener("load", draw);
        video.addEventListener("canplay", play);
        video.addEventListener("loadeddata", draw);

        updateSize();
        play();
        startLoop();

        const ro = new ResizeObserver(updateSize);
        ro.observe(canvas);
        io.observe(canvas);

        return () => {
            stopLoop();
            image.removeEventListener("load", draw);
            video.removeEventListener("canplay", play);
            video.removeEventListener("loadeddata", draw);
            ro.disconnect();
            io.disconnect();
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
                role="img"
                aria-label={label}
                className={cn("w-full h-full", className)}
            />
        </>
    );
};
