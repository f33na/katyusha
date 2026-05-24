"use client";

import { cn } from "@/shared/ui";
import { useEffect, useRef } from "react";

type HeroVideoProps = {
    src: string;
    className?: string;
};

export const HeroVideo = ({ src, className }: HeroVideoProps) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef<number>(0);

    useEffect(() => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const updateSize = () => {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        };

        const draw = () => {
            const vw = video.videoWidth;
            const vh = video.videoHeight;
            const cw = canvas.width;
            const ch = canvas.height;

            if (video.readyState >= 2 && vw && vh && cw && ch) {
                const vr = vw / vh;
                const cr = cw / ch;
                let sx = 0, sy = 0, sw = vw, sh = vh;

                if (vr > cr) {
                    sw = vh * cr;
                    sx = (vw - sw) / 2;
                } else {
                    sh = vw / cr;
                    sy = (vh - sh) / 2;
                }

                ctx.drawImage(video, sx, sy, sw, sh, 0, 0, cw, ch);
            }

            rafRef.current = requestAnimationFrame(draw);
        };

        updateSize();

        const ro = new ResizeObserver(updateSize);
        ro.observe(canvas);

        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
            ro.disconnect();
        };
    }, []);

    return (
        <>
            <video
                ref={videoRef}
                src={src}
                muted
                autoPlay
                loop
                playsInline
                className="hidden"
            />
            <canvas
                ref={canvasRef}
                className={cn("w-full h-full", className)}
            />
        </>
    );
};
