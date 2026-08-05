"use client";

import imageCompression from "browser-image-compression";
import { useState } from "react";

const ImageCompressor = ({ file }) => {

  const [compressedFile, setCompressedFile] = useState(null);
  const [loading, setLoading] = useState(false);


  const compressImage = async () => {

    if (!file) return;

    try {

      setLoading(true);

      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 1920,
        useWebWorker: true,
      };


      const compressed = await imageCompression(
        file,
        options
      );


      setCompressedFile(compressed);

      console.log("Original:", file.size);
      console.log("Compressed:", compressed.size);


    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }

  };


  return (
    <div className="mt-8 bg-white rounded-xl shadow p-6">

      <h2 className="text-xl font-bold mb-4">
        Compression
      </h2>


      <button
        onClick={compressImage}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >

        {loading ? "Compressing..." : "Compress Image"}

      </button>


      {compressedFile && (
        <p className="mt-4 text-green-600">
          Compression completed!
        </p>
      )}

    </div>
  );
};


export default ImageCompressor;