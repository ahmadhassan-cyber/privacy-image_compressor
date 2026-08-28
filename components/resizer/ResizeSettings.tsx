"use client";

interface ResizeSettingsProps {
  width: string;
  height: string;
  maintainRatio: boolean;
  isResizing: boolean;
  aspectRatio: number;

  onWidthChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onHeightChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onMaintainRatioChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onPreset: (presetWidth: number) => void;

  onResize: () => void;
}

const ResizeSettings = ({
  width,
  height,
  maintainRatio,
  isResizing,
  aspectRatio,
  onWidthChange,
  onHeightChange,
  onMaintainRatioChange,
  onPreset,
  onResize,
}: ResizeSettingsProps) => {
  return (
    <div className="mt-8 bg-white rounded-3xl shadow-lg border border-gray-200 p-8">

      <h2 className="text-2xl font-bold text-[#1A202C] mb-6">
        Resize Settings
      </h2>

      {/* Width */}

      <div className="mb-5">

        <label
          htmlFor="resize-width"
          className="block text-gray-700 font-semibold mb-2"
        >
          Width (px)
        </label>

        <input
          id="resize-width"
          type="number"
          min="1"
          value={width}
          onChange={onWidthChange}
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

      </div>

      {/* Height */}

      <div className="mb-5">

        <label
          htmlFor="resize-height"
          className="block text-gray-700 font-semibold mb-2"
        >
          Height (px)
        </label>

        <input
          id="resize-height"
          type="number"
          min="1"
          value={height}
          onChange={onHeightChange}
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

      </div>

      {/* Maintain aspect ratio */}

      <label className="flex items-center gap-3 mb-7 cursor-pointer">

        <input
          type="checkbox"
          checked={maintainRatio}
          onChange={onMaintainRatioChange}
          className="w-5 h-5"
        />

        <span className="font-medium text-gray-700">
          🔒 Maintain aspect ratio
        </span>

      </label>

      {/* Quick sizes */}

      <div className="mb-8">

        <h3 className="font-semibold text-gray-700 mb-3">
          Quick Sizes
        </h3>

        <div className="flex flex-wrap gap-3">

          {[1920, 1280, 1080, 800, 600].map(
            (preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onPreset(preset)}
                className="
                  px-4
                  py-2
                  rounded-xl
                  bg-gray-100
                  hover:bg-blue-100
                  text-gray-700
                  font-medium
                  transition
                "
              >
                {preset}px
              </button>
            )
          )}

        </div>

      </div>

      {/* Resize button */}

      <button
        type="button"
        onClick={onResize}
        disabled={isResizing}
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
        {isResizing
          ? "Resizing..."
          : "Resize Image"}
      </button>

    </div>
  );
};

export default ResizeSettings;