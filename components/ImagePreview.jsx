
"use client";

import { useEffect, useRef } from "react";

const ImagePreview = ({ file }) => {
  const imageRef = useRef(null);

  useEffect(() => {
    const image = imageRef.current;

    if (!file || !image) return;

    const url = URL.createObjectURL(file);

    image.src = url;

    return () => {
      image.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!file) {
    return null;
  }

  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6 sm:p-8">

      <h2 className="text-xl font-bold text-gray-900 mb-5">
        Selected Image
      </h2>

      <div className="bg-gray-100 rounded-xl p-4 flex justify-center">

        <img
          ref={imageRef}
          alt="Selected image"
          className="max-h-80 w-auto rounded-lg object-contain"
        />

      </div>

      <div className="mt-5 space-y-3">

        <div className="flex justify-between text-gray-700">

          <span>File Name</span>

          <span className="font-medium truncate ml-4">
            {file.name}
          </span>

        </div>

        <div className="flex justify-between text-gray-700">

          <span>Original Size</span>

          <span className="font-semibold text-blue-600">
            {(file.size / 1024).toFixed(2)} KB
          </span>

        </div>

      </div>

      <div className="mt-6 bg-blue-50 text-blue-700 rounded-xl p-4 text-sm">

        Ready for compression

        <br />

        Your image will be processed securely.

      </div>

    </div>
  );
};

export default ImagePreview;

