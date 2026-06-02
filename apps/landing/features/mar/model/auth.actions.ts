"use server";

import { auth } from "./auth";

// Серверные экшены для пошаговой формы: секреты остаются на сервере,
// клиент узнаёт лишь «верно/неверно» и двигается по адресу.

/** Верный ли логин (первый шаг). */
export const checkUser = async (user: string): Promise<boolean> =>
    typeof process.env.MAR_USER === "string" && user === process.env.MAR_USER;

/** Верна ли пара логин+пароль (второй шаг). */
export const checkAuth = async (
    user: string,
    password: string
): Promise<boolean> => auth(user, password);
