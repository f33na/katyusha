import { NextRequest, NextResponse } from "next/server";

// Мок-эндпоинт для разработки без бекенда.
// Принимает любые непустые credentials и возвращает фейковый токен.
// В проде этот роут перекрывается реальным бекендом через NEXT_PUBLIC_API_URL.
export async function POST(request: NextRequest) {
    const body = await request.json();

    if (!body.email || !body.password) {
        return NextResponse.json({ message: "Email и пароль обязательны" }, { status: 400 });
    }

    return NextResponse.json({
        token: "dev-mock-token",
        expiresIn: 86400,
    });
}
