import crypto from "crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE_NAME = "smm_admin_session";
const SECRET =
  process.env.ADMIN_SESSION_SECRET || "smm-torakaze-local-secret-key-2026";

export type SessionRole = "admin" | "author";

export interface SessionPayload {
  email: string;
  role: SessionRole;
  authorId?: string;
  exp: number;
}

export function hashPassword(password: string): string {
  return crypto
    .createHash("sha256")
    .update(`smm_salt_2026:${password}`)
    .digest("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  const computed = hashPassword(password);
  return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(hash));
}

export function createSessionToken(
  email: string,
  role: SessionRole = "admin",
  authorId?: string
): string {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      role,
      authorId,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
    } satisfies SessionPayload)
  ).toString("base64url");
  const sig = crypto
    .createHmac("sha256", SECRET)
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    const expectedSig = crypto
      .createHmac("sha256", SECRET)
      .update(payload)
      .digest("base64url");
    if (
      sig.length !== expectedSig.length ||
      !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))
    ) {
      return null;
    }
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf-8")
    ) as SessionPayload;
    if (!parsed.email || Date.now() > parsed.exp) return null;
    return {
      ...parsed,
      role: parsed.role || "admin",
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session || session.role !== "admin") return null;
  return session;
}

export async function getAuthorSession(): Promise<SessionPayload | null> {
  const session = await getSession();
  if (!session || session.role !== "author" || !session.authorId) return null;
  return session;
}
