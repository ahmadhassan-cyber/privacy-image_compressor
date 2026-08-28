"use client";

import { OutputFormat } from "@/utils/convertImage";

interface ConvertSettingsProps {
  outputFormat: OutputFormat;
  isConverting: boolean;

  onFormatChange: (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => void;

  onConvert: () => void;
}

const ConvertSettings = ({
  outputFormat,
  isConverting,
  onFormatChange,
  onConvert,
}: ConvertSettingsProps) => {
  return (
    <div className="mt-8 bg-white rounded-3xl shadow-lg border border-gray-200 p-8">

      <h2 className="text-2xl font-bold text-[#1A202C] mb-6">
        Conversion Settings
      </h2>

      <div className="mb-7">

        <label
          htmlFor="output-format"
          className="block text-gray-700 font-semibold mb-2"
        >
          Convert To
        </label>

        <select
          id="output-format"
          value={outputFormat}
          onChange={onFormatChange}
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            bg-[#F4F6F8]
            px-4
            py-3
            text-[#1A202C]
            focus:outline-none
            focus:ring-2
            focus:ring-[#0066FF]
          "
        >
          <option value="image/jpeg">
            JPG / JPEG
          </option>

          <option value="image/png">
            PNG
          </option>

          <option value="image/webp">
            WEBP
          </option>
        </select>

      </div>

      <div className="bg-blue-50 rounded-xl p-4 mb-7">
        <p className="text-sm text-gray-700">
          Your image will be converted to the selected
          format while keeping its original dimensions.
        </p>
      </div>

      <button
        type="button"
        onClick={onConvert}
        disabled={isConverting}
        className="
          w-full
          bg-[#0066FF]
          hover:bg-blue-700
          disabled:bg-gray-400
          text-white
          font-semibold
          py-4
          rounded-xl
          transition
          shadow-lg
        "
      >
        {isConverting
          ? "Converting..."
          : "Convert Image"}
      </button>

    </div>
  );
};

export default ConvertSettings;