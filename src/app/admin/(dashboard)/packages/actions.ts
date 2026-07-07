"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { verifySession } from "@/lib/dal";
import { prisma } from "@/lib/prisma";
import { ensureUniqueSlug } from "@/lib/slug";
import { saveEquipmentImage, savePackageImage, deleteUploadedPackageImage } from "@/lib/uploads";

const equipmentSchema = z.discriminatedUnion("mode", [
  z.object({
    mode: z.literal("existing"),
    equipmentId: z.string().min(1),
    quantityPerStudent: z.number().int().min(1),
  }),
  z.object({
    mode: z.literal("new"),
    name: z.string().min(1),
    unitPrice: z.string().min(1),
    fileKey: z.string().min(1),
    quantityPerStudent: z.number().int().min(1),
  }),
]);

const lessonSchema = z.object({
  id: z.string().optional(),
  order: z.number().int().min(1),
  title: z.string().min(1, "Har bir darsning nomi bo'lishi kerak"),
  description: z.string().optional().default(""),
  videoUrl: z.string().optional().default(""),
  equipment: z.array(equipmentSchema),
});

const packageSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1, "To'plam nomi kiritilishi shart"),
  description: z.string().optional().default(""),
  ageGroup: z.enum(["PRESCHOOL", "SCHOOL"]),
  durationLabel: z.string().min(1, "Davomiylik kiritilishi shart"),
  price: z.string().min(1, "Narx kiritilishi shart"),
  isPublished: z.boolean(),
  imageUrl: z.string().optional().default(""),
  lessons: z.array(lessonSchema),
});

export type SavePackageState = {
  error?: string;
};

export async function savePackage(formData: FormData): Promise<SavePackageState> {
  await verifySession();

  const rawPayload = formData.get("payload");
  if (typeof rawPayload !== "string") {
    return { error: "Ma'lumot topilmadi" };
  }

  const parsed = packageSchema.safeParse(JSON.parse(rawPayload));
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Ma'lumotlar noto'g'ri" };
  }

  const data = parsed.data;

  let slug: string;
  let previousImageUrl: string | null = null;
  if (data.id) {
    const existing = await prisma.package.findUnique({
      where: { id: data.id },
      select: { slug: true, imageUrl: true },
    });
    if (!existing) {
      return { error: "To'plam topilmadi" };
    }
    slug = existing.slug;
    previousImageUrl = existing.imageUrl;
  } else {
    slug = await ensureUniqueSlug(data.title);
  }

  // Diskka yozish tranzaksiya TASHQARISIDA bajariladi (DB tranzaksiyasi ichida disk I/O xavfli).
  const uploadedImageUrls = new Map<string, string | null>();
  for (const lesson of data.lessons) {
    for (const eq of lesson.equipment) {
      if (eq.mode === "new") {
        const file = formData.get(eq.fileKey);
        if (file instanceof File && file.size > 0) {
          uploadedImageUrls.set(eq.fileKey, await saveEquipmentImage(file));
        } else {
          uploadedImageUrls.set(eq.fileKey, null);
        }
      }
    }
  }

  const packageImageFile = formData.get("packageImage");
  let finalImageUrl = data.imageUrl || null;
  if (packageImageFile instanceof File && packageImageFile.size > 0) {
    finalImageUrl = await savePackageImage(packageImageFile);
    if (previousImageUrl && previousImageUrl !== finalImageUrl) {
      await deleteUploadedPackageImage(previousImageUrl);
    }
  } else if (previousImageUrl && previousImageUrl !== finalImageUrl) {
    // Admin rasmni olib tashlagan (yashirin input bo'sh qoldi)
    await deleteUploadedPackageImage(previousImageUrl);
  }

  const packageId = await prisma.$transaction(async (tx) => {
    const packageData = {
      title: data.title,
      description: data.description || null,
      ageGroup: data.ageGroup,
      durationLabel: data.durationLabel,
      price: data.price,
      isPublished: data.isPublished,
      imageUrl: finalImageUrl,
    };

    const pkg = data.id
      ? await tx.package.update({ where: { id: data.id }, data: packageData })
      : await tx.package.create({ data: { ...packageData, slug } });

    // Tahrirlashda darslarni diff qilish o'rniga hammasini qayta yaratamiz
    // (cascade orqali LessonEquipment ham o'chadi, Equipment katalogi tegilmaydi).
    await tx.lesson.deleteMany({ where: { packageId: pkg.id } });

    for (const lesson of data.lessons) {
      const createdLesson = await tx.lesson.create({
        data: {
          packageId: pkg.id,
          order: lesson.order,
          title: lesson.title,
          description: lesson.description || null,
          videoUrl: lesson.videoUrl || null,
        },
      });

      for (const eq of lesson.equipment) {
        const equipmentId =
          eq.mode === "existing"
            ? eq.equipmentId
            : (
                await tx.equipment.create({
                  data: {
                    name: eq.name,
                    unitPrice: eq.unitPrice,
                    imageUrl: uploadedImageUrls.get(eq.fileKey) ?? null,
                  },
                })
              ).id;

        await tx.lessonEquipment.create({
          data: {
            lessonId: createdLesson.id,
            equipmentId,
            quantityPerStudent: eq.quantityPerStudent,
          },
        });
      }
    }

    return pkg.id;
  });

  revalidatePath("/admin/packages");
  redirect(`/admin/packages/${packageId}/edit`);
}

export type DeletePackageState = {
  error?: string;
};

export async function deletePackage(packageId: string): Promise<DeletePackageState> {
  await verifySession();

  const orderCount = await prisma.order.count({ where: { packageId } });
  if (orderCount > 0) {
    return {
      error:
        "Bu to'plamda buyurtmalar mavjud, shuning uchun uni o'chirib bo'lmaydi. Buning o'rniga uni yashirib qo'yishingiz mumkin.",
    };
  }

  await prisma.package.delete({ where: { id: packageId } });
  revalidatePath("/admin/packages");
  return {};
}
