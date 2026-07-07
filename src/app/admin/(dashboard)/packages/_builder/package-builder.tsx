"use client";

import { useMemo, useState, useTransition } from "react";
import type { BuilderState, EquipmentCatalogItem } from "./types";
import { createEmptyLesson } from "./types";
import { LessonFields } from "./lesson-fields";
import { Summary } from "./summary";
import { savePackage } from "../actions";

type Props = {
  mode: "create" | "edit";
  initial: BuilderState;
  catalog: EquipmentCatalogItem[];
};

export function PackageBuilder({ mode, initial, catalog }: Props) {
  const [state, setState] = useState<BuilderState>(initial);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const imagePreviewUrl = useMemo(() => {
    if (state.imageFile) return URL.createObjectURL(state.imageFile);
    return state.imageUrl || null;
  }, [state.imageFile, state.imageUrl]);

  function addLesson() {
    setState({ ...state, lessons: [...state.lessons, createEmptyLesson()] });
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    const formData = new FormData();
    const payload = {
      id: state.id,
      title: state.title,
      description: state.description,
      ageGroup: state.ageGroup,
      durationLabel: state.durationLabel,
      price: state.price,
      isPublished: state.isPublished,
      imageUrl: state.imageUrl,
      lessons: state.lessons.map((lesson, index) => ({
        id: lesson.id,
        order: index + 1,
        title: lesson.title,
        description: lesson.description,
        videoUrl: lesson.videoUrl,
        equipment: lesson.equipment.map((row) => ({
          quantityPerStudent: row.quantityPerStudent,
          ...(row.mode === "existing"
            ? { mode: "existing" as const, equipmentId: row.equipmentId }
            : {
                mode: "new" as const,
                name: row.name,
                unitPrice: row.unitPrice,
                fileKey: `file-${lesson.key}-${row.key}`,
              }),
        })),
      })),
    };

    formData.set("payload", JSON.stringify(payload));

    if (state.imageFile) {
      formData.set("packageImage", state.imageFile);
    }

    for (const lesson of state.lessons) {
      for (const row of lesson.equipment) {
        if (row.mode === "new" && row.imageFile) {
          formData.set(`file-${lesson.key}-${row.key}`, row.imageFile);
        }
      }
    }

    startTransition(async () => {
      const result = await savePackage(formData);
      if (result?.error) {
        setError(result.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-4">
        <input
          type="text"
          placeholder="To'plam nomi"
          value={state.title}
          onChange={(e) => setState({ ...state, title: e.target.value })}
          required
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />
        <textarea
          placeholder="Tavsif"
          value={state.description}
          onChange={(e) => setState({ ...state, description: e.target.value })}
          rows={3}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        />

        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-gray-700">
            To&apos;plam rasmi (masalan, tayyor mahsulot surati)
          </label>
          {imagePreviewUrl && (
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imagePreviewUrl}
                alt="To'plam rasmi"
                className="h-24 w-24 rounded-md border border-gray-300 object-cover"
              />
              <button
                type="button"
                onClick={() => setState({ ...state, imageUrl: "", imageFile: null })}
                className="text-xs font-medium text-red-600 hover:text-red-800"
              >
                Rasmni olib tashlash
              </button>
            </div>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(e) => setState({ ...state, imageFile: e.target.files?.[0] ?? null })}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm file:mr-2 file:rounded file:border-0 file:bg-gray-200 file:px-2 file:py-1 file:text-xs"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select
            value={state.ageGroup}
            onChange={(e) =>
              setState({ ...state, ageGroup: e.target.value as BuilderState["ageGroup"] })
            }
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="PRESCHOOL">Bog&apos;cha</option>
            <option value="SCHOOL">Maktab</option>
          </select>
          <input
            type="text"
            placeholder="Davomiyligi (masalan: 3 dars)"
            value={state.durationLabel}
            onChange={(e) => setState({ ...state, durationLabel: e.target.value })}
            required
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Narxi"
            value={state.price}
            onChange={(e) => setState({ ...state, price: e.target.value })}
            required
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={state.isPublished}
            onChange={(e) => setState({ ...state, isPublished: e.target.checked })}
          />
          Saytda e&apos;lon qilish
        </label>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Video darslar</h2>
          <button
            type="button"
            onClick={addLesson}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            + Video dars qo&apos;shish
          </button>
        </div>

        {state.lessons.map((lesson, index) => (
          <LessonFields
            key={lesson.key}
            lesson={lesson}
            index={index}
            catalog={catalog}
            onChange={(updated) =>
              setState({
                ...state,
                lessons: state.lessons.map((l) => (l.key === updated.key ? updated : l)),
              })
            }
            onRemove={() =>
              setState({
                ...state,
                lessons: state.lessons.filter((l) => l.key !== lesson.key),
              })
            }
          />
        ))}
      </div>

      <Summary lessons={state.lessons} catalog={catalog} />

      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="self-start rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
      >
        {isPending ? "Saqlanmoqda..." : mode === "create" ? "To'plamni yaratish" : "O'zgarishlarni saqlash"}
      </button>
    </form>
  );
}
