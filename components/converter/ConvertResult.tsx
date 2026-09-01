"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { storeImageForCompressor } from "@/utils/fileHandoff";

interface ConvertResultProps {
  originalFile: File;
  originalPreview: string;
  convertedFile: File;
  convertedPreview: string;
  onReset: () => void;
}

const formatBytes = (bytes: number): string => {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  const kb = bytes / 1024;

  if (kb < 1024) {
    return `${kb.toFixed(2)} KB`;
  }

  return `${(kb / 1024).toFixed(2)} MB`;
};

const getSizeDifference = (
  originalSize: number,
  convertedSize: number
): number => {
  if (originalSize === 0) {
    return 0;
  }

  return (
    ((convertedSize - originalSize) / originalSize) * 100
  );
};

const ConvertResult = ({
  originalFile,
  originalPreview,
  convertedFile,
  convertedPreview,
  onReset,
}: ConvertResultProps) => {
  const router = useRouter();

  const [isOpeningCompressor, setIsOpeningCompressor] =
    useState(false);

  const [handoffError, setHandoffError] =
    useState("");

  const originalFormat = originalFile.type
    .replace("image/", "")
    .toUpperCase();

  const convertedFormat = convertedFile.type
    .replace("image/", "")
    .toUpperCase();

  const originalSize = originalFile.size;
  const convertedSize = convertedFile.size;

  const sizeDifference = getSizeDifference(
    originalSize,
    convertedSize
  );

  const convertedIsLarger =
    convertedSize > originalSize;

  const convertedIsSmaller =
    convertedSize < originalSize;

  const reductionPercentage = convertedIsSmaller
    ? ((originalSize - convertedSize) / originalSize) * 100
    : 0;

  const handleOpenCompressor = async () => {
    if (isOpeningCompressor) {
      return;
    }

    setIsOpeningCompressor(true);
    setHandoffError("");

    try {
      /*
       * Store the converted image locally.
       *
       * The image is NOT uploaded to a server.
       */
      await storeImageForCompressor(convertedFile);

      /*
       * Open the existing image compressor.
       */
      router.push("/");
    } catch (error) {
      console.error(
        "Unable to open compressor:",
        error
      );

      setHandoffError(
        error instanceof Error
          ? error.message
          : "Unable to open the image compressor."
      );

      setIsOpeningCompressor(false);
    }
  };

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 sm:p-8">

      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Image Converted Successfully
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {/* Original */}

        <div className="border rounded-xl p-4">

          <h3 className="font-semibold mb-3 text-gray-700">
            Original
          </h3>

          <img
            src={originalPreview}
            alt="Original image"
            className="
              w-full
              h-48
              object-contain
              rounded-lg
              bg-gray-100
            "
          />

          <p className="mt-3 text-gray-700">
            Format: {originalFormat}
          </p>

          <p className="text-gray-700 truncate">
            {originalFile.name}
          </p>

          <p className="font-bold text-gray-900">
            {formatBytes(originalSize)}
          </p>

        </div>

        {/* Converted */}

        <div className="border rounded-xl p-4">

          <h3 className="font-semibold mb-3 text-gray-700">
            Converted
          </h3>

          <img
            src={convertedPreview}
            alt="Converted image"
            className="
              w-full
              h-48
              object-contain
              rounded-lg
              bg-gray-100
            "
          />

          <p className="mt-3 text-gray-700">
            Format: {convertedFormat}
          </p>

          <p className="text-gray-700 truncate">
            {convertedFile.name}
          </p>

          <p className="font-bold text-blue-600">
            {formatBytes(convertedSize)}
          </p>

        </div>

      </div>

      {/* Conversion information */}

      <div className="mt-6 bg-blue-50 rounded-xl p-5 text-center">

        <p className="text-gray-700">
          Conversion
        </p>

        <p className="text-2xl font-bold text-blue-600">
          {originalFormat} → {convertedFormat}
        </p>

      </div>

      {/* Smaller result */}

      {convertedIsSmaller && (
        <div className="mt-5 bg-green-50 border border-green-200 rounded-xl p-5 text-center">

          <p className="font-semibold text-green-800">
            Your converted image is{" "}
            {reductionPercentage.toFixed(1)}% smaller.
          </p>

          <p className="mt-1 text-sm text-green-700">
            {formatBytes(originalSize)} →{" "}
            {formatBytes(convertedSize)}
          </p>

        </div>
      )}

      {/* Larger result */}

      {convertedIsLarger && (
        <div className="mt-5 bg-amber-50 border border-amber-200 rounded-xl p-5">

          <p className="font-semibold text-amber-900">
            The converted {convertedFormat} is larger than the original.
          </p>

          <p className="mt-2 text-sm text-amber-800">
            {originalFormat} → {convertedFormat} increased
            the file size by{" "}
            {sizeDifference.toFixed(1)}%.
          </p>

          {originalFormat === "JPEG" &&
            convertedFormat === "PNG" && (
              <p className="mt-2 text-sm text-amber-800">
                PNG uses lossless encoding, while JPEG uses
                lossy compression. Converting a JPEG to PNG
                can therefore produce a much larger file.
              </p>
            )}

          <div className="mt-5">

            <p className="text-sm font-medium text-gray-800 mb-3">
              Need a smaller file?
            </p>

            <button
              type="button"
              onClick={handleOpenCompressor}
              disabled={isOpeningCompressor}
              className="
                w-full
                bg-[#0066FF]
                hover:bg-blue-700
                disabled:bg-gray-400
                disabled:cursor-not-allowed
                text-white
                py-3
                rounded-xl
                font-semibold
                transition
              "
            >
              {isOpeningCompressor
                ? "Opening Image Compressor..."
                : "Open Image Compressor →"}
            </button>

            {handoffError && (
              <p className="mt-3 text-sm text-red-700 text-center">
                {handoffError}
              </p>
            )}

            <p className="mt-3 text-xs text-gray-600 text-center">
              Your converted image will be transferred
              locally to the compressor. It never leaves
              your device.
            </p>

          </div>

        </div>
      )}

      {/* Same size */}

      {!convertedIsLarger && !convertedIsSmaller && (
        <div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-5 text-center">

          <p className="font-semibold text-gray-800">
            File size remained approximately the same.
          </p>

          <p className="mt-1 text-sm text-gray-600">
            {formatBytes(originalSize)} →{" "}
            {formatBytes(convertedSize)}
          </p>

        </div>
      )}

      {/* Download */}

      <a
        href={convertedPreview}
        download={convertedFile.name}
        className="
          block
          mt-6
          text-center
          bg-blue-600
          hover:bg-blue-700
          text-white
          py-3
          rounded-xl
          font-semibold
          transition
        "
      >
        Download Converted Image
      </a>

      {/* Reset */}

      <button
        type="button"
        onClick={onReset}
        className="
          mt-3
          w-full
          bg-gray-100
          hover:bg-gray-200
          text-gray-700
          py-3
          rounded-xl
          font-medium
          transition
        "
      >
        Convert Another Image
      </button>

    </div>
  );
};

export default ConvertResult;