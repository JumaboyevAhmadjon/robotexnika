"use client";

import type { EquipmentCatalogItem, EquipmentRow } from "./types";

type Props = {
  row: EquipmentRow;
  catalog: EquipmentCatalogItem[];
  onChange: (row: EquipmentRow) => void;
  onRemove: () => void;
};

export function EquipmentPicker({ row, catalog, onChange, onRemove }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-md border border-gray-200 bg-gray-50 p-3">
      <div className="flex items-center gap-2">
        <div className="flex overflow-hidden rounded-md border border-gray-300 text-xs">
          <button
            type="button"
            onClick={() =>
              onChange({
                key: row.key,
                quantityPerStudent: row.quantityPerStudent,
                mode: "existing",
                equipmentId: catalog[0]?.id ?? "",
              })
            }
            className={`px-3 py-1.5 ${
              row.mode === "existing"
                ? "bg-gray-900 text-white"
                : "bg-white text-gray-600"
            }`}
          >
            Mavjud jihoz
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({
                key: row.key,
                quantityPerStudent: row.quantityPerStudent,
                mode: "new",
                name: "",
                unitPrice: "",
                imageFile: null,
              })
            }
            className={`px-3 py-1.5 ${
              row.mode === "new" ? "bg-gray-900 text-white" : "bg-white text-gray-600"
            }`}
          >
            Yangi jihoz
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <label className="text-xs text-gray-500">1 o&apos;quvchiga:</label>
          <input
            type="number"
            min={1}
            value={row.quantityPerStudent}
            onChange={(e) =>
              onChange({ ...row, quantityPerStudent: Number(e.target.value) || 1 })
            }
            className="w-16 rounded-md border border-gray-300 px-2 py-1 text-sm"
          />
          <button
            type="button"
            onClick={onRemove}
            className="text-xs font-medium text-red-600 hover:text-red-800"
          >
            O&apos;chirish
          </button>
        </div>
      </div>

      {row.mode === "existing" ? (
        <select
          value={row.equipmentId}
          onChange={(e) => onChange({ ...row, equipmentId: e.target.value })}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="" disabled>
            Jihozni tanlang
          </option>
          {catalog.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} ({item.unitPrice} so&apos;m)
            </option>
          ))}
        </select>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Jihoz nomi (masalan: G'ildirak)"
            value={row.name}
            onChange={(e) => onChange({ ...row, name: e.target.value })}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm sm:col-span-1"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Narxi"
            value={row.unitPrice}
            onChange={(e) => onChange({ ...row, unitPrice: e.target.value })}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => onChange({ ...row, imageFile: e.target.files?.[0] ?? null })}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm file:mr-2 file:rounded file:border-0 file:bg-gray-200 file:px-2 file:py-1 file:text-xs"
          />
        </div>
      )}
    </div>
  );
}
