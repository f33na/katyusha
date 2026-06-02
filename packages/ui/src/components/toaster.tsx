"use client";

import { Toaster as Sonner } from "sonner";

export { toast } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      gap={8}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: [
            "flex items-start gap-3 w-full min-w-72 max-w-sm px-5 py-4",
            "bg-primary border border-sub/15 text-sub",
            "shadow-none font-normal",
          ].join(" "),
          title: "text-common leading-tight text-sub",
          description: "text-mb-common sm:text-common text-sub/50 leading-snug mt-0.5",
          icon: "self-center shrink-0 flex items-center justify-center w-5 h-5",
          loader: "self-center shrink-0 flex items-center justify-center w-5 h-5 ml-3",
          closeButton: [
            "!static !translate-none !bg-transparent !border-none",
            "text-sub/30 hover:text-sub transition-colors duration-150 ml-auto shrink-0 cursor-pointer",
          ].join(" "),
          success: "border-l-2 border-l-accent",
          error: "border-l-2 !border-l-red-500",
          warning: "border-l-2 !border-l-amber-500",
          info: "border-l-2 !border-l-sub/40",
        },
      }}
    />
  );
}
