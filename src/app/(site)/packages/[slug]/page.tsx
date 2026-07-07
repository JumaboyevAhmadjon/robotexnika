import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getOptionalTeacherSession } from "@/lib/teacher-dal";
import { OrderCalculator } from "./order-calculator";

const AGE_GROUP_LABELS: Record<string, string> = {
  PRESCHOOL: "Bog'cha",
  SCHOOL: "Maktab",
};

const AGE_GROUP_BADGE_STYLES: Record<string, string> = {
  PRESCHOOL: "bg-accent/10 text-accent",
  SCHOOL: "bg-brand/10 text-brand",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await prisma.package.findUnique({
    where: { slug, isPublished: true },
    select: { title: true, description: true },
  });

  if (!pkg) {
    return { title: "To'plam topilmadi" };
  }

  return {
    title: pkg.title,
    description: pkg.description ?? undefined,
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const pkg = await prisma.package.findUnique({
    where: { slug, isPublished: true },
    include: {
      lessons: {
        orderBy: { order: "asc" },
        include: { equipment: { include: { equipment: true } } },
      },
    },
  });

  if (!pkg) {
    notFound();
  }

  const equipmentTotals = new Map<
    string,
    { equipmentId: string; name: string; unitPrice: string; quantityPerStudent: number }
  >();
  for (const lesson of pkg.lessons) {
    for (const le of lesson.equipment) {
      const existing = equipmentTotals.get(le.equipmentId);
      if (existing) {
        existing.quantityPerStudent += le.quantityPerStudent;
      } else {
        equipmentTotals.set(le.equipmentId, {
          equipmentId: le.equipmentId,
          name: le.equipment.name,
          unitPrice: le.equipment.unitPrice.toString(),
          quantityPerStudent: le.quantityPerStudent,
        });
      }
    }
  }

  const session = await getOptionalTeacherSession();
  let initialStudentsCount = 1;
  if (session) {
    const teacher = await prisma.teacher.findUnique({
      where: { id: session.teacherId },
      select: { studentsCount: true },
    });
    initialStudentsCount = teacher?.studentsCount ?? 1;
  }

  return (
    <div className="flex flex-col gap-8">
      {pkg.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={pkg.imageUrl}
          alt={pkg.title}
          className="aspect-video w-full rounded-lg border border-white/10 object-cover"
        />
      )}
      <div>
        <span
          className={`w-fit rounded-full px-2 py-0.5 text-xs font-medium ${
            AGE_GROUP_BADGE_STYLES[pkg.ageGroup] ?? "bg-white/10 text-gray-400"
          }`}
        >
          {AGE_GROUP_LABELS[pkg.ageGroup] ?? pkg.ageGroup}
        </span>
        <h1 className="mt-2 text-2xl font-semibold text-white">{pkg.title}</h1>
        {pkg.description && <p className="mt-2 text-gray-400">{pkg.description}</p>}
        <p className="mt-1 text-sm text-gray-400">{pkg.durationLabel}</p>
      </div>

      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-semibold text-white">Video darslar</h2>
        {pkg.lessons.map((lesson) => (
          <div key={lesson.id} className="rounded-lg border border-white/10 bg-surface p-4">
            <h3 className="font-medium text-white">
              {lesson.order}-dars: {lesson.title}
            </h3>
            {lesson.description && (
              <p className="mt-1 text-sm text-gray-400">{lesson.description}</p>
            )}
            {lesson.videoUrl ? (
              <video src={lesson.videoUrl} controls className="mt-3 max-h-96 w-full rounded-md" />
            ) : (
              <p className="mt-3 text-sm text-gray-400">Video hali yuklanmagan</p>
            )}
          </div>
        ))}
      </div>

      <OrderCalculator
        packageId={pkg.id}
        packagePrice={pkg.price.toString()}
        equipmentTotals={Array.from(equipmentTotals.values())}
        initialStudentsCount={initialStudentsCount}
        isLoggedIn={Boolean(session)}
        redirectPath={`/packages/${pkg.slug}`}
      />
    </div>
  );
}
