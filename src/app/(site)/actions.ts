"use server";

import { redirect } from "next/navigation";
import { deleteTeacherSession } from "@/lib/teacher-session";

export async function logout() {
  await deleteTeacherSession();
  redirect("/login");
}
