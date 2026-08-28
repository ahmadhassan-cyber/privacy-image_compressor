"use client";

interface ResizePreviewProps {
  file: File;
  preview: string;
  originalWidth: number;
  originalHeight: number;
}

const ResizePreview = ({
  file,
  preview,
  originalWidth,
  originalHeight,
}: ResizePreviewProps) => {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 sm:p-8">

      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Selected Image
      </h2>

      <div className="bg-gray-100 rounded-xl p-4 flex justify-center">
        <img
          src={preview}
          alt="Selected image"
          className="max-h-80 w-auto rounded-lg object-contain"
        />
      </div>

      <div className="mt-5 space-y-3 text-gray-700">

        <div className="flex justify-between gap-4">
          <span>File Name</span>

          <span className="font-medium truncate">
            {file.name}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Original Dimensions</span>

          <span className="font-semibold text-blue-600">
            {originalWidth} × {originalHeight}px
          </span>
        </div>

        <div className="flex justify-between">
          <span>Original Size</span>

          <span className="font-semibold text-blue-600">
            {(file.size / 1024).toFixed(2)} KB
          </span>
        </div>

      </div>

    </div>
  );
};

export default ResizePreview;