import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { createEmptyBuilderState } from "../_builder/types";
import { PackageBuilder } from "../_builder/package-builder";

export default async function NewPackagePage() {
  await verifySession();

  const equipment = await prisma.equipment.findMany({ orderBy: { name: "asc" } });
  const catalog = equipment.map((item) => ({
    id: item.id,
    name: item.name,
    unitPrice: item.unitPrice.toString(),
    imageUrl: item.imageUrl,
  }));

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-semibold text-gray-900">Yangi to&apos;plam</h1>
      <PackageBuilder mode="create" initial={createEmptyBuilderState()} catalog={catalog} />
    </div>
  );
}
