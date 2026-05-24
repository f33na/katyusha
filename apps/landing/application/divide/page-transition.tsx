"use client";

import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { WithChilrden } from "@/shared/lib/props";

export const PageTransition = ({ children }: WithChilrden) => {
    const pathname = usePathname();
    return (
        <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut", delay: 0.15 }}
        >
            {children}
        </motion.div>
    );
};
