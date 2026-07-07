import Link from "next/link";
import { getOptionalTeacherSession } from "@/lib/teacher-dal";
import { logout } from "./actions";
import { RoboticsAnimation } from "./_components/robotics-animation";
import { MobileNav } from "./_components/mobile-nav";
import { AuroraBackground } from "./_components/aurora-background";
import { HeaderRobot } from "./_components/header-robot";
import { SideNav } from "./_components/side-nav";
import { BottomNav } from "./_components/bottom-nav";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getOptionalTeacherSession();
  const hasSession = Boolean(session);
  const telegramContact = process.env.NEXT_PUBLIC_ADMIN_TELEGRAM ?? "https://t.me/robotexnika_admin";

  return (
    <div className="flex min-h-screen flex-col">
      <AuroraBackground />
      <SideNav hasSession={hasSession} />
      <header className="sticky top-0 z-50 overflow-hidden bg-ink shadow-md">
        <HeaderRobot className="pointer-events-none absolute right-10 top-1/2 hidden h-20 w-20 -translate-y-1/2 text-white opacity-40 sm:block" />
        <div className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-sm font-semibold text-white">
            <RoboticsAnimation size={36} variant="compact" />
            Robotexnika
          </Link>

          <div className="flex items-center gap-4">
            {session ? (
              <>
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
                  className="hidden rounded-md bg-brand px-3 py-1.5 text-sm font-medium text-white hover:bg-brand-dark sm:inline-flex sm:items-center sm:gap-1"
                >
                  Ro&apos;yxatdan o&apos;tish <span aria-hidden="true">→</span>
                </Link>
              </>
            )}

            <MobileNav
              links={[
                { href: "/#qanday-ishlaydi", label: "Qanday ishlaydi" },
                ...(session ? [] : [{ href: "/register", label: "Ro'yxatdan o'tish" }]),
              ]}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 pb-24 sm:pb-8 sm:pl-20">
        <div className="mx-auto w-full max-w-5xl px-6 py-8">{children}</div>
      </main>

      <BottomNav hasSession={hasSession} />

      <footer className="bg-ink sm:pl-20">
        <div className="mx-auto max-w-5xl px-6 py-12">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <RoboticsAnimation size={28} variant="compact" />
                Robotexnika
              </div>
              <p className="mt-3 text-sm text-gray-400">
                Robotexnikani o&apos;rgatish uchun to&apos;plamlar, metodika va kerakli jihozlar.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Sahifalar</h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-gray-400">
                <li>
                  <Link href="/" className="hover:text-brand">
                    Bosh sahifa
                  </Link>
                </li>
                <li>
                  <Link href="/packages" className="hover:text-brand">
                    To&apos;plamlar
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-brand">
                    Kirish
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-brand">
                    Ro&apos;yxatdan o&apos;tish
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Yosh guruhlari</h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-gray-400">
                <li>
                  <Link href="/packages?ageGroup=PRESCHOOL" className="hover:text-brand">
                    Bog&apos;cha to&apos;plamlari
                  </Link>
                </li>
                <li>
                  <Link href="/packages?ageGroup=SCHOOL" className="hover:text-brand">
                    Maktab to&apos;plamlari
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">Bog&apos;lanish</h3>
              <ul className="mt-3 flex flex-col gap-2 text-sm text-gray-400">
                <li>
                  <a
                    href={telegramContact}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand"
                  >
                    Telegram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-500">
            © {new Date().getFullYear()} Robotexnika. Barcha huquqlar himoyalangan.
          </div>
        </div>
      </footer>
    </div>
  );
}
