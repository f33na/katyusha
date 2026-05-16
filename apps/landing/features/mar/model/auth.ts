export const auth = (user: string, password: string): boolean =>
    typeof process.env.MAR_USER === "string" &&
    typeof process.env.MAR_PASSWORD === "string" &&
    user === process.env.MAR_USER &&
    password === process.env.MAR_PASSWORD;

