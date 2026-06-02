export type Session = { token: string; expiresAt: number };
export type LoginCredentials = { email: string; password: string };
export type LoginResponse = { token: string; expiresIn: number };
