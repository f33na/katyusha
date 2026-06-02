"use client";

import { FormEvent, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button, Input, cn } from "@/shared/ui";
import {
    REGISTER_BITS,
    byteToChar,
    decodeOpcode,
    initRegisters,
    isBitOn,
    isRegisterMatched,
    runCommands,
} from "../lib/mar";
import { MarShell } from "./mar-shell";

type MachineBoardProps = {
    /** Искомое слово (MAR_MATCH). */
    target: string;
    user: string;
    password: string;
    /** Программа опкодов из адресной строки — она и есть состояние машины. */
    commands: number[];
};

// Биты сверху вниз: старший (7) → младший (0).
const BIT_ORDER = Array.from({ length: REGISTER_BITS }, (_, i) => REGISTER_BITS - 1 - i);
// Таблица для подсказки: латиница a–z.
const ALPHABET = Array.from({ length: 26 }, (_, i) => 97 + i);

export const MachineBoard = ({ target, user, password, commands }: MachineBoardProps) => {
    const router = useRouter();
    const reduce = useReducedMotion();
    const [pending, startNav] = useTransition();
    const [draft, setDraft] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [showHelp, setShowHelp] = useState(false);

    const len = target.length;
    const start = initRegisters(len);
    const registers = runCommands(start, commands, len);
    const matchedCount = registers.filter((value, index) =>
        isRegisterMatched(value, target, index)
    ).length;

    // Адрес = программа. Каждый опкод — сегмент пути.
    const base = `/mar/${encodeURIComponent(user)}/${encodeURIComponent(password)}`;
    const pathFor = (cmds: number[]) => (cmds.length ? `${base}/${cmds.join("/")}` : base);
    const go = (cmds: number[]) => startNav(() => router.push(pathFor(cmds)));

    const parse = (raw: string) => raw.split(/[\s,]+/).filter(Boolean).map(Number);

    // Ввод опкода → шаг вперёд по адресу.
    const run = (event: FormEvent) => {
        event.preventDefault();
        if (pending) return;
        const ops = parse(draft);
        if (!ops.length) return;
        if (ops.some(n => !Number.isInteger(n) || n < 0)) {
            setError("Апкод — целое число ≥ 0.");
            return;
        }
        setError(null);
        setDraft("");
        go([...commands, ...ops]);
    };

    const undo = () => {
        if (pending || !commands.length) return;
        go(commands.slice(0, -1));
    };

    const reset = () => {
        if (pending) return;
        go([]);
    };

    // Откат к состоянию до опкода k (убирает его и все следующие).
    const rewind = (k: number) => {
        if (pending) return;
        go(commands.slice(0, k));
    };

    // Предпросмотр набираемых опкодов.
    const previewOps = parse(draft).filter(n => Number.isInteger(n) && n >= 0);
    const previewCells = new Set(previewOps.map(op => decodeOpcode(op, len).cell));
    const single = previewOps.length === 1 ? decodeOpcode(previewOps[0], len) : null;

    return (
        <MarShell className={cn(pending && "opacity-80 transition-opacity")}>
            <motion.div
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0.2 : 0.6, ease: "easeOut" }}
                className="w-full max-w-5xl flex flex-col items-center gap-9"
            >
                <header className="flex flex-col items-center gap-3 text-center">
                    <span className="text-[var(--mar-wine)] text-common -tracking-[5%]">
                        03 — машина
                    </span>
                    <p className="text-[var(--mar-cream)]/70 text-common -tracking-[5%] max-w-md leading-snug">
                        Пиши апкоды — машина переворачивает биты. Каждый апкод —
                        шаг по адресу; убрать — назад.
                    </p>

                    <button
                        type="button"
                        onClick={() => setShowHelp(prev => !prev)}
                        aria-expanded={showHelp}
                        className="text-[var(--mar-cream)]/45 text-common -tracking-[5%] underline decoration-[var(--mar-wine)] underline-offset-4 hover:text-[var(--mar-cream)]/80 transition-colors"
                    >
                        {showHelp ? "свернуть" : "как это работает? · таблица UTF"}
                    </button>

                    <AnimatePresence initial={false}>
                        {showHelp && (
                            <motion.div
                                initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                                transition={{ duration: reduce ? 0.2 : 0.4, ease: "easeOut" }}
                                className="overflow-hidden"
                            >
                                <div className="max-w-lg mt-2 flex flex-col gap-4 text-start border border-[var(--mar-cream)]/12 p-5">
                                    <ol className="flex flex-col gap-2.5 text-[var(--mar-cream)]/65 text-common -tracking-[5%] leading-snug">
                                        <li>
                                            <span className="text-[var(--mar-wine)]">01.</span>{" "}
                                            Слово — это байты, по одному на столбец.
                                            Байт — 8 битов; код байта даёт букву
                                            (см. таблицу ниже).
                                        </li>
                                        <li>
                                            <span className="text-[var(--mar-wine)]">02.</span>{" "}
                                            У каждой ячейки свой апкод — число на
                                            ней (регистр × 8 + бит).
                                        </li>
                                        <li>
                                            <span className="text-[var(--mar-wine)]">03.</span>{" "}
                                            Ввёл апкод — машина перевернула бит
                                            (XOR), адрес шагнул вперёд. «Убрать
                                            апкод» или Назад — шаг обратно.
                                        </li>
                                        <li>
                                            <span className="text-[var(--mar-wine)]">04.</span>{" "}
                                            Обводка помогает: <span className="text-[var(--mar-wine)]">бордовый пунктир</span> — бит надо
                                            поставить, <span className="text-[var(--mar-cream)]">светлый пунктир</span> — убрать.
                                        </li>
                                    </ol>

                                    {/* Легенда */}
                                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-[var(--mar-cream)]/55 text-[11px]">
                                        <span className="flex items-center gap-2">
                                            <span className="w-5 h-3.5 border border-dashed border-[var(--mar-wine)]/80" />
                                            поставить
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <span className="w-5 h-3.5 bg-[var(--mar-wine)] outline outline-1 outline-dashed outline-[var(--mar-cream)]/80" />
                                            убрать
                                        </span>
                                    </div>

                                    {/* Таблица UTF/ASCII (a–z) */}
                                    <div className="flex flex-col gap-2">
                                        <span className="text-[var(--mar-cream)]/45 text-[11px] -tracking-[5%]">
                                            таблица UTF-8 · символ · код · биты (7…0)
                                        </span>
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-1">
                                            {ALPHABET.map(code => (
                                                <div
                                                    key={code}
                                                    className="flex items-center gap-2 text-[11px] tabular-nums"
                                                >
                                                    <span className="w-3 text-[var(--mar-cream)]">
                                                        {String.fromCharCode(code)}
                                                    </span>
                                                    <span className="w-7 text-right text-[var(--mar-cream)]/40">
                                                        {code}
                                                    </span>
                                                    <span className="text-[var(--mar-cream)]/55">
                                                        {code.toString(2).padStart(8, "0")}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className="flex items-baseline gap-3 mt-2">
                        <span className="text-[var(--mar-cream)]/30 text-medium-head -tracking-[5%] line-through decoration-1">
                            {start.map(byteToChar).join("")}
                        </span>
                        <span className="text-[var(--mar-wine)]">→</span>
                        <span className="text-[var(--mar-wine)] text-medium-head -tracking-[5%]">
                            {target}
                        </span>
                    </div>
                </header>

                {/* Сетка регистров — ячейки подписаны своими апкодами */}
                <div className="w-full overflow-x-auto no-scrollbar">
                    <div className="flex gap-2 sm:gap-3 justify-start sm:justify-center min-w-min px-1">
                        {registers.map((value, registerIndex) => {
                            const ok = isRegisterMatched(value, target, registerIndex);
                            const targetCode = target.charCodeAt(registerIndex);
                            return (
                                <div
                                    key={registerIndex}
                                    className="flex flex-col items-center gap-2"
                                >
                                    {/* Текущий символ */}
                                    <div
                                        className={cn(
                                            "w-10 sm:w-12 h-11 sm:h-13 center-gor text-medium-head -tracking-[5%] border transition-colors duration-200",
                                            ok
                                                ? "text-[var(--mar-cream)] border-[var(--mar-wine)] bg-[var(--mar-wine)]/20"
                                                : "text-[var(--mar-cream)]/80 border-[var(--mar-cream)]/15"
                                        )}
                                    >
                                        {byteToChar(value)}
                                    </div>

                                    {/* Биты — апкод на ячейке, обводка указывает действие */}
                                    <div className="flex flex-col gap-1">
                                        {BIT_ORDER.map(bitIndex => {
                                            const currentOn = isBitOn(value, bitIndex);
                                            const targetOn = ((targetCode >> bitIndex) & 1) === 1;
                                            const cell = registerIndex * REGISTER_BITS + bitIndex;
                                            const needsSet = !currentOn && targetOn;
                                            const needsUnset = currentOn && !targetOn;
                                            const previewing = previewCells.has(cell);
                                            return (
                                                <div
                                                    key={bitIndex}
                                                    title={`апкод ${cell}`}
                                                    className={cn(
                                                        "w-10 sm:w-12 h-5 sm:h-6 center-gor text-[10px] sm:text-[11px] border transition-all duration-150 select-none tabular-nums",
                                                        currentOn
                                                            ? "bg-[var(--mar-wine)] border-[var(--mar-wine)] text-[var(--mar-cream)]/75"
                                                            : "bg-transparent border-[var(--mar-cream)]/12 text-[var(--mar-cream)]/35",
                                                        needsSet &&
                                                            "border-dashed border-[var(--mar-wine)]/80 text-[var(--mar-wine)]",
                                                        needsUnset &&
                                                            "outline outline-1 outline-dashed outline-[var(--mar-cream)]/80",
                                                        previewing &&
                                                            "ring-2 ring-[var(--mar-cream)]/70"
                                                    )}
                                                >
                                                    {cell}
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Цель столбца */}
                                    <span
                                        className={cn(
                                            "text-common -tracking-[5%] transition-colors",
                                            ok
                                                ? "text-[var(--mar-wine)]"
                                                : "text-[var(--mar-cream)]/25"
                                        )}
                                    >
                                        {target[registerIndex]}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Прогресс */}
                <div className="flex flex-col items-center gap-2">
                    <div className="flex items-center gap-1.5">
                        {registers.map((value, index) => (
                            <span
                                key={index}
                                className={cn(
                                    "text-common transition-colors duration-300",
                                    isRegisterMatched(value, target, index)
                                        ? "text-[var(--mar-wine)]"
                                        : "text-[var(--mar-cream)]/15"
                                )}
                            >
                                ♥
                            </span>
                        ))}
                    </div>
                    <span className="text-[var(--mar-cream)]/35 text-common -tracking-[5%]">
                        {matchedCount} / {len} · ходов: {commands.length}
                    </span>
                </div>

                {/* Консоль опкодов */}
                <div className="w-full max-w-xl flex flex-col items-center gap-4">
                    <div className="min-h-5 text-center text-common -tracking-[5%]">
                        {error ? (
                            <span className="text-[var(--mar-wine)]">{error}</span>
                        ) : single ? (
                            <span className="text-[var(--mar-cream)]/65">
                                апкод {previewOps[0]} → регистр {single.registerIndex} · бит{" "}
                                {single.bitIndex} · XOR
                            </span>
                        ) : previewOps.length > 1 ? (
                            <span className="text-[var(--mar-cream)]/45">
                                {previewOps.length} апкодов наготове
                            </span>
                        ) : (
                            <span className="text-[var(--mar-cream)]/30">
                                введи апкод (число на ячейке) и выполни
                            </span>
                        )}
                    </div>

                    <form onSubmit={run} className="w-full flex gap-3">
                        <Input
                            autoFocus
                            value={draft}
                            disabled={pending}
                            inputMode="numeric"
                            placeholder="напр. 21  или  21 5 30"
                            onChange={event => {
                                setDraft(event.target.value);
                                setError(null);
                            }}
                            autoComplete="off"
                            spellCheck={false}
                            style={{
                                color: "var(--mar-cream)",
                                caretColor: "var(--mar-wine)",
                            }}
                            className={cn(
                                "bg-transparent text-big py-3 text-center tracking-wide",
                                "border-[var(--mar-cream)]/20 placeholder:text-[var(--mar-cream)]/30",
                                "focus:border-[var(--mar-wine)]",
                                error && "border-[var(--mar-wine)]"
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={pending || !draft.trim()}
                            className={cn(
                                "shrink-0 bg-[var(--mar-wine)] border-[var(--mar-wine)] text-[var(--mar-cream)]!",
                                "hover:opacity-85 hover:bg-[var(--mar-wine)] hover:text-[var(--mar-cream)]!",
                                "disabled:opacity-40"
                            )}
                        >
                            выполнить
                        </Button>
                    </form>

                    {/* Лента программы — клик по апкоду откатывает к нему */}
                    {commands.length > 0 && (
                        <div className="w-full flex flex-wrap gap-1.5 justify-center max-h-24 overflow-y-auto no-scrollbar">
                            {commands.map((op, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => rewind(index)}
                                    disabled={pending}
                                    title="откатиться сюда"
                                    className="px-2 py-0.5 text-[11px] tabular-nums text-[var(--mar-cream)]/55 border border-[var(--mar-cream)]/12 hover:border-[var(--mar-wine)] hover:text-[var(--mar-cream)] transition-colors disabled:opacity-40"
                                >
                                    {op}
                                </button>
                            ))}
                        </div>
                    )}

                    {commands.length > 0 && (
                        <div className="flex items-center gap-6 text-common -tracking-[5%]">
                            <button
                                type="button"
                                onClick={undo}
                                disabled={pending}
                                className="text-[var(--mar-cream)]/45 hover:text-[var(--mar-cream)]/80 transition-colors disabled:opacity-40"
                            >
                                убрать апкод
                            </button>
                            <button
                                type="button"
                                onClick={reset}
                                disabled={pending}
                                className="text-[var(--mar-cream)]/45 hover:text-[var(--mar-cream)]/80 transition-colors disabled:opacity-40"
                            >
                                сбросить
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </MarShell>
    );
};
