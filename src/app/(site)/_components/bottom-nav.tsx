"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getNavItems } from "./nav-items";

export function BottomNav({ hasSession }: { hasSession: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
  const navItems = getNavItems(hasSession);

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-surface/90 backdrop-blur-lg sm:hidden"
      aria-label="Asosiy navigatsiya"
    >
      <ul className="flex items-stretch justify-around">
        {navItems.map((item) => {
          const isActive = item.href === currentPath || (item.href === "/" && pathname === "/");
          const Icon = item.icon;
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${
                  isActive ? "text-brand" : "text-gray-500"
                }`}
              >
                <Icon className={`h-6 w-6 ${isActive ? "drop-shadow-[0_0_6px_rgba(22,163,74,0.7)]" : ""}`} />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
