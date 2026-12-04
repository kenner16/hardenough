import { createHash, randomBytes } from "node:crypto";

export const RESET_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;
/** Sign-in links for newly created accounts live longer: the user may not open them the same day. */
export const NEW_USER_TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function newResetToken(): { token: string; tokenHash: string } {
  const token = randomBytes(32).toString("base64url");
  return { token, tokenHash: hashResetToken(token) };
}

export function hashResetToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function generatePassword(): string {
  return randomBytes(12).toString("base64url");
}
