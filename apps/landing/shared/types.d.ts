type Key = string | number | symbol;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Obj<K extends Key = Key, V = any> = Record<K, V>;

type DeepPartial<T> = T extends object
    ? {
          [P in keyof T]?: DeepPartial<T[P]>;
      }
    : T;

type ExtractRouteParam<Segment extends string> =
  Segment extends `[...${infer Name}]` ? { [K in Name]: string[] } :
  Segment extends `[${infer Name}]` ? { [K in Name]: string } :
  Record<never, never>;

type ExtractRouteParams<T extends string> =
  T extends `${string}/${infer Segment}/${infer Rest}`
    ? ExtractRouteParam<Segment> & ExtractRouteParams<`/${Rest}`>
    : T extends `${string}/${infer LastSegment}`
      ? ExtractRouteParam<LastSegment>
      : Record<never, never>;

type RouteContext<T extends string = string> = {
    params: Promise<ExtractRouteParams<T>>;
};

