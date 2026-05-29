"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import { Page } from "@/widgets/page";
import {
    ExtraLargeHead,
    LargeHead,
    MediumHead,
    SmallHead,
    BigText,
    Text,
    SectionContainer,
    cn,
    Button,
    Badge,
    Avatar,
    Card,
    Table,
    Article,
    Nav,
    Menu,
    Accordion,
    Collapsible,
    Input,
    Textarea,
    Select,
    Checkbox,
    RadioGroup,
    Field,
    FieldLabel,
    FieldError,
    Toaster,
    toast,
} from "@/shared/ui";
import type { ComponentVariant } from "@/shared/ui";

// ─── helpers ──────────────────────────────────────────────────────────────────

const VARIANTS: ComponentVariant[] = ["classic", "secondary", "accent"];

const variantLabel: Record<ComponentVariant, string> = {
    classic: "Classic",
    secondary: "Secondary",
    accent: "Accent",
};

// Нейтральный фон для всех превью — компонент сам несёт свой цвет
const PreviewBlock = ({
    label,
    children,
    pad = true,
}: {
    label: string;
    children: React.ReactNode;
    pad?: boolean;
}) => (
    <div className="flex flex-col gap-3">
        <Text className="text-hint">{label}</Text>
        <div
            className={cn(
                "flex items-start justify-center min-h-20 border border-sub/10 bg-sub/5",
                pad && "p-6 sm:p-8",
            )}
        >
            {children}
        </div>
    </div>
);

const VariantGrid = ({ children }: { children: React.ReactNode }) => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">{children}</div>
);

// ─── sections data ────────────────────────────────────────────────────────────

const ACCORDION_ITEMS = [
    { title: "Что такое дизайн-система?", content: "Набор правил, компонентов и токенов для создания консистентных интерфейсов." },
    { title: "Зачем нужна библиотека?", content: "Ускоряет разработку, унифицирует визуальный язык и упрощает поддержку." },
    { title: "Как использовать компоненты?", content: "Импортируйте из @katyusha/ui и используйте как обычные React-компоненты." },
];

const TABLE_COLUMNS = [
    { key: "name" as const, label: "Компонент" },
    { key: "status" as const, label: "Статус" },
    { key: "version" as const, label: "Версия" },
];

const TABLE_ROWS = [
    { name: "Button", status: "Готов", version: "1.0" },
    { name: "Card", status: "Готов", version: "1.0" },
    { name: "Accordion", status: "Готов", version: "1.0" },
];

const NAV_ITEMS = [
    { label: "Главная", href: "#", active: true },
    { label: "Услуги", href: "#" },
    { label: "О студии", href: "#" },
    { label: "Контакты", href: "#" },
];

const SELECT_OPTIONS = [
    { value: "design", label: "Дизайн" },
    { value: "dev", label: "Разработка" },
    { value: "brand", label: "Брендинг" },
];

const MENU_ITEMS = [
    { label: "Редактировать", description: "Изменить параметры" },
    { label: "Дублировать", description: "Создать копию" },
    { label: "Удалить", description: "Необратимое действие", danger: true },
];

// ─── tabs ─────────────────────────────────────────────────────────────────────

type TabId =
    | "typography"
    | "button"
    | "badge"
    | "avatar"
    | "card"
    | "accordion"
    | "table"
    | "article"
    | "nav"
    | "menu"
    | "forms"
    | "toasts";

const TABS: { id: TabId; label: string }[] = [
    { id: "typography", label: "Типографика" },
    { id: "button", label: "Кнопки" },
    { id: "badge", label: "Бейджи" },
    { id: "avatar", label: "Аватар" },
    { id: "card", label: "Карточки" },
    { id: "accordion", label: "Аккордеон" },
    { id: "table", label: "Таблица" },
    { id: "article", label: "Статья" },
    { id: "nav", label: "Навигация" },
    { id: "menu", label: "Меню" },
    { id: "forms", label: "Формы" },
    { id: "toasts", label: "Тосты" },
];

// ─── forms tab ────────────────────────────────────────────────────────────────

