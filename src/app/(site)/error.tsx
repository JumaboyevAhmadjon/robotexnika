"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center gap-6 py-24 text-center">
      <h1 className="text-3xl font-semibold text-white">Kutilmagan xatolik yuz berdi</h1>
      <p className="max-w-md text-gray-400">
        Uzr, nimadir noto&apos;g&apos;ri ketdi. Iltimos, qayta urinib ko&apos;ring yoki bosh sahifaga
        qayting.
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark"
        >
          Qayta urinish
        </button>
        <Link
          href="/"
          className="rounded-md border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:border-brand hover:text-brand"
        >
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}
