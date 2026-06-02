type Props = { fields: Record<string, string> };

export function CardKatyushaPromo({ fields }: Props) {
    return (
        <div className="relative w-[520px] h-[295px] bg-[#0f0f0f] text-[#f0ede8] overflow-hidden font-sans select-none">
            {/* Угловые скобки */}
            {/* Top-left */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#f0ede8]" />
            {/* Top-right */}
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#f0ede8]" />
            {/* Bottom-left */}
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#f0ede8]" />
            {/* Bottom-right */}
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#f0ede8]" />

            {/* Логотип — огромный центрированный текст */}
            <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[90px] font-black leading-none tracking-[-0.03em] text-[#f0ede8]">
                    katyusha
                </span>
            </div>

            {/* Разделитель: "+ СТУДИЯ ДИЗАЙНА ————————————— MAGNITOGORSK → WORLDWIDE" */}
            <div className="absolute left-8 right-8 flex items-center gap-3" style={{ top: "62%" }}>
                <span className="text-[7px] uppercase tracking-[0.15em] whitespace-nowrap opacity-90">
                    + СТУДИЯ ДИЗАЙНА
                </span>
                <div className="flex-1 h-px bg-[#f0ede8] opacity-30" />
                <span className="text-[7px] uppercase tracking-[0.15em] whitespace-nowrap opacity-90">
                    MAGNITOGORSK → WORLDWIDE
                </span>
            </div>

            {/* Нижний левый: цитата */}
            <div className="absolute bottom-7 left-8 max-w-[55%]">
                <p className="text-[9px] font-bold leading-tight whitespace-pre-line">
                    {fields.tagline || "Россию умом не понять —\nдизайном можно."}
                </p>
            </div>

            {/* Нижний правый: EST */}
            <div className="absolute bottom-7 right-8">
                <span className="text-[7px] opacity-60 tracking-widest">EST. 2023 — ∞</span>
            </div>
        </div>
    );
}