const RADIO_OPTIONS = [
    { value: "design", label: "Дизайн" },
    { value: "dev", label: "Разработка" },
    { value: "brand", label: "Брендинг" },
];

const FormRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="flex flex-col sm:flex-row gap-3 sm:gap-8 sm:items-start border-b border-sub/10 pb-8">
        <Text className="text-hint sm:w-52 shrink-0 mt-1">{label}</Text>
        <div className="flex-1 max-w-sm">{children}</div>
    </div>
);

const FormsTab = () => {
    const [radioVal, setRadioVal] = useState("design");
    const [checked, setChecked] = useState(false);

    return (
        <div className="flex flex-col gap-8">
            <FormRow label="Input — default">
                <Field>
                    <FieldLabel htmlFor="demo-input">Имя</FieldLabel>
                    <Input id="demo-input" placeholder="Иван Петров" />
                </Field>
            </FormRow>

            <FormRow label="Input — error">
                <Field>
                    <FieldLabel htmlFor="demo-input-err">Email</FieldLabel>
                    <Input id="demo-input-err" error placeholder="email@example.com" defaultValue="неверный" />
                    <FieldError message="Введите корректный email" />
                </Field>
            </FormRow>

            <FormRow label="Input — disabled">
                <Field>
                    <FieldLabel htmlFor="demo-input-dis">Компания</FieldLabel>
                    <Input id="demo-input-dis" disabled placeholder="Недоступно" />
                </Field>
            </FormRow>

            <FormRow label="Textarea">
                <Field>
                    <FieldLabel htmlFor="demo-ta">Сообщение</FieldLabel>
                    <Textarea id="demo-ta" placeholder="Текст..." rows={4} />
                </Field>
            </FormRow>

            <FormRow label="Select">
                <Field>
                    <FieldLabel htmlFor="demo-sel">Услуга</FieldLabel>
                    <Select
                        id="demo-sel"
                        placeholder="Выберите услугу"
                        options={SELECT_OPTIONS}
                    />
                </Field>
            </FormRow>

            <FormRow label="Checkbox">
                <div className="flex flex-col gap-3">
                    <Checkbox
                        label="Согласен с условиями"
                        checked={checked}
                        onChange={(e) => setChecked(e.target.checked)}
                    />
                    <Checkbox label="Подписаться на рассылку" defaultChecked />
                    <Checkbox label="Недоступно" disabled />
                </div>
            </FormRow>

            <FormRow label="RadioGroup — vertical">
                <RadioGroup
                    name="demo-radio"
                    value={radioVal}
                    onChange={setRadioVal}
                    options={RADIO_OPTIONS}
                />
            </FormRow>

            <FormRow label="RadioGroup — horizontal">
                <RadioGroup
                    name="demo-radio-h"
                    value={radioVal}
                    onChange={setRadioVal}
                    options={RADIO_OPTIONS}
                    orientation="horizontal"
                />
            </FormRow>
        </div>
    );
};

// ─── toasts tab ───────────────────────────────────────────────────────────────

const TOAST_DEMOS: { label: string; action: () => void; variant: string }[] = [
    { label: "Default", variant: "secondary", action: () => toast("Действие выполнено") },
    {
        label: "Success",
        variant: "accent",
        action: () => toast.success("Успешно сохранено", { description: "Изменения применены" }),
    },
    {
        label: "Error",
        variant: "secondary",
        action: () => toast.error("Ошибка", { description: "Не удалось выполнить запрос" }),
    },
    {
        label: "Warning",
        variant: "secondary",
        action: () => toast.warning("Внимание", { description: "Это действие необратимо" }),
    },
    {
        label: "Info",
        variant: "secondary",
        action: () => toast.info("Обновление доступно", { description: "Перезагрузите страницу" }),
    },
    {
        label: "Promise",
        variant: "secondary",
        action: () =>
            toast.promise(new Promise((res) => setTimeout(res, 2000)), {
                loading: "Загрузка...",
                success: "Данные получены",
                error: "Ошибка загрузки",
            }),
    },
];

