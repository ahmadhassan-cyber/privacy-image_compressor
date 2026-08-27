"use client";

interface ResizeResultProps {
  originalFile: File;
  originalPreview: string;
  resizedFile: File;
  resizedPreview: string;
  originalWidth: number;
  originalHeight: number;
  resizedWidth: number;
  resizedHeight: number;
  savedPercentage: number;
  onReset: () => void;
}

const ResizeResult = ({
  originalFile,
  originalPreview,
  resizedFile,
  resizedPreview,
  originalWidth,
  originalHeight,
  resizedWidth,
  resizedHeight,
  savedPercentage,
  onReset,
}: ResizeResultProps) => {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 sm:p-8">

      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Image Resized Successfully ✅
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
            className="w-full h-48 object-contain rounded-lg bg-gray-100"
          />

          <p className="mt-3 text-gray-700">
            {originalWidth} × {originalHeight}px
          </p>

          <p className="text-gray-700 truncate">
            {originalFile.name}
          </p>

          <p className="font-bold text-gray-900">
            {(originalFile.size / 1024).toFixed(2)} KB
          </p>

        </div>

        {/* Resized */}

        <div className="border rounded-xl p-4">

          <h3 className="font-semibold mb-3 text-gray-700">
            Resized
          </h3>

          <img
            src={resizedPreview}
            alt="Resized image"
            className="w-full h-48 object-contain rounded-lg bg-gray-100"
          />

          <p className="mt-3 text-gray-700">
            {resizedWidth} × {resizedHeight}px
          </p>

          <p className="text-gray-700 truncate">
            {resizedFile.name}
          </p>

          <p className="font-bold text-blue-600">
            {(resizedFile.size / 1024).toFixed(2)} KB
          </p>

        </div>

      </div>

      {/* File size change */}

      <div className="mt-6 bg-blue-50 rounded-xl p-5 text-center">

        <p className="text-gray-700">
          File size change
        </p>

        <p className="text-3xl font-bold text-blue-600">
          {savedPercentage.toFixed(1)}%
        </p>

      </div>

      {/* Download */}

      <a
        href={resizedPreview}
        download={resizedFile.name}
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
        "
      >
        Download Resized Image
      </a>

      {/* Reset */}

      <button
        type="button"
        onClick={onReset}
        className="
          mt-3
          w-full
          bg-gray-500
          hover:bg-gray-600
          py-3
          rounded-xl
          font-medium
        "
      >
        Resize Another Image
      </button>

    </div>
  );
};

export default ResizeResult;