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

export type RouteContext<T extends string = string> = {
    params: Promise<ExtractRouteParams<T>>;
};
