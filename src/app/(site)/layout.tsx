import Link from "next/link";
import { getOptionalTeacherSession } from "@/lib/teacher-dal";
import { logout } from "./actions";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getOptionalTeacherSession();
  const telegramContact = process.env.NEXT_PUBLIC_ADMIN_TELEGRAM ?? "https://t.me/robotexnika_admin";

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-semibold text-gray-900">
              Robotexnika
            </Link>
            <Link href="/packages" className="text-sm text-gray-600 hover:text-gray-900">
              To&apos;plamlar
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link href="/orders" className="text-sm text-gray-600 hover:text-gray-900">
                  Mening buyurtmalarim
                </Link>
                <form action={logout}>
                  <button
                    type="submit"
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    Chiqish
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm text-gray-600 hover:text-gray-900">
                  Kirish
                </Link>
                <Link
                  href="/register"
                  className="rounded-md bg-gray-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-gray-700"
                >
                  Ro&apos;yxatdan o&apos;tish
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>

      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-gray-500">
          <p>
            Biz bilan bog&apos;lanish:{" "}
            <a
              href={telegramContact}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-gray-700 hover:text-gray-900"
            >
              Telegram
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
