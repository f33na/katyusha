import type { DeepPartial } from "./obj";

export const typeGuard =
    <T, R = T, A = T>(exp: boolean | ((arg?: DeepPartial<A>) => boolean)) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (unk: any): unk is R =>
        typeof exp === "function" ? exp(unk) : exp;
