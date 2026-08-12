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
    className="
      border-2
      border-dashed
      border-blue-300
      bg-white
      hover:border-[#0066FF]
      hover:bg-blue-50
      transition-all
      duration-300
      rounded-3xl
      p-8
      md:p-12
      text-center
      cursor-pointer
    "
  >

    <div className="text-6xl mb-5">
      🖼️
    </div>


    <h2 className="
      text-2xl
      md:text-3xl
      font-bold
      text-[#1A202C]
    ">
      Drag & Drop Image Here
    </h2>


    <p className="
      mt-3
      text-gray-500
    ">
      or choose an image from your device
    </p>


    <label
  htmlFor="image-upload"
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
    id="image-upload"
    name="image-upload"
    type="file"
    accept="image/*"
    onChange={onFileSelect}
    className="hidden"
  />

</label>


    <div className="
      mt-8
      flex
      justify-center
      gap-3
      flex-wrap
    ">

      <span className="
        bg-gray-100
        px-4
        py-2
        rounded-full
        text-sm
      ">
        JPG
      </span>


      <span className="
        bg-gray-100
        px-4
        py-2
        rounded-full
        text-sm
      ">
        PNG
      </span>


      <span className="
        bg-gray-100
        px-4
        py-2
        rounded-full
        text-sm
      ">
        WEBP
      </span>

    </div>


    <p className="
      mt-6
      text-sm
      text-gray-500
    ">
      🔒 Images are processed securely
    </p>


  </div>
);
};
export default UploadBox;