"use client";

/* eslint-disable @next/next/no-img-element */

import { useRef, useState } from "react";
import { UploadCloud, X, CheckCircle } from "lucide-react";

interface ToolUploadProps {
  file: File | null;
  preview: string;
  width: number;
  height: number;
  disabled?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
}

export default function ToolUpload({
  file,
  preview,
  width,
  height,
  disabled = false,
  onSelect,
  onRemove,
}: ToolUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  return (
    <div className="min-w-0">
      <h2 className="mb-3 text-lg font-semibold text-gray-900">
        1. Select image
      </h2>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={disabled}
        aria-label="Select image"
        className="hidden"
        onChange={(event) => {
          const selected = event.target.files?.[0];
          if (selected) onSelect(selected);
          event.target.value = "";
        }}
      />

      {!file ? (
        <div
          onDragOver={(event) => {
            event.preventDefault();
            if (!disabled) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);

            const selected = event.dataTransfer.files?.[0];
            if (selected && !disabled) onSelect(selected);
          }}
          className={`flex min-h-48 flex-col items-center justify-center
            rounded-xl border-2 border-dashed p-5 text-center
            transition md:min-h-56 ${
              dragging
                ? "border-blue-600 bg-blue-50"
                : "border-blue-200 bg-gray-50"
            }`}
        >
          <UploadCloud className="mb-3 h-8 w-8 text-blue-600" />

          <p className="font-semibold text-gray-800">
            Drag and drop your image
          </p>

          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="mt-3 rounded-lg bg-blue-600 px-6 py-2.5
              font-semibold text-white hover:bg-blue-700
              disabled:opacity-50"
          >
            Select Image
          </button>

          <p className="mt-3 text-xs text-gray-500">
            Supports JPG, PNG and WebP
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-3">
            {preview && (
              <img
                src={preview}
                alt="Selected image"
                className="h-16 w-16 shrink-0 rounded-lg
                  bg-gray-100 object-contain"
              />
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-gray-900">
                {file.name}
              </p>

              <p className="mt-1 text-xs text-gray-600">
                {(file.size / 1024).toFixed(2)} KB
              </p>

              <p className="text-xs text-gray-600">
                {width > 0 && height > 0
                  ? `${width} x ${height} px`
                  : "Reading image..."}
              </p>
            </div>

            <button
              type="button"
              disabled={disabled}
              onClick={onRemove}
              aria-label="Remove selected image"
              className="rounded-lg p-2 text-gray-500
                hover:bg-red-50 hover:text-red-600
                disabled:opacity-50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {width > 0 && height > 0 && (
            <div className="mt-3 flex items-center gap-2
              text-sm text-green-700">
              <CheckCircle className="h-4 w-4" />
              Image ready
            </div>
          )}

          <button
            type="button"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
            className="mt-4 w-full rounded-lg border
          border-gray-300 py-2 text-sm font-bold
          text-gray-900 bg-white hover:bg-blue-50
          hover:border-blue-400 disabled:opacity-50"
          >
            Change Image
          </button>
        </div>
      )}
    </div>
  );
}