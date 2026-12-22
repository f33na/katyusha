"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { AnimatePresence, motion, LayoutGroup, useReducedMotion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/shared/ui";
import { submitOrder } from "./submit-order";

const schema = z.object({
    name: z.string().min(2, "минимум 2 символа"),
    contact: z.string().min(2, "укажите контакт"),
    extra: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const STEPS = [
    {
        field: "name" as const,
        index: "01",
        question: "как вас зовут?",
        placeholder: "Иван Петров",
        optional: false,
    },
    {
        field: "contact" as const,
        index: "02",
        question: "как с вами связаться?",
        placeholder: "@username, email или телефон",
        optional: false,
    },
    {
        field: "extra" as const,
        index: "03",
        question: "расскажите о задаче",
        placeholder: "проект, бюджет, сроки...",
        optional: true,
    },
];

const TOTAL = STEPS.length;
type Direction = 1 | -1;

const contentVariants = {
    enter: (dir: Direction) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: Direction) => ({ x: dir > 0 ? -24 : 24, opacity: 0 }),
};

// expo ease-out — быстрый старт, плавное торможение
const contentTransition = { duration: 0.48, ease: [0.16, 1, 0.3, 1] as const };

// Height is animated as a real height, not as a layout scale: a scale stretches the text inside.
const heightTransition = { type: "spring" as const, stiffness: 260, damping: 32, mass: 0.9 };

const navItemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
};

const navTransition = { duration: 0.22, ease: "easeOut" as const };

