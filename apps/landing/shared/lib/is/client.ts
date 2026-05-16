export const isClient = () => typeof window !== "undefined";

export const isMobile = () =>
    isClient() &&
    [
        /Android/i,
        /webOS/i,
        /iPhone/i,
        /iPad/i,
        /iPod/i,
        /BlackBerry/i,
        /Windows Phone/i,
    ].some(item => navigator?.userAgent?.match(item));

export const isMobileWidth = () => isClient() && window.innerWidth <= 640;

export const isMobileWideWidth = () => isClient() && window.innerWidth <= 768;

