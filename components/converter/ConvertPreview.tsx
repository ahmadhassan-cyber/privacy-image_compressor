"use client";

interface ConvertPreviewProps {
  file: File;
  preview: string;
  width: number;
  height: number;
}

const ConvertPreview = ({
  file,
  preview,
  width,
  height,
}: ConvertPreviewProps) => {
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
          <span>Format</span>

          <span className="font-semibold text-blue-600">
            {file.type.replace("image/", "").toUpperCase()}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Dimensions</span>

          <span className="font-semibold text-blue-600">
            {width} × {height}px
          </span>
        </div>

        <div className="flex justify-between">
          <span>File Size</span>

          <span className="font-semibold text-blue-600">
            {(file.size / 1024).toFixed(2)} KB
          </span>
        </div>

      </div>
    </div>
  );
};

export default ConvertPreview;