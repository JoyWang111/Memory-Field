import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

interface SessionPayload {
  role: "admin";
  exp: number;
}

function getSessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET?.trim() ?? null;
}

function getAdminPassword(): string | null {
  return process.env.ADMIN_PASSWORD?.trim() ?? null;
}

function signPayload(payload: SessionPayload): string {
  const secret = getSessionSecret();
  if (!secret) throw new Error("ADMIN_SESSION_SECRET 未配置");

  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${signature}`;
}

function verifyToken(token: string): SessionPayload | null {
  const secret = getSessionSecret();
  if (!secret) return null;

  const [data, signature] = token.split(".");
  if (!data || !signature) return null;

  const expected = createHmac("sha256", secret).update(data).digest("base64url");
  const sigBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (
    sigBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(sigBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(data, "base64url").toString("utf-8")
    ) as SessionPayload;

    if (payload.role !== "admin" || Date.now() > payload.exp) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function readSessionTokenFromRequest(request: Request): string | null {
  const cookieHeader = request.headers.get("cookie");
  if (!cookieHeader) return null;

  const match = cookieHeader.match(
    new RegExp(`(?:^|;\\s*)${ADMIN_SESSION_COOKIE}=([^;]+)`)
  );

  return match ? decodeURIComponent(match[1]) : null;
}

async function readSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const fromStore = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  if (fromStore) return fromStore;
  return null;
}

export async function isAdminSessionValid(request?: Request): Promise<boolean> {
  const token = request
    ? readSessionTokenFromRequest(request) ?? (await readSessionToken())
    : await readSessionToken();
  if (!token) return false;
  return verifyToken(token) !== null;
}

export function createAdminSessionToken(): string {
  const payload: SessionPayload = {
    role: "admin",
    exp: Date.now() + SESSION_MS,
  };
  return signPayload(payload);
}

export function buildAdminSessionCookie(token: string): string {
  const maxAge = Math.floor(SESSION_MS / 1000);
  const secure = process.env.NODE_ENV === "production";
  const parts = [
    `${ADMIN_SESSION_COOKIE}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${maxAge}`,
  ];

  if (secure) {
    parts.push("Secure");
  }

  return parts.join("; ");
}

export function buildClearAdminSessionCookie(): string {
  return `${ADMIN_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getAdminPassword();
  return Boolean(expected && password === expected);
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(getAdminPassword() && getSessionSecret());
}

export function unauthorizedAdminResponse(): Response {
  return Response.json({ error: "未授权" }, { status: 401 });
}

export async function requireAdmin(request?: Request): Promise<Response | null> {
  if (!isAdminAuthConfigured()) {
    return Response.json({ error: "管理员鉴权未配置" }, { status: 503 });
  }

  const valid = await isAdminSessionValid(request);
  if (!valid) {
    return unauthorizedAdminResponse();
  }

  return null;
}
