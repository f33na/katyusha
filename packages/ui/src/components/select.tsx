"use client";

import {
    useState,
    useRef,
    useEffect,
    useCallback,
    KeyboardEvent,
    forwardRef,
    useImperativeHandle,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "../utils/cn";

export type SelectOption = {
    value: string;
    label: string;
    disabled?: boolean;
};

export type SelectProps = {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onChange?: (value: string) => void;
    onBlur?: () => void;
    placeholder?: string;
    error?: boolean;
    disabled?: boolean;
    id?: string;
    name?: string;
    className?: string;
};

export type SelectHandle = {
    focus: () => void;
    blur: () => void;
};

export const Select = forwardRef<SelectHandle, SelectProps>(
    (
        {
            options,
            value: valueProp,
            defaultValue = "",
            onChange,
            onBlur,
            placeholder = "Выберите...",
            error,
            disabled,
            id,
            className,
        },
        ref,
    ) => {
        const isControlled = valueProp !== undefined;
        const [internalValue, setInternalValue] = useState(defaultValue);
        const value = isControlled ? valueProp : internalValue;

        const [open, setOpen] = useState(false);
        const [highlighted, setHighlighted] = useState(-1);

        const triggerRef = useRef<HTMLButtonElement>(null);
        const containerRef = useRef<HTMLDivElement>(null);

        useImperativeHandle(ref, () => ({
            focus: () => triggerRef.current?.focus(),
            blur: () => triggerRef.current?.blur(),
        }));

        const selected = options.find((o) => o.value === value);

        const close = useCallback(() => {
            setOpen(false);
            setHighlighted(-1);
        }, []);

        const openDropdown = useCallback(() => {
            if (disabled) return;
            const idx = options.findIndex((o) => o.value === value);
            setHighlighted(idx >= 0 ? idx : 0);
            setOpen(true);
        }, [disabled, options, value]);

        const handleSelect = useCallback(
            (option: SelectOption) => {
                if (option.disabled) return;
                if (!isControlled) setInternalValue(option.value);
                onChange?.(option.value);
                close();
                triggerRef.current?.focus();
            },
            [isControlled, onChange, close],
        );

        // Click outside
        useEffect(() => {
            if (!open) return;
            const handler = (e: MouseEvent) => {
                if (!containerRef.current?.contains(e.target as Node)) {
                    close();
                    onBlur?.();
                }
            };
            document.addEventListener("mousedown", handler);
            return () => document.removeEventListener("mousedown", handler);
        }, [open, close, onBlur]);

        const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
            if (disabled) return;
            switch (e.key) {
                case "Enter":
                case " ":
                    e.preventDefault();
                    if (open && highlighted >= 0) {
                        handleSelect(options[highlighted]);
                    } else {
                        openDropdown();
                    }
                    break;
                case "ArrowDown":
                    e.preventDefault();
                    if (!open) {
                        openDropdown();
                    } else {
                        setHighlighted((h) => {
                            let next = h + 1;
                            while (next < options.length && options[next]?.disabled) next++;
                            return next < options.length ? next : h;
                        });
                    }
                    break;
                case "ArrowUp":
                    e.preventDefault();
                    if (!open) {
                        openDropdown();
                    } else {
                        setHighlighted((h) => {
                            let prev = h - 1;
                            while (prev >= 0 && options[prev]?.disabled) prev--;
                            return prev >= 0 ? prev : h;
                        });
                    }
                    break;
                case "Escape":
                    close();
                    break;
                case "Tab":
                    close();
                    onBlur?.();
                    break;
            }
        };

        return (
            <div ref={containerRef} className={cn("relative", className)}>
                {/* Trigger */}
                <button
                    ref={triggerRef}
                    type="button"
                    id={id}
                    disabled={disabled}
                    aria-haspopup="listbox"
                    aria-expanded={open}
                    onClick={() => (open ? close() : openDropdown())}
                    onKeyDown={handleKeyDown}
                    onBlur={(e) => {
                        if (!containerRef.current?.contains(e.relatedTarget as Node)) {
                            onBlur?.();
                        }
                    }}
                    className={cn(
                        "w-full px-4 py-3 text-common bg-transparent border border-sub/30",
                        "flex items-center justify-between gap-4 cursor-pointer text-left",
                        "outline-none transition-colors duration-200",
                        "focus-visible:border-sub/70",
                        error && "border-red-500/60 focus-visible:border-red-500",
                        disabled && "opacity-50 cursor-not-allowed",
                        open && "border-sub/70",
                    )}
                >
                    <span
                        className={cn(
                            "leading-tight -tracking-[3%] truncate",
                            selected ? "text-sub" : "text-sub/35",
                        )}
                    >
                        {selected ? selected.label : placeholder}
                    </span>
                    <motion.span
                        animate={{ rotate: open ? 180 : 0 }}
                        transition={{ duration: 0.18, ease: "easeInOut" }}
                        className="shrink-0 text-sub/35 text-[10px] leading-none"
                    >
                        ▾
                    </motion.span>
                </button>

                {/* Dropdown */}
                <AnimatePresence>
                    {open && (
                        <motion.ul
                            role="listbox"
                            initial={{ opacity: 0, y: -6, scaleY: 0.96 }}
                            animate={{ opacity: 1, y: 0, scaleY: 1 }}
                            exit={{ opacity: 0, y: -6, scaleY: 0.96 }}
                            transition={{ duration: 0.14, ease: "easeOut" }}
                            style={{ transformOrigin: "top" }}
                            className={cn(
                                "absolute top-full left-0 right-0 z-50 mt-1",
                                "border border-sub/15 bg-primary",
                                "flex flex-col py-1 max-h-60 overflow-y-auto",
                                "shadow-[0_8px_32px_-8px_rgba(0,0,0,0.14)]",
                            )}
                        >
                            {options.map((option, i) => {
                                const isSelected = option.value === value;
                                const isHighlighted = highlighted === i;

                                return (
                                    <li
                                        key={option.value}
                                        role="option"
                                        aria-selected={isSelected}
                                        aria-disabled={option.disabled}
                                        onMouseEnter={() => !option.disabled && setHighlighted(i)}
                                        onMouseLeave={() => setHighlighted(-1)}
                                        onClick={() => handleSelect(option)}
                                        className={cn(
                                            "flex items-center justify-between px-4 py-2.5",
                                            "text-mb-common sm:text-common leading-tight -tracking-[3%]",
                                            "transition-colors duration-100 select-none",
                                            option.disabled
                                                ? "text-sub/30 cursor-not-allowed"
                                                : "cursor-pointer",
                                            isSelected ? "text-accent" : "text-sub",
                                            isHighlighted && !option.disabled && "bg-sub/5",
                                        )}
                                    >
                                        <span>{option.label}</span>
                                        {isSelected && (
                                            <span className="text-accent text-[10px] leading-none shrink-0 ml-3">
                                                ✓
                                            </span>
                                        )}
                                    </li>
                                );
                            })}
                        </motion.ul>
                    )}
                </AnimatePresence>
            </div>
        );
    },
);

Select.displayName = "Select";
