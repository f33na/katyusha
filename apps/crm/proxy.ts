import { NextRequest, NextResponse } from "next/server";

// Дублируем имя cookie из entities/session, чтобы не тянуть next/headers в edge-бандл.
const TOKEN_COOKIE = "katyusha_token";

/**
 * Защита приватной зоны: без токена — на /login, с токеном на /login — на дашборд.
 * Matcher исключает статику и файлы с расширением.
 * (Next 16: конвенция proxy вместо устаревшего middleware.)
 */
export function proxy(req: NextRequest) {
  const token = req.cookies.get(TOKEN_COOKIE)?.value;
  const isLogin = req.nextUrl.pathname.startsWith("/login");

  if (!token && !isLogin) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  if (token && isLogin) {
    return NextResponse.redirect(new URL("/", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.).*)"],
};