export const DialogOrderForm = () => {
    const [step, setStep] = useState(0);
    const [direction, setDirection] = useState<Direction>(1);
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);
    const [contentHeight, setContentHeight] = useState<number | "auto">("auto");
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        const el = contentRef.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setContentHeight(el.offsetHeight));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const {
        register,
        handleSubmit,
        watch,
        trigger,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        mode: "onTouched",
    });

    const values = watch();
    const isReview = step === TOTAL;
    const current = STEPS[step];

    useEffect(() => {
        const t = setTimeout(() => inputRef.current?.focus(), 400);
        return () => clearTimeout(t);
    }, [step]);

    const goNext = async () => {
        if (isReview) return;
        if (!current.optional) {
            const ok = await trigger(current.field);
            if (!ok) return;
        }
        setDirection(1);
        setStep((s) => s + 1);
    };

    const goBack = () => {
        if (step === 0) return;
        setDirection(-1);
        setStep((s) => s - 1);
    };

    const skip = () => {
        setDirection(1);
        setStep((s) => s + 1);
    };

    const onSubmit = async (data: FormValues) => {
        setSubmitting(true);
        await submitOrder({ name: data.name, contact: data.contact, project: data.extra ?? "" });
        setSubmitting(false);
        setSubmitted(true);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            goNext();
        }
    };

    if (submitted) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-xl flex flex-col gap-4"
            >
                <p className="text-mb-large-head sm:text-large-head font-normal leading-tight -tracking-[5%] text-accent">
                    заявка отправлена
                </p>
                <p className="text-mb-common sm:text-common text-primary/40 leading-tight">
                    свяжемся в ближайшее время
                </p>
            </motion.div>
        );
    }

    return (
        <form
            className="order-form w-full max-w-xl flex flex-col gap-10"
            onSubmit={handleSubmit(onSubmit)}
        >
            {/* Step counter */}
            <div className="flex items-center gap-3">
                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={step}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.2 }}
                        className="text-mb-common sm:text-common text-accent leading-none tabular-nums"
                    >
                        {isReview ? "—" : current.index}
                    </motion.span>
                </AnimatePresence>
                <span className="text-mb-common sm:text-common text-primary/20 leading-none">
                    / {String(TOTAL).padStart(2, "0")}
                </span>
            </div>

            {/* Question + Input */}
            <motion.div
                animate={{ height: contentHeight }}
                transition={reduceMotion ? { duration: 0 } : heightTransition}
                className="overflow-hidden"
            >
            <div ref={contentRef} className="relative">
            <AnimatePresence mode="popLayout" custom={direction} initial={false}>
                {!isReview ? (
                    <motion.div
                        key={step}
                        custom={direction}
                        variants={contentVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={contentTransition}
                        className="flex flex-col gap-6"
                    >
                        <p className="text-mb-large-head sm:text-large-head font-normal leading-tight -tracking-[5%] text-primary">
                            {current.question}
                            {current.optional && (
                                <span className="ml-3 text-mb-common sm:text-common text-primary/25 align-middle">
                                    необязательно
                                </span>
                            )}
                        </p>

                        <div className="flex flex-col gap-2">
                            <input
                                {...register(current.field)}
                                ref={(el) => {
                                    register(current.field).ref(el);
                                    inputRef.current = el;
                                }}
                                placeholder={current.placeholder}
                                onKeyDown={handleKeyDown}
                                autoComplete={current.field === "name" ? "name" : "off"}
                                autoCapitalize={current.field === "contact" ? "none" : undefined}
                                enterKeyHint="next"
                                className={cn(
                                    "w-full bg-transparent border-b border-primary/20",
                                    "text-mb-big sm:text-big text-primary font-normal leading-tight -tracking-[5%]",
                                    "placeholder:text-primary/15 max-sm:placeholder:text-primary/45 outline-none",
                                    // Меньше 16px iOS увеличивает страницу при фокусе.
                                    "max-sm:min-h-12 max-sm:text-[16px]",
                                    "py-3 transition-colors duration-200",
                                    "focus:border-primary/50",
                                    errors[current.field] && "border-red-400/40",
                                )}
                            />
                            <AnimatePresence>
                                {errors[current.field] && (
                                    <motion.span
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.18 }}
                                        className="text-mb-common sm:text-common text-red-400/60 leading-tight overflow-hidden"
                                    >
                                        {errors[current.field]?.message}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="review"
                        custom={direction}
                        variants={contentVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={contentTransition}
                        className="flex flex-col gap-8"
                    >
                        <p className="text-mb-large-head sm:text-large-head font-normal leading-tight -tracking-[5%] text-primary">
                            всё верно?
                        </p>
                        <div className="flex flex-col gap-5 border-l border-primary/15 pl-6">
                            {STEPS.map((s) => {
                                const val = values[s.field];
                                if (!val) return null;
                                return (
                                    <div key={s.field} className="flex flex-col gap-1">
                                        <span className="text-mb-common sm:text-common text-primary/25 leading-tight">
                                            {s.question}
                                        </span>
                                        <span className="text-mb-big sm:text-big text-primary font-normal leading-tight -tracking-[3%]">
                                            {val}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
            </div>
            </motion.div>

            {/* Navigation */}
            <LayoutGroup id="dialog-nav">
                <motion.div layout="position" className="flex items-center gap-6 flex-wrap">
                    {/* Back */}
                    <AnimatePresence mode="popLayout" initial={false}>
                        {step > 0 && (
                            <motion.button
                                key="back"
                                layout="position"
                                type="button"
                                onClick={goBack}
                                variants={navItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={navTransition}
                                className="tap text-mb-common sm:text-common text-primary/35 hover:text-primary/60 transition-colors duration-200 leading-tight underlined-text"
                            >
                                назад
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {/* Next / Submit — swaps in place */}
                    <AnimatePresence mode="popLayout" initial={false}>
                        {!isReview ? (
                            <motion.button
                                key="next"
                                layout="position"
                                type="button"
                                onClick={goNext}
                                variants={navItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={navTransition}
                                className="tap text-mb-big sm:text-big font-normal -tracking-[5%] leading-tight text-accent hover:opacity-60 transition-opacity duration-200"
                            >
                                далее →
                            </motion.button>
                        ) : (
                            <motion.button
                                key="submit"
                                layout="position"
                                type="submit"
                                disabled={submitting}
                                variants={navItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={navTransition}
                                className="tap text-mb-big sm:text-big font-normal -tracking-[5%] leading-tight text-accent hover:opacity-60 transition-opacity duration-200 disabled:opacity-30"
                            >
                                {submitting ? "отправляем..." : "отправить →"}
                            </motion.button>
                        )}
                    </AnimatePresence>

                    {/* Skip — only on optional step */}
                    <AnimatePresence mode="popLayout" initial={false}>
                        {!isReview && current?.optional && (
                            <motion.button
                                key="skip"
                                layout="position"
                                type="button"
                                onClick={skip}
                                variants={navItemVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={{ ...navTransition, delay: 0.06 }}
                                className="tap text-mb-common sm:text-common text-primary/25 hover:text-primary/45 transition-colors duration-200 leading-tight"
                            >
                                пропустить
                            </motion.button>
                        )}
                    </AnimatePresence>
                </motion.div>
            </LayoutGroup>
        </form>
    );
};
