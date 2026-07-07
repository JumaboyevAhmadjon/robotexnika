"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { getNavItems } from "./nav-items";

export function SideNav({ hasSession }: { hasSession: boolean }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = `${pathname}${searchParams.toString() ? `?${searchParams.toString()}` : ""}`;
  const navItems = getNavItems(hasSession);

  return (
    <nav
      className="fixed top-16 bottom-0 left-0 z-40 hidden w-20 flex-col items-center justify-center gap-6 border-r border-white/10 bg-surface/80 backdrop-blur-lg sm:flex"
      aria-label="Asosiy navigatsiya"
    >
      {navItems.map((item) => {
        const isActive = item.href === currentPath || (item.href === "/" && pathname === "/");
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            title={item.label}
            className={`group flex flex-col items-center gap-1 ${
              isActive ? "text-brand" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                isActive ? "bg-brand/15" : "group-hover:bg-white/5"
              }`}
            >
              <Icon className={`h-6 w-6 ${isActive ? "drop-shadow-[0_0_6px_rgba(22,163,74,0.7)]" : ""}`} />
            </span>
            <span className="text-center text-[10px] font-medium leading-tight">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
