"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { createOrder } from "./actions";

// Intl.NumberFormat/toLocaleString natijasi server (Node ICU) va brauzer o'rtasida
// farq qilib, hydration mismatch keltirib chiqarishi mumkin — shuning uchun son
// formatlash mustaqil (locale'ga bog'liq bo'lmagan) qo'lda bajariladi.
function formatSum(amount: number) {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

type EquipmentTotal = {
  equipmentId: string;
  name: string;
  unitPrice: string;
  quantityPerStudent: number;
};

type Props = {
  packageId: string;
  packagePrice: string;
  equipmentTotals: EquipmentTotal[];
  initialStudentsCount: number;
  isLoggedIn: boolean;
  redirectPath: string;
};

export function OrderCalculator({
  packageId,
  packagePrice,
  equipmentTotals,
  initialStudentsCount,
  isLoggedIn,
  redirectPath,
}: Props) {
  const [studentsCount, setStudentsCount] = useState(initialStudentsCount || 1);
  const [paymentMethod, setPaymentMethod] = useState<"CASH" | "CARD">("CASH");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const breakdown = useMemo(() => {
    const items = equipmentTotals.map((item) => {
      const totalQuantity = item.quantityPerStudent * studentsCount;
      const cost = Number(item.unitPrice) * totalQuantity;
      return { ...item, totalQuantity, cost };
    });
    const equipmentCost = items.reduce((sum, item) => sum + item.cost, 0);
    const totalPrice = Number(packagePrice) + equipmentCost;
    return { items, equipmentCost, totalPrice };
  }, [equipmentTotals, studentsCount, packagePrice]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const formData = new FormData();
    formData.set("packageId", packageId);
    formData.set("studentsCount", String(studentsCount));
    formData.set("paymentMethod", paymentMethod);

    startTransition(async () => {
      const result = await createOrder(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <div className="rounded-lg border border-white/10 bg-surface p-5">
      <h2 className="text-lg font-semibold text-white">Buyurtma hisoblagichi</h2>

      <div className="mt-4 flex items-center gap-3">
        <label htmlFor="studentsCount" className="text-sm text-gray-300">
          O&apos;quvchilar soni
        </label>
        <input
          id="studentsCount"
          type="number"
          min={1}
          value={studentsCount}
          onChange={(e) => setStudentsCount(Math.max(1, Number(e.target.value) || 1))}
          className="w-20 rounded-md border border-white/20 bg-white/5 px-2 py-1 text-sm text-white"
        />
      </div>

      {breakdown.items.length > 0 && (
        <ul className="mt-4 flex flex-col gap-1 text-sm text-gray-400">
          {breakdown.items.map((item) => (
            <li key={item.equipmentId} className="flex justify-between">
              <span>
                {item.name} × {item.totalQuantity}
              </span>
              <span>{formatSum(item.cost)} so&apos;m</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex justify-between border-t border-white/10 pt-4 text-base font-semibold text-white">
        <span>Jami narx</span>
        <span className="text-brand">{formatSum(breakdown.totalPrice)} so&apos;m</span>
      </div>

      {isLoggedIn ? (
        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
          <div className="flex gap-4 text-sm text-gray-300">
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === "CASH"}
                onChange={() => setPaymentMethod("CASH")}
              />
              Naqd
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === "CARD"}
                onChange={() => setPaymentMethod("CARD")}
              />
              Karta
            </label>
          </div>

          {error && (
            <p className="text-sm text-accent" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="self-start rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {isPending ? "Yuborilmoqda..." : "Buyurtma berish"}
          </button>
        </form>
      ) : (
        <div className="mt-4 flex items-center gap-3 rounded-md bg-white/5 p-3 text-sm text-gray-300">
          <span>Buyurtma berish uchun avval tizimga kiring:</span>
          <Link
            href={`/login?redirect=${encodeURIComponent(redirectPath)}`}
            className="font-medium text-brand hover:underline"
          >
            Kirish
          </Link>
          <Link
            href={`/register?redirect=${encodeURIComponent(redirectPath)}`}
            className="font-medium text-brand hover:underline"
          >
            Ro&apos;yxatdan o&apos;tish
          </Link>
        </div>
      )}
    </div>
  );
}
