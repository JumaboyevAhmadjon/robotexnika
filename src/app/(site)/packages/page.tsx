import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { AgeGroup } from "@/generated/prisma/enums";

const AGE_GROUP_LABELS: Record<AgeGroup, string> = {
  PRESCHOOL: "Bog'cha",
  SCHOOL: "Maktab",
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
      <h1 className="text-xl font-semibold text-gray-900">To&apos;plamlar</h1>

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
                  ? "bg-gray-900 text-white"
                  : "bg-white text-gray-600 border border-gray-300 hover:bg-gray-50"
              }`}
            >
              {filter.label}
            </Link>
          );
        })}
      </div>

      {packages.length === 0 ? (
        <p className="text-sm text-gray-500">Hozircha to&apos;plam mavjud emas.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <Link
              key={pkg.id}
              href={`/packages/${pkg.slug}`}
              className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-5 hover:border-gray-400"
            >
              <span className="w-fit rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                {AGE_GROUP_LABELS[pkg.ageGroup]}
              </span>
              <h2 className="text-base font-semibold text-gray-900">{pkg.title}</h2>
              {pkg.description && (
                <p className="line-clamp-2 text-sm text-gray-600">{pkg.description}</p>
              )}
              <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
                <span>
                  {pkg.durationLabel} · {pkg._count.lessons} dars
                </span>
                <span className="font-semibold text-gray-900">
                  {pkg.price.toString()} so&apos;m
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