const ToastsTab = () => (
    <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
            <Text className="text-hint">Варианты</Text>
            <div className="flex flex-wrap gap-3">
                {TOAST_DEMOS.map(({ label, action, variant }) => (
                    <Button
                        key={label}
                        variant={variant as "secondary" | "accent"}
                        size="sm"
                        onClick={action}
                    >
                        {label}
                    </Button>
                ))}
            </div>
        </div>
        <div className="border border-sub/10 p-6 bg-sub/5 flex flex-col gap-3 max-w-sm">
            <Text className="text-xs uppercase tracking-widest text-hint">Пример тоста</Text>
            <div className="border border-sub/15 border-l-2 border-l-accent px-5 py-4 bg-primary flex flex-col gap-0.5">
                <Text className="text-common text-sub leading-tight">Успешно сохранено</Text>
                <Text className="text-mb-common sm:text-common text-sub/50">Изменения применены</Text>
            </div>
            <div className="border border-sub/15 border-l-2 border-l-red-500 px-5 py-4 bg-primary flex flex-col gap-0.5">
                <Text className="text-common text-sub leading-tight">Ошибка</Text>
                <Text className="text-mb-common sm:text-common text-sub/50">Не удалось выполнить запрос</Text>
            </div>
        </div>
    </div>
);

// ─── tab content ──────────────────────────────────────────────────────────────

const TabContent = ({ tab }: { tab: TabId }) => {
    switch (tab) {
        case "typography":
            return (
                <div className="flex flex-col gap-8 sm:gap-12">
                    {[
                        { label: "ExtraLargeHead", el: <ExtraLargeHead tag="h2">Заголовок XL</ExtraLargeHead> },
                        { label: "LargeHead", el: <LargeHead tag="h2">Заголовок L</LargeHead> },
                        { label: "MediumHead", el: <MediumHead tag="h2">Заголовок M</MediumHead> },
                        { label: "SmallHead", el: <SmallHead tag="h2">Заголовок S</SmallHead> },
                        { label: "BigText", el: <BigText>Крупный текст</BigText> },
                        { label: "Text", el: <Text>Основной текст. 18px desktop.</Text> },
                    ].map(({ label, el }) => (
                        <div key={label} className="flex flex-col sm:flex-row gap-3 sm:gap-8 sm:items-baseline border-b border-sub/10 pb-8">
                            <Text className="text-hint sm:w-48 shrink-0">{label}</Text>
                            <div>{el}</div>
                        </div>
                    ))}
                </div>
            );

        case "button":
            return (
                <div className="flex flex-col gap-8">
                    <VariantGrid>
                        {VARIANTS.map((v) => (
                            <PreviewBlock key={v} label={variantLabel[v]}>
                                <Button variant={v}>Кнопка</Button>
                            </PreviewBlock>
                        ))}
                    </VariantGrid>
                    <VariantGrid>
                        {VARIANTS.map((v) => (
                            <PreviewBlock key={v} label={`${variantLabel[v]} — sm / lg`}>
                                <div className="flex flex-col items-center gap-3">
                                    <Button variant={v} size="sm">Маленькая</Button>
                                    <Button variant={v} size="lg">Большая</Button>
                                </div>
                            </PreviewBlock>
                        ))}
                    </VariantGrid>
                </div>
            );

        case "badge":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]}>
                            <div className="flex flex-wrap gap-2 justify-center">
                                <Badge variant={v}>Дизайн</Badge>
                                <Badge variant={v}>Разработка</Badge>
                                <Badge variant={v}>Бренд</Badge>
                            </div>
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "avatar":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]}>
                            <div className="flex items-center gap-4">
                                <Avatar variant={v} initials="КА" size="sm" />
                                <Avatar variant={v} initials="КА" size="md" />
                                <Avatar variant={v} initials="КА" size="lg" />
                            </div>
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "card":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                            <Card
                                variant={v}
                                title="Название карточки"
                                description="Краткое описание содержимого"
                                className="w-full"
                                footer={<p>Футер карточки</p>}
                            >
                                <p className="text-mb-common sm:text-common opacity-70">
                                    Основной контент карточки. Может быть любым.
                                </p>
                            </Card>
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "accordion":
            return (
                <div className="flex flex-col gap-10">
                    <div className="flex flex-col gap-3">
                        <Text className="text-hint font-bold">Accordion — multi-item</Text>
                        <VariantGrid>
                            {VARIANTS.map((v) => (
                                <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                                    <Accordion variant={v} items={ACCORDION_ITEMS} className="w-full" />
                                </PreviewBlock>
                            ))}
                        </VariantGrid>
                    </div>
                    <div className="flex flex-col gap-3">
                        <Text className="text-hint font-bold">Collapsible — single-item</Text>
                        <VariantGrid>
                            {VARIANTS.map((v) => (
                                <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                                    <Collapsible
                                        variant={v}
                                        title="Дополнительная информация"
                                        className="w-full"
                                    >
                                        <p>Скрытый контент, который раскрывается по клику на заголовок.</p>
                                    </Collapsible>
                                </PreviewBlock>
                            ))}
                        </VariantGrid>
                    </div>
                </div>
            );

        case "table":
            return (
                <div className="flex flex-col gap-8">
                    {VARIANTS.map((v) => (
                        <div key={v} className="flex flex-col gap-3">
                            <Text className="text-hint">{variantLabel[v]}</Text>
                            <Table variant={v} columns={TABLE_COLUMNS} rows={TABLE_ROWS} />
                        </div>
                    ))}
                </div>
            );

        case "article":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                            <Article
                                variant={v}
                                title="Визуальный язык бренда"
                                meta="24 мая 2026"
                                excerpt="Каждое визуальное решение несёт идею."
                                className="w-full"
                            >
                                <p>Мы строим визуальные системы, которые работают в любом контексте.</p>
                            </Article>
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "nav":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                            <Nav variant={v} items={NAV_ITEMS} className="w-full" />
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "menu":
            return (
                <VariantGrid>
                    {VARIANTS.map((v) => (
                        <PreviewBlock key={v} label={variantLabel[v]} pad={false}>
                            <Menu variant={v} items={MENU_ITEMS} className="w-full" />
                        </PreviewBlock>
                    ))}
                </VariantGrid>
            );

        case "forms":
            return <FormsTab />;

        case "toasts":
            return <ToastsTab />;

        default:
            return null;
    }
};

