import type { Key } from "@katyusha/lib";

export type WithTitle<T extends object[]> = Array<
    T[number] & { title: string }
>;
export type WithText<T extends object[]> = Array<T[number] & { text: string }>;
export type WithId<T extends object[]> = Array<T[number] & { id: number }>;
export const withId = <T extends object>(arr: T[]): WithId<T[]> =>
    arr.map((item, index) => ({ ...item, id: index }));

export type IntoKeyable<T extends unknown[], K extends Key> = Array<
    Record<K, T[number]>
>;
export const intoKeyable = <T extends unknown[], K extends Key>(
    arr: T,
    key: K
): IntoKeyable<T, K> => arr.map(val => ({ [key]: val })) as IntoKeyable<T, K>;

export type PaiTitledArr = WithId<IntoKeyable<string[], "title">>;
export const paiTitled = (arr: string[]) => withId(intoKeyable(arr, "title"));
export type PaiTextedArr = WithId<IntoKeyable<string[], "text">>;
export const paiTexted = (arr: string[]) => withId(intoKeyable(arr, "text"));
