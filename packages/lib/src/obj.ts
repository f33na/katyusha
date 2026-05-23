export type Key = string | number | symbol;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Obj<K extends Key = Key, V = any> = Record<K, V>;

export type DeepPartial<T> = T extends object
    ? { [P in keyof T]?: DeepPartial<T[P]> }
    : T;
