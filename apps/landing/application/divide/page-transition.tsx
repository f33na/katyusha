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
            transition={{ duration: 0.7, ease: "easeOut" }}
        >
            {children}
        </motion.div>
    );
};
