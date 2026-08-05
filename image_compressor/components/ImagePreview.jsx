"use client";

import { useEffect, useState } from "react";

const ImagePreview = ({ file }) => {

  const [preview, setPreview] = useState(null);


  useEffect(() => {

    if (!file) return;

    const imageUrl = URL.createObjectURL(file);

    setPreview(imageUrl);


    return () => {
      URL.revokeObjectURL(imageUrl);
    };

  }, [file]);


  if (!file || !preview) {
    return null;
  }


  return (
    <div className="mt-8 bg-white rounded-xl shadow p-4 sm:p-6 overflow-hidden">

      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Image Preview
      </h2>


      <img
       src={preview}
       alt="Selected preview"
       className="w-full max-w-md h-auto rounded-lg mx-auto object-contain"/>


      <div className="mt-4 text-gray-800">

        <p>
          <strong>Name:</strong> {file.name}
        </p>

        <p>
          <strong>Size:</strong>{" "}
          {(file.size / 1024).toFixed(2)} KB
        </p>

      </div>

    </div>
  );
};


export default ImagePreview;
