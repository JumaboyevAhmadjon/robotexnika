import { Telegraf, Markup } from "telegraf";
import { message } from "telegraf/filters";
import type { Context } from "telegraf";
import { prisma } from "./prisma";
import { findFaqAnswer } from "./faq";

const STATUS_LABELS: Record<string, string> = {
  PENDING: "Kutilmoqda",
  CONFIRMED: "Tasdiqlangan",
  DELIVERED: "Yetkazilgan",
  CANCELED: "Bekor qilingan",
};

const PAYMENT_LABELS: Record<string, string> = {
  CASH: "Naqd",
  CARD: "Karta",
};

async function requireAdmin(ctx: Context) {
  const telegramId = ctx.from ? String(ctx.from.id) : null;
  if (!telegramId) return null;

  const admin = await prisma.admin.findUnique({ where: { telegramId } });
  if (!admin) {
    await ctx.reply(
      "Bu buyruq faqat bog'langan adminlar uchun. Admin panelda \"Telegram\" bo'limidan kod oling va menga /link <kod> deb yozing."
    );
    return null;
  }
  return admin;
}

function messageTextOf(message: unknown): string {
  if (message && typeof message === "object" && "text" in message) {
    return String((message as { text: unknown }).text ?? "");
  }
  return "";
}

export function registerHandlers(bot: Telegraf) {
  bot.start(async (ctx) => {
    await ctx.reply(
      [
        "Assalomu alaykum! Men Robotexnika sayti botiman.",
        "",
        "Savolingiz bo'lsa shunchaki yozing — tez-tez so'raladigan savollarga javob beraman.",
        "Agar siz o'qituvchi bo'lsangiz, hisobingizni saytdagi profilingizga bog'lash uchun telefon raqamingizni ulashing.",
      ].join("\n"),
      Markup.keyboard([Markup.button.contactRequest("📱 Telefon raqamimni ulashish")]).resize()
    );
  });

  bot.on(message("contact"), async (ctx) => {
    const { contact } = ctx.message;

    if (contact.user_id !== ctx.from.id) {
      await ctx.reply("Iltimos, o'zingizning telefon raqamingizni ulashing.");
      return;
    }

    const digits = contact.phone_number.replace(/\D/g, "");
    const last9 = digits.slice(-9);
    const teacher = await prisma.teacher.findFirst({ where: { phone: { contains: last9 } } });

    if (!teacher) {
      await ctx.reply(
        "Bu raqam bilan saytda ro'yxatdan o'tilmagan. Avval Robotexnika saytida ro'yxatdan o'ting, keyin qayta urinib ko'ring."
      );
      return;
    }

    try {
      await prisma.teacher.update({
        where: { id: teacher.id },
        data: { telegramId: String(ctx.from.id) },
      });
      await ctx.reply(`Hisobingiz ulandi, salom ${teacher.fullName}!`, Markup.removeKeyboard());
    } catch {
      await ctx.reply("Bu Telegram hisobi boshqa foydalanuvchiga ulangan.");
    }
  });

  bot.command("link", async (ctx) => {
    const code = ctx.message.text.split(" ")[1]?.trim();
    if (!code) {
      await ctx.reply("Kodni kiriting, masalan: /link 123456");
      return;
    }

    const admin = await prisma.admin.findFirst({
      where: { linkCode: code, linkCodeExpiresAt: { gt: new Date() } },
    });

    if (!admin) {
      await ctx.reply("Kod noto'g'ri yoki muddati o'tgan. Admin panelda yangi kod generatsiya qiling.");
      return;
    }

    await prisma.admin.update({
      where: { id: admin.id },
      data: { telegramId: String(ctx.from.id), linkCode: null, linkCodeExpiresAt: null },
    });
    await ctx.reply("Muvaffaqiyatli ulandi! Endi /stats va /orders buyruqlaridan foydalanishingiz mumkin.");
  });

  bot.command("stats", async (ctx) => {
    const admin = await requireAdmin(ctx);
    if (!admin) return;

    const [teacherCount, ordersByStatus] = await Promise.all([
      prisma.teacher.count(),
      prisma.order.groupBy({ by: ["status"], _count: true }),
    ]);

    const statusLines = Object.keys(STATUS_LABELS)
      .map((status) => {
        const found = ordersByStatus.find((row) => row.status === status);
        return `  ${STATUS_LABELS[status]}: ${found?._count ?? 0}`;
      })
      .join("\n");

    await ctx.reply(`Statistika\n\nJami o'qituvchilar: ${teacherCount}\n\nBuyurtmalar:\n${statusLines}`);
  });

  bot.command("orders", async (ctx) => {
    const admin = await requireAdmin(ctx);
    if (!admin) return;

    const orders = await prisma.order.findMany({
      where: { status: "PENDING" },
      orderBy: { createdAt: "asc" },
      take: 10,
      include: { teacher: true, package: true },
    });

    if (orders.length === 0) {
      await ctx.reply("Hozircha kutilayotgan buyurtma yo'q.");
      return;
    }

    for (const order of orders) {
      const text = [
        `To'plam: ${order.package.title}`,
        `O'qituvchi: ${order.teacher.fullName} (${order.teacher.phone})`,
        `O'quvchilar: ${order.studentsCount}`,
        `To'lov: ${PAYMENT_LABELS[order.paymentMethod]}`,
        `Narx: ${order.totalPrice.toString()} so'm`,
      ].join("\n");

      await ctx.reply(
        text,
        Markup.inlineKeyboard([
          [
            Markup.button.callback("Tasdiqlash", `confirm:${order.id}`),
            Markup.button.callback("Bekor qilish", `cancel:${order.id}`),
          ],
        ])
      );
    }
  });

  bot.action(/^confirm:(.+)$/, async (ctx) => {
    const admin = await requireAdmin(ctx);
    if (!admin) {
      await ctx.answerCbQuery();
      return;
    }

    const orderId = ctx.match[1];
    await prisma.order.update({ where: { id: orderId }, data: { status: "CONFIRMED" } });
    await ctx.answerCbQuery("Tasdiqlandi");
    const originalText = messageTextOf(ctx.callbackQuery.message);
    await ctx.editMessageText(`${originalText}\n\n[TASDIQLANDI]`);
  });

  bot.action(/^cancel:(.+)$/, async (ctx) => {
    const admin = await requireAdmin(ctx);
    if (!admin) {
      await ctx.answerCbQuery();
      return;
    }

    const orderId = ctx.match[1];
    await prisma.order.update({ where: { id: orderId }, data: { status: "CANCELED" } });
    await ctx.answerCbQuery("Bekor qilindi");
    const originalText = messageTextOf(ctx.callbackQuery.message);
    await ctx.editMessageText(`${originalText}\n\n[BEKOR QILINDI]`);
  });

  bot.on(message("text"), async (ctx) => {
    const answer = findFaqAnswer(ctx.message.text);
    if (answer) {
      await ctx.reply(answer);
      return;
    }

    const telegramContact = process.env.NEXT_PUBLIC_ADMIN_TELEGRAM;
    await ctx.reply(
      `Kechirasiz, bu savolga tayyor javobim yo'q.${
        telegramContact ? ` Administrator bilan bog'laning: ${telegramContact}` : " Administrator bilan bog'laning."
      }`
    );
  });
}
