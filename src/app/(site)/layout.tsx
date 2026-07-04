import Link from "next/link";
import { getOptionalTeacherSession } from "@/lib/teacher-dal";
import { logout } from "./actions";
import { RoboticsAnimation } from "./_components/robotics-animation";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getOptionalTeacherSession();
  const telegramContact = process.env.NEXT_PUBLIC_ADMIN_TELEGRAM ?? "https://t.me/robotexnika_admin";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className="bg-ink">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <nav className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
              <RoboticsAnimation size={36} variant="compact" />
              Robotexnika
            </Link>
            <Link href="/packages" className="text-sm text-gray-300 hover:text-brand">
              To&apos;plamlar
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link href="/orders" className="text-sm text-gray-300 hover:text-brand">
                  Mening buyurtmalarim
                </Link>
                <form action={logout}>
                  <button type="submit" className="text-sm text-gray-300 hover:text-brand">
                    Chiqish
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="text-sm text-gray-300 hover:text-brand">
                  Kirish
                </Link>
                <Link
                  href="/register"
                  className="rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-dark"
                >
                  Ro&apos;yxatdan o&apos;tish
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>

      <footer className="bg-ink">
        <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-gray-400">
          <p>
            Biz bilan bog&apos;lanish:{" "}
            <a
              href={telegramContact}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand hover:text-white"
            >
              Telegram
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
