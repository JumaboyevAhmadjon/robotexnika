"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { createTeacherSession } from "@/lib/teacher-session";

const loginSchema = z.object({
  phone: z.string().min(1, "Telefon raqamini kiriting"),
  password: z.string().min(1, "Parolni kiriting"),
  redirect: z.string().optional(),
});

export type LoginState = {
  error?: string;
};

export async function login(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    phone: formData.get("phone"),
    password: formData.get("password"),
    redirect: formData.get("redirect") || undefined,
  });

  if (!parsed.success) {
    return { error: "Telefon yoki parol formati noto'g'ri" };
  }

  const { phone, password, redirect: redirectTo } = parsed.data;

  const teacher = await prisma.teacher.findUnique({ where: { phone } });
  if (!teacher) {
    return { error: "Telefon yoki parol xato" };
  }

  const passwordMatches = await verifyPassword(password, teacher.passwordHash);
  if (!passwordMatches) {
    return { error: "Telefon yoki parol xato" };
  }

  await createTeacherSession({ teacherId: teacher.id, phone: teacher.phone });
  redirect(redirectTo && redirectTo.startsWith("/") ? redirectTo : "/");
}
