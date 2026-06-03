// Локальная реализация helpers @/shared/lib/arr для seed-скрипта,
// чтобы не тянуть весь UI-барель @katyusha/ui (React/CSS) в Node.
export const withId = <T extends object>(arr: T[]): Array<T & { id: number }> =>
  arr.map((item, index) => ({ ...item, id: index }));

const intoKeyable = <K extends string>(
  arr: string[],
  key: K,
): Array<Record<K, string>> =>
  arr.map((val) => ({ [key]: val }) as Record<K, string>);

export const paiTitled = (arr: string[]) => withId(intoKeyable(arr, "title"));
export const paiTexted = (arr: string[]) => withId(intoKeyable(arr, "text"));
