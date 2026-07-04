"use client";

import { useMemo } from "react";
import type { EquipmentCatalogItem, LessonRow } from "./types";

type Props = {
  lessons: LessonRow[];
  catalog: EquipmentCatalogItem[];
};

export function Summary({ lessons, catalog }: Props) {
  const totals = useMemo(() => {
    const map = new Map<string, { name: string; quantity: number }>();

    for (const lesson of lessons) {
      for (const row of lesson.equipment) {
        const key =
          row.mode === "existing" ? `existing:${row.equipmentId}` : `new:${row.name.trim().toLowerCase()}`;
        const name =
          row.mode === "existing"
            ? catalog.find((item) => item.id === row.equipmentId)?.name ?? "Noma'lum jihoz"
            : row.name.trim() || "Nomsiz jihoz";

        const existing = map.get(key);
        if (existing) {
          existing.quantity += row.quantityPerStudent;
        } else {
          map.set(key, { name, quantity: row.quantityPerStudent });
        }
      }
    }

    return Array.from(map.values());
  }, [lessons, catalog]);

  if (totals.length === 0) {
    return null;
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <h3 className="mb-2 text-sm font-semibold text-gray-900">
        Jami kerakli jihozlar (1 o&apos;quvchiga)
      </h3>
      <ul className="flex flex-col gap-1 text-sm text-gray-700">
        {totals.map((item) => (
          <li key={item.name} className="flex justify-between">
            <span>{item.name}</span>
            <span className="font-medium">{item.quantity} dona</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
