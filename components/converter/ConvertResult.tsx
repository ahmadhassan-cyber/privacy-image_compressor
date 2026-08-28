"use client";

interface ConvertResultProps {
  originalFile: File;
  originalPreview: string;
  convertedFile: File;
  convertedPreview: string;
  onReset: () => void;
}

const ConvertResult = ({
  originalFile,
  originalPreview,
  convertedFile,
  convertedPreview,
  onReset,
}: ConvertResultProps) => {
  const originalFormat = originalFile.type
    .replace("image/", "")
    .toUpperCase();

  const convertedFormat = convertedFile.type
    .replace("image/", "")
    .toUpperCase();

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 sm:p-8">

      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
        Image Converted Successfully ✅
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
            {(originalFile.size / 1024).toFixed(2)} KB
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
            {(convertedFile.size / 1024).toFixed(2)} KB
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
          bg-gray-500
          hover:bg-gray-600
          py-3
          rounded-xl
          font-medium
        "
      >
        Convert Another Image
      </button>

    </div>
  );
};

export default ConvertResult;