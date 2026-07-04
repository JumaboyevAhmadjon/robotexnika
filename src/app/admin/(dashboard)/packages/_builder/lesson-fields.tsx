"use client";

import type { EquipmentCatalogItem, EquipmentRow, LessonRow } from "./types";
import { createEmptyEquipmentRow } from "./types";
import { EquipmentPicker } from "./equipment-picker";

type Props = {
  lesson: LessonRow;
  index: number;
  catalog: EquipmentCatalogItem[];
  onChange: (lesson: LessonRow) => void;
  onRemove: () => void;
};

export function LessonFields({ lesson, index, catalog, onChange, onRemove }: Props) {
  function updateEquipment(updated: EquipmentRow) {
    onChange({
      ...lesson,
      equipment: lesson.equipment.map((row) => (row.key === updated.key ? updated : row)),
    });
  }

  function removeEquipment(key: string) {
    onChange({
      ...lesson,
      equipment: lesson.equipment.filter((row) => row.key !== key),
    });
  }

  function addEquipment() {
    onChange({ ...lesson, equipment: [...lesson.equipment, createEmptyEquipmentRow()] });
  }

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-gray-900">{index + 1}-dars</h3>
        <button
          type="button"
          onClick={onRemove}
          className="text-xs font-medium text-red-600 hover:text-red-800"
        >
          Darsni o&apos;chirish
        </button>
      </div>

      <input
        type="text"
        placeholder="Dars nomi (masalan: Robotexnika bilan tanishish)"
        value={lesson.title}
        onChange={(e) => onChange({ ...lesson, title: e.target.value })}
        required
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      />
      <textarea
        placeholder="Qisqacha tavsif (ixtiyoriy)"
        value={lesson.description}
        onChange={(e) => onChange({ ...lesson, description: e.target.value })}
        rows={2}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      />
      <input
        type="url"
        placeholder="Video havolasi"
        value={lesson.videoUrl}
        onChange={(e) => onChange({ ...lesson, videoUrl: e.target.value })}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
      />

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">Kerakli jihozlar</span>
          <button
            type="button"
            onClick={addEquipment}
            className="text-xs font-medium text-gray-700 hover:text-gray-900"
          >
            + Jihoz qo&apos;shish
          </button>
        </div>
        {lesson.equipment.map((row) => (
          <EquipmentPicker
            key={row.key}
            row={row}
            catalog={catalog}
            onChange={updateEquipment}
            onRemove={() => removeEquipment(row.key)}
          />
        ))}
      </div>
    </div>
  );
}
