"use client";

const UploadBox = ({ onFileSelect }) => {

  const handleDrop = (event) => {
    event.preventDefault();

    const file = event.dataTransfer.files[0];

    if (file && file.type.startsWith("image/")) {
      onFileSelect({
        target: {
          files: [file],
        },
      });
    }
  };


  const handleDragOver = (event) => {
    event.preventDefault();
  };


  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="border-2 border-dashed border-gray-300 rounded-2xl p-10 flex flex-col items-center gap-5 hover:border-blue-500 transition"
    >

      <div className="text-5xl">
        🖼️
      </div>

      <h3 className="text-xl font-bold text-gray-900">
        Drag & Drop Your Image
      </h3>

      <p className="text-gray-600">
        or choose a file from your device
      </p>


      <label className="cursor-pointer bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">

        Choose Image

        <input
          type="file"
          accept="image/*"
          onChange={onFileSelect}
          className="hidden"
        />

      </label>


      <p className="text-sm text-gray-500">
        Supports JPG, PNG and WebP
      </p>

    </div>
  );
};

export default UploadBox;