import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { decryptSession, getSessionToken } from "@/lib/session";

export const verifySession = cache(async () => {
  const token = await getSessionToken();
  const payload = await decryptSession(token);

  if (!payload) {
    redirect("/admin/login");
  }

  return payload;
});
