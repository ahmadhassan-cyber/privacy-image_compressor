"use client";

const SettingsPanel = ({
  targetSize,
  setTargetSize,
  handleCompress,
  isCompressing,
}) => {
  return (
    <div className="mt-8 bg-white rounded-3xl shadow-lg border border-gray-200 p-8">

      <h2 className="text-2xl font-bold text-[#1A202C] mb-6">
        Compression Settings
      </h2>

      {/* Target Size */}
      <div className="mb-6">

        <label className="block text-gray-700 font-semibold mb-2">
          Target Size
        </label>

        <select
          value={targetSize}
          onChange={(e) => setTargetSize(e.target.value)}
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
          <option value="50">50 KB</option>
          <option value="100">100 KB</option>
          <option value="200">200 KB</option>
          <option value="500">500 KB</option>
          <option value="1024">1 MB</option>
          <option value="2048">2 MB</option>
          <option value="5120">5 MB</option>
          <option value="10240">10 MB</option>
          <option value="">Custom...</option>
        </select>

      </div>

      {/* Custom Size */}
      {targetSize === "" && (
        <div className="mb-6">

          <label className="block text-gray-700 font-semibold mb-2">
            Custom Size (KB)
          </label>

          <input
            type="number"
            placeholder="Enter target size in KB"
            onChange={(e) => setTargetSize(e.target.value)}
            className="
              w-full
              rounded-xl
              border
              border-gray-300
              bg-[#F4F6F8]
              px-4
              py-3
              focus:outline-none
              focus:ring-2
              focus:ring-[#0066FF]
            "
          />

        </div>
      )}

      {/* Automatic Quality */}
      <div className="rounded-2xl bg-blue-50 border border-blue-100 p-4 mb-8">

        <h3 className="font-semibold text-[#0066FF]">
          ⚡ Quality: Automatic
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Our compression engine automatically finds the best balance
          between image quality and file size.
        </p>

      </div>

      {/* Compress Button */}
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
        {isCompressing
  ? (
      <span className="flex items-center justify-center gap-2">
        <span className="animate-spin">
          ⚙️
        </span>

        Compressing...
      </span>
    )
  : "Compress Image"}
      </button>

    </div>
  );
};

export default SettingsPanel;