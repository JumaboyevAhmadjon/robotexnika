import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { decryptTeacherSession, getTeacherSessionToken } from "@/lib/teacher-session";

export const getOptionalTeacherSession = cache(async () => {
  const token = await getTeacherSessionToken();
  return decryptTeacherSession(token);
});

export async function requireTeacherSession() {
  const session = await getOptionalTeacherSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}
