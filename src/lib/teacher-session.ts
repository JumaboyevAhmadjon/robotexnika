import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const TEACHER_SESSION_COOKIE = "teacher_session";
const SESSION_DURATION_MS = 30 * 24 * 60 * 60 * 1000; // 30 kun

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
}

export type TeacherSessionPayload = {
  teacherId: string;
  phone: string;
};

export async function encryptTeacherSession(payload: TeacherSessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Date.now() + SESSION_DURATION_MS)
    .sign(getSecretKey());
}

export async function decryptTeacherSession(
  token: string | undefined
): Promise<TeacherSessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    return payload as unknown as TeacherSessionPayload;
  } catch {
    return null;
  }
}

export async function createTeacherSession(payload: TeacherSessionPayload) {
  const token = await encryptTeacherSession(payload);
  const cookieStore = await cookies();
  cookieStore.set(TEACHER_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + SESSION_DURATION_MS),
  });
}

export async function deleteTeacherSession() {
  const cookieStore = await cookies();
  cookieStore.delete(TEACHER_SESSION_COOKIE);
}

export async function getTeacherSessionToken() {
  const cookieStore = await cookies();
  return cookieStore.get(TEACHER_SESSION_COOKIE)?.value;
}
