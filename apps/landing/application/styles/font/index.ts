import localFont from "next/font/local";

export const helveticaNeueFont = localFont({
    src: [
        {
            path: "HelveticaNeue-Bold.otf",
            style: "normal",
            weight: "800",
        },
        {
            path: "HelveticaNeue-Regular.otf",
            style: "normal",
            weight: "400",
        },
        {
            path: "HelveticaNeue-Medium.otf",
            style: "normal",
            weight: "500",
        },
        {
            path: "HelveticaNeue-Light.otf",
            style: "normal",
            weight: "300",
        },
        {
            path: "HelveticaNeue-Thin.otf",
            style: "normal",
            weight: "200",
        },
    ],
    variable: "--font-helvetica-neue",
    preload: true,
    display: "swap",
});

