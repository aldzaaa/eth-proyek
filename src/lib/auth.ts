import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "./db";

const COOKIE_NAME = "eth0_session";
const rawSecret = process.env.SESSION_SECRET;
if (!rawSecret) {
  throw new Error("CRITICAL SECURITY ERROR: SESSION_SECRET environment variable is missing.");
}

const SECRET_KEY = new TextEncoder().encode(rawSecret);

export interface SessionPayload {
  userId: string;
  username: string;
  isAdmin: boolean;
}

export function isValidOrigin(req: Request): boolean {
  const origin = req.headers.get("origin") || req.headers.get("referer");
  if (!origin) return true; // Direct non-browser requests or same-origin in some environments

  try {
    const parsed = new URL(origin);
    const host = req.headers.get("host") || "";
    return parsed.host === host;
  } catch {
    return false;
  }
}

export async function createSession(payload: SessionPayload) {
  const token = await new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(SECRET_KEY);

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true" || process.env.NODE_ENV === "production",
    sameSite: payload.isAdmin ? "strict" : "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return token;
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, SECRET_KEY);
    if (typeof payload.userId !== "string") return null;
    const user = await db.user.findUnique({
      where: { id: payload.userId },
      select: { id: true, username: true, isAdmin: true, status: true },
    });
    if (!user || user.status !== "ACTIVE") return null;
    return {
      userId: user.id,
      username: user.username,
      isAdmin: user.isAdmin,
    };
  } catch {
    return null;
  }
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;

  const user = await db.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      username: true,
      isAdmin: true,
      editorRole: true,points: true,
      solvesCount: true,
      status: true,
      groupId: true,
      group: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!user || user.status === "BANNED") {
    return null;
  }

  return {
    id: user.id,
    username: user.username,
    isAdmin: user.isAdmin,
    editorRole: user.editorRole,points: user.points,
    solvesCount: user.solvesCount,
    status: user.status,
    groupId: user.groupId,
    groupName: user.group?.name || null,
  };
}
