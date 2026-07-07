import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import type { AgeGroup } from "@/generated/prisma/enums";

export const metadata: Metadata = {
  title: "To'plamlar",
  description: "Bog'cha va maktab yoshidagi bolalar uchun robotexnika to'plamlarini ko'ring.",
};

const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  PRESCHOOL: "Bog'cha",
  SCHOOL: "Maktab",
};

const AGE_GROUP_BADGE_STYLES: Record<AgeGroup, string> = {
  PRESCHOOL: "bg-accent/10 text-accent",
  SCHOOL: "bg-brand/10 text-brand",
};

const FILTERS: { label: string; value: AgeGroup | undefined }[] = [
  { label: "Hammasi", value: undefined },
  { label: "Bog'cha", value: "PRESCHOOL" },
  { label: "Maktab", value: "SCHOOL" },
];

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ ageGroup?: string }>;
}) {
  const { ageGroup } = await searchParams;
  const activeAgeGroup = ageGroup === "PRESCHOOL" || ageGroup === "SCHOOL" ? ageGroup : undefined;

  const packages = await prisma.package.findMany({
    where: {
      isPublished: true,
      ...(activeAgeGroup ? { ageGroup: activeAgeGroup } : {}),
    },
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { lessons: true } } },
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-white">To&apos;plamlar</h1>

      <div className="flex gap-2">
        {FILTERS.map((filter) => {
          const href = filter.value ? `/packages?ageGroup=${filter.value}` : "/packages";
          const isActive = activeAgeGroup === filter.value;
          return (
            <Link
              key={filter.label}
              href={href}
              className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                isActive
                  ? "bg-brand text-white"
                  : "bg-surface text-gray-400 border border-white/20 hover:border-brand hover:text-brand"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>

      {packages.length === 0 ? (
        <p className="text-sm text-gray-400">Hozircha to&apos;plam mavjud emas.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Link
              key={pkg.id}
              href={`/packages/${pkg.slug}`}
              className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-surface hover:border-brand"
            >
              <div className="aspect-video w-full overflow-hidden bg-white/5">
                {pkg.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={pkg.imageUrl}
                    alt={pkg.title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-4xl">🤖</div>
                )}
              </div>
              <div className="flex flex-col gap-2 p-5">
                <span
                  className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${AGE_GROUP_BADGE_STYLES[pkg.ageGroup]}`}
                >
                  {AGE_GROUP_LABELS[pkg.ageGroup]}
                </span>
                <h2 className="text-base font-semibold text-white">{pkg.title}</h2>
                {pkg.description && (
                  <p className="line-clamp-2 text-sm text-gray-400">{pkg.description}</p>
                )}
                <div className="mt-2 flex items-center justify-between text-sm text-gray-400">
                  <span>
                    {pkg.durationLabel} · {pkg._count.lessons} dars
                  </span>
                  <span className="font-semibold text-brand">
                    {pkg.price.toString()} so&apos;m
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
