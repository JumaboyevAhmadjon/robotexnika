import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createWriteStream } from "node:fs";
import { mkdir, unlink } from "node:fs/promises";
import { pipeline } from "node:stream/promises";
import { Readable, Transform } from "node:stream";
import type { ReadableStream as NodeWebReadableStream } from "node:stream/web";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { getSessionToken, decryptSession } from "@/lib/session";
import {
  VIDEO_UPLOAD_DIR,
  VIDEO_MAX_SIZE_BYTES,
  VIDEO_EXTENSION_BY_TYPE,
  deleteUploadedVideo,
} from "@/lib/uploads";

export const runtime = "nodejs";

async function requireSession() {
  const token = await getSessionToken();
  return decryptSession(token);
}

export async function POST(request: NextRequest) {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Ruxsat yo'q" }, { status: 401 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  const extension = VIDEO_EXTENSION_BY_TYPE[contentType];
  if (!extension) {
    return NextResponse.json(
      { error: `Qo'llab-quvvatlanmaydigan video formati: ${contentType || "noma'lum"}` },
      { status: 400 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > VIDEO_MAX_SIZE_BYTES) {
    return NextResponse.json(
      { error: "Video hajmi 300 MB dan katta bo'lmasligi kerak" },
      { status: 400 }
    );
  }

  if (!request.body) {
    return NextResponse.json({ error: "Fayl topilmadi" }, { status: 400 });
  }

  await mkdir(VIDEO_UPLOAD_DIR, { recursive: true });
  const filename = `${randomUUID()}.${extension}`;
  const filePath = path.join(VIDEO_UPLOAD_DIR, filename);

  let bytesWritten = 0;
  const limitEnforcer = new Transform({
    transform(chunk: Buffer, _encoding, callback) {
      bytesWritten += chunk.length;
      if (bytesWritten > VIDEO_MAX_SIZE_BYTES) {
        callback(new Error("SIZE_LIMIT_EXCEEDED"));
        return;
      }
      callback(null, chunk);
    },
  });

  try {
    await pipeline(
      Readable.fromWeb(request.body as unknown as NodeWebReadableStream<Uint8Array>),
      limitEnforcer,
      createWriteStream(filePath)
    );
  } catch (error) {
    await unlink(filePath).catch(() => {});
    if (error instanceof Error && error.message === "SIZE_LIMIT_EXCEEDED") {
      return NextResponse.json(
        { error: "Video hajmi 300 MB dan katta bo'lmasligi kerak" },
        { status: 400 }
      );
    }
    return NextResponse.json({ error: "Video yuklashda xatolik yuz berdi" }, { status: 500 });
  }

  return NextResponse.json({ url: `/uploads/videos/${filename}` });
}

export async function DELETE(request: NextRequest) {
  const session = await requireSession();
  if (!session) {
    return NextResponse.json({ error: "Ruxsat yo'q" }, { status: 401 });
  }

  const url = request.nextUrl.searchParams.get("url");
  await deleteUploadedVideo(url);
  return NextResponse.json({ ok: true });
}
