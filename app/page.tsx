"use client";

import { useEffect, useRef, useState } from "react";
import {
  getImageForCompressor,
  clearTransferredImage,
} from "../utils/fileHandoff";

import UploadBox from "@/components/UploadBox";
import ImagePreview from "@/components/ImagePreview";
import SettingsPanel from "@/components/SettingsPanel";
import ResultCard from "@/components/ResultCard";
import { compressImage } from "../utils/compressImage";
// import Footer from "@/components/Footer";

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [quality, setQuality] = useState(80);

  const [targetSize, setTargetSize] = useState("");

  const [compressedImage, setCompressedImage] = useState<File | null>(null);

  const [isCompressing, setIsCompressing] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  // Navigation targets
  const uploadRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  // Scroll to compression settings after an image is selected
  useEffect(() => {
  let isMounted = true;

  const loadTransferredImage = async () => {
    try {
      const transferredFile =
        await getImageForCompressor();

      if (!transferredFile) {
        return;
      }

      if (!isMounted) {
        return;
      }

      setSelectedFile(transferredFile);
      setCompressedImage(null);
      setErrorMessage("");
      setTargetSize("");

      /*
       * The file is now safely inside
       * React state, so the temporary
       * IndexedDB handoff can be removed.
       */
      await clearTransferredImage();
    } catch (error) {
      console.error(
        "Unable to load transferred image:",
        error
      );
    }
  };

  loadTransferredImage();

  return () => {
    isMounted = false;
  };
}, []);
  
  useEffect(() => {
  if (selectedFile) {
    settingsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}, [selectedFile]);

  // Scroll to result after compression completes
  useEffect(() => {
    if (compressedImage) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [compressedImage]);

  const handleCompress = async () => {
    if (!selectedFile) return;

    setIsCompressing(true);
    setErrorMessage("");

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

      setErrorMessage(
        "Compression failed. Please try again."
      );
    } finally {
      setIsCompressing(false);
    }
  };

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setSelectedFile(file);
      setCompressedImage(null);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setCompressedImage(null);
    setTargetSize("");
    setErrorMessage("");

    // Return the user to the beginning of the workflow
    requestAnimationFrame(() => {
      uploadRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <>
      <main
        className="
          min-h-screen
          bg-[#F4F6F8]
          px-6
          py-8
        "
      >
        <section
          className="
            max-w-4xl
            mx-auto
            text-center
          "
        >
          {/* Hero */}

          <h2
            className="
              text-4xl
              md:text-5xl
              font-bold
              text-[#1A202C]
              mb-4
            "
          >
            Compress Images Online
          </h2>

          <p
            className="
              text-lg
              text-gray-600
              mb-8
            "
          >
            Reduce image size while keeping quality.

            <br />

            Fast ✈️ • Free 💵 • Secure 🔒
          </p>

          {/* Main Tool Card */}

          <div
            className="
              text-gray-600
              rounded-2xl
              shadow-lg
              p-6
              md:p-10
            "
          >
            {/* Upload Section */}

            <div
              ref={uploadRef}
              className="scroll-mt-24"
            >
              <UploadBox
                onFileSelect={handleFileSelect}
              />
            </div>

            {/* Image Preview */}

            {selectedFile && (
              <ImagePreview file={selectedFile} />
            )}

            {/* Compression Settings */}

            {selectedFile && (
              <div
                ref={settingsRef}
                className="scroll-mt-24"
              >
                <SettingsPanel
                  targetSize={targetSize}
                  setTargetSize={setTargetSize}
                  handleCompress={handleCompress}
                  isCompressing={isCompressing}
                />
              </div>
            )}

            {/* Result */}

            {compressedImage && selectedFile && (
              <div
                ref={resultRef}
                className="scroll-mt-24"
              >
                <ResultCard
                  originalFile={selectedFile}
                  compressedFile={compressedImage}
                  onReset={handleReset}
                />
              </div>
            )}
          </div>

          {/* Trust Section */}

          <div
            className="
              mt-12
              text-gray-600
              rounded-2xl
              shadow-sm
              p-8
            "
          >
            <h2
              className="
                text-2xl
                font-bold
                text-[#1A202C]
                text-center
              "
            >
              🔒 Your Privacy Matters
            </h2>

            <div
              className="
                mt-8
                grid
                md:grid-cols-2
                gap-5
              "
            >
              <div
                className="
                  flex
                  gap-3
                  items-start
                "
              >
                <span className="text-xl">
                  ✓
                </span>

                <p className="text-gray-600">
                  Images are processed securely in your browser.
                </p>
              </div>

              <div
                className="
                  flex
                  gap-3
                  items-start
                "
              >
                <span className="text-xl">
                  ✓
                </span>

                <p className="text-gray-600">
                  Your photos are never sold or shared.
                </p>
              </div>

              <div
                className="
                  flex
                  gap-3
                  items-start
                "
              >
                <span className="text-xl">
                  ✓
                </span>

                <p className="text-gray-600">
                  No account required. Use it instantly.
                </p>
              </div>

              <div
                className="
                  flex
                  gap-3
                  items-start
                "
              >
                <span className="text-xl">
                  ✓
                </span>

                <p className="text-gray-600">
                  Your images never leave your device.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}