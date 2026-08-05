"use client";

const SettingsPanel = ({
  quality,
  setQuality,
  targetSize,
  setTargetSize,
  handleCompress,
  isCompressing,
}) => {

  const sizes = [
    "100",
    "200",
    "500",
    "1024",
  ];


  return (
    <div className="mt-8 bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Compression Settings
      </h2>


      <h3 className="font-medium text-gray-700 mb-3">
        Choose Target Size
      </h3>


      <div className="grid grid-cols-2 gap-3 mb-6">

        {sizes.map((size) => (

          <button
            key={size}
            onClick={() => setTargetSize(size)}
            className={`px-4 py-2 rounded-lg border ${
              targetSize === size
                ? "bg-blue-600 text-white"
                : "bg-gray-100"
            }`}
          >

            Under {size === "1024" ? "1 MB" : `${size} KB`}

          </button>

        ))}

      </div>


      <h3 className="font-medium text-gray-700 mb-3">
        Custom Size (KB)
      </h3>


      <input
        type="number"
        value={targetSize}
        onChange={(e) => setTargetSize(e.target.value)}
        placeholder="Enter size"
        className="w-full border rounded-lg p-3 mb-6"
      />


      <h3 className="font-medium text-gray-700 mb-3">
        Quality: {quality}%
      </h3>


      <input
        type="range"
        min="10"
        max="100"
        value={quality}
        onChange={(e) => setQuality(Number(e.target.value))}
        className="w-full mb-6"
      />


      <button
        onClick={handleCompress}
        disabled={isCompressing}
        className="w-full bg-blue-600 text-white py-3 rounded-lg"
      >

        {isCompressing
          ? "Compressing..."
          : "Compress Image"}

      </button>


    </div>
  );
};


export default SettingsPanel;