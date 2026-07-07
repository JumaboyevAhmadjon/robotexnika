"use client";

import { useState, useTransition } from "react";
import { deletePackage } from "./actions";

export function DeletePackageButton({ packageId }: { packageId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    if (
      !window.confirm(
        "Ushbu to'plamni butunlay o'chirmoqchimisiz? Bu amalni orqaga qaytarib bo'lmaydi."
      )
    ) {
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await deletePackage(packageId);
      if (result.error) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        onClick={handleClick}
        disabled={isPending}
        className="text-sm font-medium text-red-600 hover:text-red-800 disabled:opacity-50"
      >
        {isPending ? "O'chirilmoqda..." : "O'chirish"}
      </button>
      {error && (
        <p className="max-w-56 text-right text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
