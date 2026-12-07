/* eslint-disable @next/next/no-img-element */

import { ChevronDown } from "lucide-react";

interface ToolComparisonProps {
  originalFile: File;
  originalPreview: string;
  resultFile: File;
  resultPreview: string;
  resultLabel: string;
}

export default function ToolComparison({
  originalFile,
  originalPreview,
  resultFile,
  resultPreview,
  resultLabel,
}: ToolComparisonProps) {
  return (
    <details className="mt-4 rounded-xl border border-gray-200 text-gray-900">
      <summary className="flex cursor-pointer list-none
        items-center justify-between p-4 font-bold text-gray-900">

        Compare Original and Result

        <ChevronDown className="h-5 w-5 text-gray-500" />

      </summary>

      <div className="grid grid-cols-2 gap-3 p-3 sm:p-4">
        <div className="min-w-0 rounded-lg border p-3">
          <h3 className="mb-2 text-sm font-semibold">
            Original
          </h3>

          <img
            src={originalPreview}
            alt="Original image"
            className="h-32 w-full rounded-lg
              bg-gray-100 object-contain sm:h-48"
          />

          <p className="mt-2 truncate text-xs text-gray-600">
            {originalFile.name}
          </p>

          <p className="mt-1 text-sm font-semibold">
            {(originalFile.size / 1024).toFixed(2)} KB
          </p>
        </div>

        <div className="min-w-0 rounded-lg border p-3">
          <h3 className="mb-2 text-sm font-semibold">
            {resultLabel}
          </h3>

          <img
            src={resultPreview}
            alt={`${resultLabel} image`}
            className="h-32 w-full rounded-lg
              bg-gray-100 object-contain sm:h-48"
          />

          <p className="mt-2 truncate text-xs text-gray-600">
            {resultFile.name}
          </p>

          <p className="mt-1 text-sm font-semibold text-blue-600">
            {(resultFile.size / 1024).toFixed(2)} KB
          </p>
        </div>
      </div>
    </details>
  );
}