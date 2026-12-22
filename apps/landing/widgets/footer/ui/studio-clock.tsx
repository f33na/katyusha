"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("ru-RU", {
    timeZone: "Asia/Yekaterinburg",
    hour: "2-digit",
    minute: "2-digit",
});

const subscribe = (onChange: () => void) => {
    const timer = setInterval(onChange, 1000);
    return () => clearInterval(timer);
};

/** Местное время студии. До гидрации — прочерки: сервер не знает «сейчас». */
export const StudioClock = () => {
    const time = useSyncExternalStore(
        subscribe,
        () => formatter.format(new Date()),
        () => "--:--",
    );
    const [hours, minutes] = time.split(":");

    return (
        <time className="block select-none text-[clamp(104px,24vw,400px)] leading-[0.8] tabular-nums -tracking-[4%] text-primary">
            {hours}
            <span className="motion-safe:animate-pulse">:</span>
            {minutes}
        </time>
    );
};
