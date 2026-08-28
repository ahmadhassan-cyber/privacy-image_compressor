"use client";

interface ConvertUploadProps {
  onFileSelect: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;

  onDrop: (
    event: React.DragEvent<HTMLDivElement>
  ) => void;
}

const ConvertUpload = ({
  onFileSelect,
  onDrop,
}: ConvertUploadProps) => {
  const handleDragOver = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={handleDragOver}
      className="
        bg-white
        border-2
        border-dashed
        border-blue-300
        hover:border-[#0066FF]
        hover:bg-blue-50
        transition
        rounded-3xl
        p-8
        md:p-12
        text-center
        shadow-lg
      "
    >
      <div className="text-6xl mb-5">
        🔄
      </div>

      <h2 className="text-2xl md:text-3xl font-bold text-[#1A202C]">
        Drag & Drop Image Here
      </h2>

      <p className="mt-3 text-gray-600">
        or choose an image from your device
      </p>

      <label
        htmlFor="convert-image-upload"
        className="
          inline-block
          mt-6
          cursor-pointer
          bg-[#0066FF]
          hover:bg-blue-700
          text-white
          font-semibold
          px-10
          py-4
          rounded-xl
          transition
          shadow-lg
        "
      >
        Choose Image

        <input
          id="convert-image-upload"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={onFileSelect}
          className="hidden"
        />
      </label>

      <div className="mt-8 flex justify-center gap-3 flex-wrap">
        <span className="bg-gray-400 px-4 py-2 rounded-full text-sm">
          JPG
        </span>

        <span className="bg-gray-400 px-4 py-2 rounded-full text-sm">
          PNG
        </span>

        <span className="bg-gray-400 px-4 py-2 rounded-full text-sm">
          WEBP
        </span>
      </div>

      <p className="mt-6 text-sm text-gray-600">
        🔒 Image processing happens in your browser
      </p>
    </div>
  );
};

export default ConvertUpload;