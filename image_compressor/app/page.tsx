"use client";

import { useState } from "react";
import UploadBox from "@/components/UploadBox";
import ImagePreview from "@/components/ImagePreview";
import SettingsPanel from "@/components/SettingsPanel";
import { compressImage } from "../utils/compressImage";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [quality, setQuality] = useState(80);
  const [targetSize, setTargetSize] = useState("");
  const [compressedImage, setCompressedImage] = useState<File | Blob | null>(null);
  const [isCompressing, setIsCompressing] = useState(false);

  const handleCompress = async () => {

  if (!selectedFile) return;

  setIsCompressing(true);

  try {

    const compressedBlob = await compressImage(
      selectedFile,
      targetSize
    );


    const compressedFile = new File(
      [compressedBlob],
      selectedFile.name,
      {
        type: "image/jpeg",
      }
    );


    setCompressedImage(compressedFile);


  } catch (error) {

    console.error("Compression failed:", error);

  } finally {

    setIsCompressing(false);

  }

};
  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (file) {
      setSelectedFile(file);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-12">

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto text-center">

        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Compress Images.
          <br />
          Keep Them Private.
        </h1>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Reduce image size without uploading your files.
          Your images stay safely inside your browser.
        </p>


        {/* Upload Card */}
        <div className="bg-white rounded-2xl shadow-lg p-10">

          <UploadBox onFileSelect={handleFileSelect} />

          {selectedFile && (
          <ImagePreview file={selectedFile} />
          )}
          {selectedFile && (
          <SettingsPanel
             quality={quality}
             setQuality={setQuality}
             targetSize={targetSize}
             setTargetSize={setTargetSize}
             handleCompress={handleCompress}
             isCompressing={isCompressing}/>
          )}

         
        {compressedImage && selectedFile && (
  <div className="mt-8 bg-green-50 p-6 rounded-xl">

    <h2 className="text-xl font-bold text-green-700">
      Compression Completed ✅
    </h2>

    <div className="mt-4 space-y-2 text-gray-700">

      <p>
        Original Size:{" "}
        {(selectedFile.size / 1024).toFixed(2)} KB
      </p>

      <p>
        Compressed Size:{" "}
        {(compressedImage.size / 1024).toFixed(2)} KB
      </p>

      <p>
        Saved:{" "}
        {(
          100 -
          (compressedImage.size / selectedFile.size) * 100
        ).toFixed(1)}
        %
      </p>

    </div>

    <a
      href={URL.createObjectURL(compressedImage)}
      download={`compressed-${selectedFile.name}`}
      className="inline-block mt-5 bg-blue-600 text-white px-5 py-2 rounded-lg"
    >
      Download Image
    </a>

    <button
      onClick={() => {
        setSelectedFile(null);
        setCompressedImage(null);
      }}
      className="ml-4 mt-5 bg-gray-200 px-5 py-2 rounded-lg"
    >
      Compress Another Image
    </button>

  </div>
)}

        </div>


        {/* Trust Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          <div className="bg-white p-6 rounded-xl shadow">
            🔒
            <h3 className="font-bold mt-3">
              Private
            </h3>
            <p className="text-gray-600">
              Images never leave your device.
            </p>
          </div>


          <div className="bg-white p-6 rounded-xl shadow">
            ⚡
            <h3 className="font-bold mt-3">
              Fast
            </h3>
            <p className="text-gray-600">
              Browser-based processing.
            </p>
          </div>


          <div className="bg-white p-6 rounded-xl shadow">
            🌎
            <h3 className="font-bold mt-3">
              Anywhere
            </h3>
            <p className="text-gray-600">
              Works on modern browsers.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}