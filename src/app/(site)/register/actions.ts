"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { createTeacherSession } from "@/lib/teacher-session";

const registerSchema = z
  .object({
    fullName: z.string().min(2, "Ismingizni kiriting"),
    phone: z.string().min(9, "Telefon raqami noto'g'ri"),
    password: z.string().min(6, "Parol kamida 6 ta belgidan iborat bo'lishi kerak"),
    confirmPassword: z.string(),
    studentsCount: z.coerce.number().int().min(1).optional(),
    redirect: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Parollar mos kelmadi",
    path: ["confirmPassword"],
  });

export type RegisterState = {
  error?: string;
};

export async function register(
  _prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const parsed = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    phone: formData.get("phone"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    studentsCount: formData.get("studentsCount") || undefined,
    redirect: formData.get("redirect") || undefined,
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ma'lumotlar noto'g'ri" };
  }

  const { fullName, phone, password, studentsCount, redirect: redirectTo } = parsed.data;

  const existing = await prisma.teacher.findUnique({ where: { phone } });
  if (existing) {
    return { error: "Bu telefon raqami allaqachon ro'yxatdan o'tgan" };
  }

  const passwordHash = await hashPassword(password);
  const teacher = await prisma.teacher.create({
    data: {
      fullName,
      phone,
      passwordHash,
      ...(studentsCount ? { studentsCount } : {}),
    },
  });

  await createTeacherSession({ teacherId: teacher.id, phone: teacher.phone });
  redirect(redirectTo && redirectTo.startsWith("/") ? redirectTo : "/");
}
