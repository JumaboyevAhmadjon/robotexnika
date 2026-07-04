import Link from "next/link";
import { verifySession } from "@/lib/dal";
import { logout } from "./actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await verifySession();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <nav className="flex items-center gap-6">
            <Link href="/admin/packages" className="text-sm font-semibold text-gray-900">
              Robotexnika Admin
            </Link>
            <Link href="/admin/packages" className="text-sm text-gray-600 hover:text-gray-900">
              To&apos;plamlar
            </Link>
            <Link href="/admin/telegram" className="text-sm text-gray-600 hover:text-gray-900">
              Telegram
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">{session.email}</span>
            <form action={logout}>
              <button
                type="submit"
                className="text-sm text-gray-600 hover:text-gray-900"
              >
                Chiqish
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
    </div>
  );
}
