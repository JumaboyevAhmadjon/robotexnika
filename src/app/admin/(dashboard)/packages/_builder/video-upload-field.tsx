"use client";

import { useState } from "react";

type Props = {
  value: string;
  onChange: (url: string) => void;
};

async function deleteVideo(url: string) {
  try {
    await fetch(`/api/admin/upload-video?url=${encodeURIComponent(url)}`, {
      method: "DELETE",
    });
  } catch {
    // best-effort tozalash, xatoni e'tiborsiz qoldiramiz
  }
}

export function VideoUploadField({ value, onChange }: Props) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setIsUploading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/upload-video", {
        method: "POST",
        headers: { "content-type": file.type },
        body: file,
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error ?? "Video yuklashda xatolik yuz berdi");
        return;
      }

      const previousUrl = value;
      onChange(data.url as string);
      if (previousUrl) {
        void deleteVideo(previousUrl);
      }
    } catch {
      setError("Video yuklashda xatolik yuz berdi");
    } finally {
      setIsUploading(false);
    }
  }

  function handleRemove() {
    if (value) {
      void deleteVideo(value);
    }
    onChange("");
  }

  return (
    <div className="flex flex-col gap-2">
      {value ? (
        <div className="flex flex-col gap-2">
          <video src={value} controls className="max-h-48 rounded-md border border-gray-300" />
          <div className="flex items-center gap-3">
            <label className="cursor-pointer text-xs font-medium text-gray-700 hover:text-gray-900">
              Almashtirish
              <input
                type="file"
                accept="video/mp4,video/webm"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <button
              type="button"
              onClick={handleRemove}
              className="text-xs font-medium text-red-600 hover:text-red-800"
            >
              O&apos;chirish
            </button>
          </div>
        </div>
      ) : (
        <input
          type="file"
          accept="video/mp4,video/webm"
          onChange={handleFileChange}
          disabled={isUploading}
          className="rounded-md border border-gray-300 px-3 py-1.5 text-sm file:mr-2 file:rounded file:border-0 file:bg-gray-200 file:px-2 file:py-1 file:text-xs disabled:opacity-50"
        />
      )}

      {isUploading && <p className="text-xs text-gray-500">Yuklanmoqda...</p>}
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
