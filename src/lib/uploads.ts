import "server-only";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "equipment");
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const EXTENSION_BY_TYPE: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
};

export async function saveEquipmentImage(file: File): Promise<string> {
  if (!ALLOWED_TYPES.has(file.type)) {
    throw new Error(`Qo'llab-quvvatlanmaydigan rasm formati: ${file.type}`);
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new Error("Rasm hajmi 5 MB dan katta bo'lmasligi kerak");
  }

  await mkdir(UPLOAD_DIR, { recursive: true });

  const extension = EXTENSION_BY_TYPE[file.type];
  const filename = `${randomUUID()}.${extension}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  await writeFile(path.join(UPLOAD_DIR, filename), buffer);

  return `/uploads/equipment/${filename}`;
}

export async function deleteUploadedFile(url: string | null | undefined) {
  if (!url || !url.startsWith("/uploads/equipment/")) return;
  const filename = url.replace("/uploads/equipment/", "");
  try {
    await unlink(path.join(UPLOAD_DIR, filename));
  } catch {
    // fayl allaqachon yo'q bo'lsa e'tiborsiz qoldiramiz
  }
}
