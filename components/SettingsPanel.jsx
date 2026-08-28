"use client";

import { useState } from "react";

const PRESET_SIZES = [
  { label: "50 KB", value: "50" },
  { label: "100 KB", value: "100" },
  { label: "200 KB", value: "200" },
  { label: "500 KB", value: "500" },
  { label: "1 MB", value: "1024" },
  { label: "2 MB", value: "2048" },
  { label: "5 MB", value: "5120" },
  { label: "10 MB", value: "10240" },
];

const SettingsPanel = ({
  targetSize,
  setTargetSize,
  handleCompress,
  isCompressing,
}) => {
  const isPreset = PRESET_SIZES.some(
    (preset) => preset.value === targetSize
  );

  const [mode, setMode] = useState(isPreset ? "preset" : "custom");
  const [customValue, setCustomValue] = useState(
    isPreset ? "" : targetSize || ""
  );

  const handlePresetChange = (value) => {
    setMode("preset");
    setTargetSize(value);
  };

  const handleModeChange = (event) => {
    const value = event.target.value;

    if (value === "custom") {
      setMode("custom");

      if (customValue !== "") {
        setTargetSize(customValue);
      } else {
        setTargetSize("");
      }

      return;
    }

    handlePresetChange(value);
  };

  const handleCustomChange = (event) => {
    const value = event.target.value;

    if (value === "") {
      setCustomValue("");
      setTargetSize("");
      return;
    }

    if (!/^\d+$/.test(value)) {
      return;
    }

    setCustomValue(value);
    setTargetSize(value);
  };

  return (
    <div className="mt-8 bg-white rounded-3xl shadow-lg border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-[#1A202C] mb-6">
        Compression Settings
      </h2>
      <p className="mb-4 text-xs text-gray-500">
        Diagnostic build: TARGET-UI-001
      </p>

      <div className="mb-6">
        <label
          htmlFor="compression-target"
          className="block text-gray-700 font-semibold mb-2"
        >
          Target Size
        </label>

        <select
          id="compression-target"
          value={mode === "custom" ? "custom" : targetSize}
          onChange={handleModeChange}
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
          {PRESET_SIZES.map((preset) => (
            <option key={preset.value} value={preset.value}>
              {preset.label}
            </option>
          ))}

          <option value="custom">Custom...</option>
        </select>
      </div>

      {mode === "custom" && (
        <div className="mb-6">
          <label
            htmlFor="custom-target-size"
            className="block text-gray-700 font-semibold mb-2"
          >
            Custom Size (KB)
          </label>

          <input
            id="custom-target-size"
            type="number"
            min="10"
            step="1"
            value={customValue}
            onChange={handleCustomChange}
            placeholder="Enter target size in KB"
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
          />

          {customValue !== "" && Number(customValue) < 10 && (
            <p className="mt-2 text-sm text-red-600">
              Please enter a target of at least 10 KB.
            </p>
          )}
        </div>
      )}

      <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 mb-8">
        <h3 className="font-semibold text-[#0066FF]">
          ⚡ Quality: Automatic
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Our compression engine automatically finds the best balance
          between image quality and file size.
        </p>
      </div>

      <button
        onClick={handleCompress}
        disabled={isCompressing}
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
        {isCompressing ? (
          <span className="flex items-center justify-center gap-2">
            <span className="animate-spin">⚙️</span>
            Compressing...
          </span>
        ) : (
          "Compress Image"
        )}
      </button>
    </div>
  );
};

export default SettingsPanel;