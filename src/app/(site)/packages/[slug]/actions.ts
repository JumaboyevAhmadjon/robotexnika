"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { requireTeacherSession } from "@/lib/teacher-dal";
import { prisma } from "@/lib/prisma";

const orderSchema = z.object({
  packageId: z.string().min(1),
  studentsCount: z.coerce.number().int().min(1),
  paymentMethod: z.enum(["CASH", "CARD"]),
});

export type CreateOrderState = {
  error?: string;
};

export async function createOrder(formData: FormData): Promise<CreateOrderState> {
  const session = await requireTeacherSession();

  const parsed = orderSchema.safeParse({
    packageId: formData.get("packageId"),
    studentsCount: formData.get("studentsCount"),
    paymentMethod: formData.get("paymentMethod"),
  });

  if (!parsed.success) {
    return { error: "Ma'lumotlar noto'g'ri" };
  }

  const { packageId, studentsCount, paymentMethod } = parsed.data;

  const pkg = await prisma.package.findUnique({
    where: { id: packageId, isPublished: true },
    include: { lessons: { include: { equipment: { include: { equipment: true } } } } },
  });

  if (!pkg) {
    return { error: "To'plam topilmadi" };
  }

  let equipmentCost = 0;
  for (const lesson of pkg.lessons) {
    for (const le of lesson.equipment) {
      equipmentCost += le.quantityPerStudent * Number(le.equipment.unitPrice) * studentsCount;
    }
  }
  const totalPrice = Number(pkg.price) + equipmentCost;

  await prisma.order.create({
    data: {
      teacherId: session.teacherId,
      packageId: pkg.id,
      studentsCount,
      totalPrice,
      paymentMethod,
    },
  });

  redirect("/orders");
}
