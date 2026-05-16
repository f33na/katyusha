import { NextRequest, NextResponse } from "next/server";
import { auth } from "../model/auth";
import { createMar, getTodayPoem } from "../model";

export const processRoute = async (
    _req: NextRequest,
    ctx: RouteContext<"/mar/[user]/[password]/[...commands]">
) => {
    const { password, user, commands } = await ctx.params;

    if (!auth(user, password)) return NextResponse.error();

    const bigIntCommands = commands.map(Number).map(BigInt);

    const mar = createMar();

    mar.run(bigIntCommands);

    const result = mar.parseRegistersToString();

    const poem = getTodayPoem();

    const poemText = await poem();

    if (result === process.env.MAR_MATCH) {
        return new NextResponse(poemText);
    }

    return new NextResponse(result);
};

export const authRoute = async (
    _req: NextRequest,
    ctx: RouteContext<"/mar/[user]/[password]">
) => {
    const { password, user } = await ctx.params;

    if (!auth(user, password)) return NextResponse.error();

    return new NextResponse(process.env.MAR_MATCH);
};

