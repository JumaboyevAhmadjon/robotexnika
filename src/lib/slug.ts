import { prisma } from "@/lib/prisma";

const CYRILLIC_TO_LATIN: Record<string, string> = {
  ў: "o",
  қ: "q",
  ғ: "g",
  ҳ: "h",
};

export function slugify(title: string) {
  const normalized = title
    .toLowerCase()
    .split("")
    .map((char) => CYRILLIC_TO_LATIN[char] ?? char)
    .join("");

  return normalized
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export async function ensureUniqueSlug(title: string, excludeId?: string) {
  const base = slugify(title) || "toplam";
  let slug = base;
  let suffix = 2;

  while (
    await prisma.package.findFirst({
      where: { slug, ...(excludeId ? { id: { not: excludeId } } : {}) },
      select: { id: true },
    })
  ) {
    slug = `${base}-${suffix}`;
    suffix += 1;
  }

  return slug;
}
