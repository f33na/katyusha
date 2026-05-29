"use client";

import * as m from "motion/react-client";
import { ReactNode } from "react";

export function PageMotion({ children }: { children: ReactNode }) {
    return (
        <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
            {children}
        </m.div>
    );
}
