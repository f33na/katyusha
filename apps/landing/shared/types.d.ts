type Key = string | number | symbol;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Obj<K extends Key = Key, V = any> = Record<K, V>;

type DeepPartial<T> = T extends object
    ? {
          [P in keyof T]?: DeepPartial<T[P]>;
      }
    : T;

