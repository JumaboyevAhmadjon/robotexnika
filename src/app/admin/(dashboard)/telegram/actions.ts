"use server";

import { randomInt } from "node:crypto";
import { redirect } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";

const CODE_TTL_MS = 10 * 60 * 1000;

async function generateUniqueCode(): Promise<string> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const code = String(randomInt(100000, 1000000));
    const existing = await prisma.admin.findUnique({ where: { linkCode: code } });
    if (!existing) return code;
  }
  throw new Error("Kod generatsiya qilib bo'lmadi, qayta urinib ko'ring");
}

export async function generateLinkCode() {
  const session = await verifySession();
  const code = await generateUniqueCode();

  await prisma.admin.update({
    where: { id: session.adminId },
    data: { linkCode: code, linkCodeExpiresAt: new Date(Date.now() + CODE_TTL_MS) },
  });

  redirect("/admin/telegram");
}

export async function unlinkTelegram() {
  const session = await verifySession();
  await prisma.admin.update({
    where: { id: session.adminId },
    data: { telegramId: null },
  });
  redirect("/admin/telegram");
}
