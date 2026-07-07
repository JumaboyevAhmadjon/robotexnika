import type { ComponentType } from "react";
import { HomeIcon, PackagesIcon, RocketIcon, SchoolIcon, ProfileIcon } from "./nav-icons";

export type NavItem = {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
};

export function getNavItems(hasSession: boolean): NavItem[] {
  return [
    { href: "/", label: "Bosh sahifa", icon: HomeIcon },
    { href: "/packages", label: "To'plamlar", icon: PackagesIcon },
    { href: "/packages?ageGroup=PRESCHOOL", label: "Bog'cha", icon: RocketIcon },
    { href: "/packages?ageGroup=SCHOOL", label: "Maktab", icon: SchoolIcon },
    hasSession
      ? { href: "/orders", label: "Buyurtmalarim", icon: ProfileIcon }
      : { href: "/login", label: "Kirish", icon: ProfileIcon },
  ];
}
