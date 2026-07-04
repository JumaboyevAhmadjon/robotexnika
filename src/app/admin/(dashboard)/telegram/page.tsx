import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { generateLinkCode, unlinkTelegram } from "./actions";

export default async function TelegramPage() {
  const session = await verifySession();
  const admin = await prisma.admin.findUniqueOrThrow({ where: { id: session.adminId } });

  const hasActiveCode = Boolean(
    admin.linkCode && admin.linkCodeExpiresAt && admin.linkCodeExpiresAt > new Date()
  );

  return (
    <div className="flex max-w-lg flex-col gap-6">
      <h1 className="text-xl font-semibold text-gray-900">Telegram bot</h1>

      {admin.telegramId ? (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-700">
            Telegram hisobingiz ulangan. Botda <code>/stats</code> va <code>/orders</code>{" "}
            buyruqlaridan foydalanishingiz mumkin.
          </p>
          <form action={unlinkTelegram} className="mt-4">
            <button
              type="submit"
              className="text-sm font-medium text-red-600 hover:text-red-800"
            >
              Ulanishni bekor qilish
            </button>
          </form>
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-700">
            Botdan statistika va buyurtmalarni boshqarish uchun Telegram hisobingizni ulang.
          </p>

          {hasActiveCode && (
            <div className="mt-4 rounded-md bg-gray-50 p-4">
              <p className="text-sm text-gray-600">Botga quyidagi buyruqni yuboring:</p>
              <p className="mt-1 font-mono text-lg font-semibold text-gray-900">
                /link {admin.linkCode}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                Kod {admin.linkCodeExpiresAt?.toLocaleTimeString("uz-UZ")}gacha amal qiladi.
              </p>
            </div>
          )}

          <form action={generateLinkCode} className="mt-4">
            <button
              type="submit"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              {hasActiveCode ? "Yangi kod generatsiya qilish" : "Kod yaratish"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
