import { getPage } from "@/shared/api/pages";

export type Principle = { title: string; text: string };

export type AboutContent = {
  heroWords: string[];
  intro1: string;
  intro2: string;
  aboutP1: string;
  aboutP2: string;
  principles: Principle[];
  uikitBlurb: string;
};

/** Статический фолбэк = исходный контент страницы /about. */
const fallback: AboutContent = {
  heroWords: ["БУДУЩЕЕ", "НАЧИНАЕТСЯ", "С", "ФОРМЫ."],
  intro1:
    "«Катюша» — студия дизайна, работающая на стыке смысла и визуального языка. Мы создаём бренды, которые выдерживают время.",
  intro2: "Базируемся в Магнитогорске. Работаем Worldwide.",
  aboutP1:
    "Мы основаны на убеждении, что визуальный язык — это не украшение, а инструмент. Каждый проект начинается с вопроса: что стоит за этим брендом? Какую идею он несёт? Только поняв суть, мы переходим к форме.",
  aboutP2:
    "Студия была основана людьми, влюблёнными в движение и форму. За годы работы мы выработали собственный подход: строгость концепции, свобода исполнения, долговечность результата. Мы не гонимся за трендами — мы создаём решения, которые будут актуальны через десять лет.",
  principles: [
    {
      title: "Смысл",
      text: "Каждое визуальное решение несёт идею. Мы не делаем «красиво ради красоты» — мы ищем суть и строим вокруг неё.",
    },
    {
      title: "Система",
      text: "Бренд — это не логотип, это язык. Мы строим визуальные системы, которые работают в любом контексте и масштабе.",
    },
    {
      title: "Время",
      text: "Хороший дизайн живёт долго. Наши решения не устаревают вместе со следующим трендом — они создаются с расчётом на будущее.",
    },
    {
      title: "Контекст",
      text: "Мы базируемся в Магнитогорске, но работаем worldwide. Локальные корни, глобальный взгляд и понимание разных рынков.",
    },
  ],
  uikitBlurb:
    "У нас есть собственная дизайн-система и библиотека компонентов. Всё, что вы видите на этом сайте — результат нашего UI кита.",
};

const str = (v: unknown, fb: string): string =>
  typeof v === "string" && v ? v : fb;

const strArr = (v: unknown, fb: string[]): string[] =>
  Array.isArray(v) && v.length ? v.map(String) : fb;

function toPrinciples(v: unknown, fb: Principle[]): Principle[] {
  if (!Array.isArray(v) || v.length === 0) return fb;
  return v.map((raw) => {
    const o = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
    return { title: str(o.title, ""), text: str(o.text, "") };
  });
}

/** Контент /about из CRM (коллекция pages, slug=about), иначе статический фолбэк. */
export async function getAboutContent(): Promise<AboutContent> {
  const data = await getPage("about");
  if (!data) return fallback;
  return {
    heroWords: strArr(data.heroWords, fallback.heroWords),
    intro1: str(data.intro1, fallback.intro1),
    intro2: str(data.intro2, fallback.intro2),
    aboutP1: str(data.aboutP1, fallback.aboutP1),
    aboutP2: str(data.aboutP2, fallback.aboutP2),
    principles: toPrinciples(data.principles, fallback.principles),
    uikitBlurb: str(data.uikitBlurb, fallback.uikitBlurb),
  };
}
