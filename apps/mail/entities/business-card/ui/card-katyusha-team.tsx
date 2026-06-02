type Props = { fields: Record<string, string> };

export function CardKatyushaTeam({ fields }: Props) {
    return (
        <div className="relative w-[560px] h-[315px] bg-[#111111] text-[#f0ede8] overflow-hidden font-sans select-none flex flex-col">
            {/* KATYUSHA.TEAM — правый верхний */}
            <div className="absolute top-5 right-6">
                <span className="text-[8px] uppercase tracking-[0.18em] opacity-70">KATYUSHA.TEAM</span>
            </div>

            {/* Основной контент — верхние 75% */}
            <div className="flex flex-col gap-3 px-8 pt-12 pb-4">
                {/* Главная строка */}
                <div className="text-[22px] font-black leading-tight tracking-[-0.02em]">
                    <span>визуал. движение. </span>
                    <span className="text-[#555555]">цифровая</span>
                    <span> среда.</span>
                </div>

                {/* Теги */}
                <div className="flex items-center gap-2 flex-wrap">
                    {["GFX", "SOUND", "ВЕБ", "DEVELOP", "2D", "VFX", "3D"].map((tag) => (
                        <span
                            key={tag}
                            className="px-3 py-0.5 text-[8px] uppercase tracking-widest border border-[#f0ede8]/40 rounded-full"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Нижняя часть: разделитель + три колонки */}
            <div className="mt-auto px-8 pb-5">
                <div className="h-px bg-[#f0ede8]/15 mb-4" />
                <div className="grid grid-cols-3 gap-4">
                    {/* TELEGRAM */}
                    <div>
                        <p className="text-[7px] uppercase tracking-[0.15em] opacity-50 mb-1.5">TELEGRAM</p>
                        <p className="text-[9px] leading-snug">{fields.telegram1 || "@oggri4"}</p>
                        {fields.telegram2 && (
                            <p className="text-[9px] leading-snug">{fields.telegram2}</p>
                        )}
                    </div>
                    {/* MAIL */}
                    <div>
                        <p className="text-[7px] uppercase tracking-[0.15em] opacity-50 mb-1.5">MAIL</p>
                        <p className="text-[9px] leading-snug">{fields.email || "googlrct@gmail.com"}</p>
                    </div>
                    {/* SOCIAL */}
                    <div className="text-right">
                        <p className="text-[7px] uppercase tracking-[0.15em] opacity-50 mb-1.5">SOCIAL</p>
                        {fields.social1 && (
                            <p className="text-[9px] leading-snug">{fields.social1}</p>
                        )}
                        {fields.social2 && (
                            <p className="text-[9px] leading-snug">{fields.social2}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
