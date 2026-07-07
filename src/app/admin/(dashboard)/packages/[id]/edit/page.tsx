import { notFound } from "next/navigation";
import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { PackageBuilder } from "../../_builder/package-builder";
import type { BuilderState } from "../../_builder/types";

export default async function EditPackagePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await verifySession();
  const { id } = await params;

  const [pkg, equipment] = await Promise.all([
    prisma.package.findUnique({
      where: { id },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: { equipment: true },
        },
      },
    }),
    prisma.equipment.findMany({ orderBy: { name: "asc" } }),
  ]);

  if (!pkg) {
    notFound();
  }

  const catalog = equipment.map((item) => ({
    id: item.id,
    name: item.name,
    unitPrice: item.unitPrice.toString(),
    imageUrl: item.imageUrl,
  }));

  const initial: BuilderState = {
    id: pkg.id,
    title: pkg.title,
    description: pkg.description ?? "",
    ageGroup: pkg.ageGroup,
    durationLabel: pkg.durationLabel,
    price: pkg.price.toString(),
    isPublished: pkg.isPublished,
    imageUrl: pkg.imageUrl ?? "",
    imageFile: null,
    lessons: pkg.lessons.map((lesson) => ({
      key: crypto.randomUUID(),
      id: lesson.id,
      title: lesson.title,
      description: lesson.description ?? "",
      videoUrl: lesson.videoUrl ?? "",
      equipment: lesson.equipment.map((le) => ({
        key: crypto.randomUUID(),
        quantityPerStudent: le.quantityPerStudent,
        mode: "existing" as const,
        equipmentId: le.equipmentId,
      })),
    })),
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-gray-900">To&apos;plamni tahrirlash</h1>
      <PackageBuilder mode="edit" initial={initial} catalog={catalog} />
    </div>
  );
}