// ─── page ─────────────────────────────────────────────────────────────────────

export const UikitPage = () => {
    const [activeTab, setActiveTab] = useState<TabId>("typography");

    return (
        <Page className="pb-7.5 sm:pb-20">
            <Toaster />
            {/* Header */}
            <section className="w-full pt-20 sm:pt-40 pb-10 sm:pb-16 border-b border-sub/10">
                <SectionContainer className="gap-5 sm:gap-8">
                    <ExtraLargeHead tag="h1">KATYUSHA UI KIT</ExtraLargeHead>
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 hidden md:block" />
                        <Text className="flex-1 text-hint">
                            Внутренняя библиотека компонентов студии. Три варианта каждого
                            компонента: classic, secondary и accent.
                        </Text>
                        <Text className="flex-1 text-hint">
                            Пакет <span className="text-sub">@katyusha/ui</span> — основа всех
                            интерфейсов экосистемы Катюши.
                        </Text>
                    </div>
                </SectionContainer>
            </section>

            {/* Sticky tab nav */}
            <div className="sticky top-12 sm:top-20 z-40 bg-primary border-b border-sub/10">
                <SectionContainer>
                    <div className="flex overflow-x-auto no-scrollbar -mx-3 sm:mx-0 px-3 sm:px-0">
                        {TABS.map(({ id, label }) => (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={cn(
                                    "shrink-0 px-4 sm:px-5 py-3 sm:py-4 text-mb-common sm:text-common font-normal leading-tight -tracking-[5%] border-b-2 transition-colors duration-150",
                                    activeTab === id
                                        ? "border-sub text-sub"
                                        : "border-transparent text-hint hover:text-sub",
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </SectionContainer>
            </div>

            {/* Content */}
            <SectionContainer className="py-10 sm:py-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                    >
                        <TabContent tab={activeTab} />
                    </motion.div>
                </AnimatePresence>
            </SectionContainer>
        </Page>
    );
};
