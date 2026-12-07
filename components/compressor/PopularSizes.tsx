
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import {
  compressionPages,
  compressionSizes,
  type CompressionSize,
} from "../../config/compressionPages";

interface PopularSizesProps {
  currentSize?: CompressionSize;
}

export default function PopularSizes({
  currentSize,
}: PopularSizesProps) {
  return (
    <section className="mt-10">
      <h2 className="text-center text-2xl font-bold text-gray-900">
        Popular Compression Sizes
      </h2>

      <p className="mt-2 text-center text-sm text-gray-600">
        Choose the file size you need.
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {compressionSizes
          .filter((size) => size !== currentSize)
          .map((size) => (
            <Link
              key={size}
              href={`/${compressionPages[size].slug}`}
              className="group rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-500 hover:shadow-sm"
            >
              <p className="text-sm text-gray-600">
                Compress image to
              </p>

              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="text-xl font-bold text-blue-600">
                  {size} KB
                </span>

                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-blue-600 transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
      </div>
    </section>
  );
}
