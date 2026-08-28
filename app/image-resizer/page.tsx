"use client";

import { useEffect, useRef, useState } from "react";

import ResizeUpload from "@/components/resizer/ResizeUpload";
import ResizePreview from "@/components/resizer/ResizePreview";
import ResizeSettings from "@/components/resizer/ResizeSettings";
import ResizeResult from "@/components/resizer/ResizeResult";

import { resizeImage } from "@/utils/resizeImage";

export default function ImageResizerPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  const [originalWidth, setOriginalWidth] = useState(0);
  const [originalHeight, setOriginalHeight] = useState(0);

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const [maintainRatio, setMaintainRatio] = useState(true);

  const [resizedFile, setResizedFile] = useState<File | null>(null);
  const [resizedPreview, setResizedPreview] = useState("");

  const [isResizing, setIsResizing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const uploadRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const aspectRatio =
    originalWidth > 0 && originalHeight > 0
      ? originalWidth / originalHeight
      : 1;

  /*
   * Scroll to settings after an image is selected.
   */
  useEffect(() => {
    if (selectedFile) {
      settingsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [selectedFile]);

  /*
   * Scroll to result after resizing.
   */
  useEffect(() => {
    if (resizedFile) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [resizedFile]);

  /*
   * Clean up object URLs when the component unmounts
   * or when preview URLs change.
   */
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }

      if (resizedPreview) {
        URL.revokeObjectURL(resizedPreview);
      }
    };
  }, [preview, resizedPreview]);

  /*
   * Load and inspect the selected image.
   */
  const loadSelectedImage = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file.");
      return;
    }

    setErrorMessage("");
    setSelectedFile(file);

    setResizedFile(null);
    setResizedPreview("");

    const imageURL = URL.createObjectURL(file);

    setPreview(imageURL);

    const image = new Image();

    image.onload = () => {
      setOriginalWidth(image.naturalWidth);
      setOriginalHeight(image.naturalHeight);

      setWidth(String(image.naturalWidth));
      setHeight(String(image.naturalHeight));
    };

    image.onerror = () => {
      setErrorMessage("Unable to read this image.");
      URL.revokeObjectURL(imageURL);
    };

    image.src = imageURL;
  };

  /*
   * File input handler.
   */
  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      loadSelectedImage(file);
    }
  };

  /*
   * Drag-and-drop handler.
   */
  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    const file = event.dataTransfer.files?.[0];

    if (file) {
      loadSelectedImage(file);
    }
  };

  /*
   * Width input handler.
   */
  const handleWidthChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    if (!/^\d*$/.test(value)) {
      return;
    }

    setWidth(value);

    if (maintainRatio && value !== "") {
      const newWidth = Number(value);
      const newHeight = Math.round(newWidth / aspectRatio);

      setHeight(String(newHeight));
    }
  };

  /*
   * Height input handler.
   */
  const handleHeightChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;

    if (!/^\d*$/.test(value)) {
      return;
    }

    setHeight(value);

    if (maintainRatio && value !== "") {
      const newHeight = Number(value);
      const newWidth = Math.round(newHeight * aspectRatio);

      setWidth(String(newWidth));
    }
  };

  /*
   * Maintain aspect ratio checkbox.
   */
  const handleMaintainRatioChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setMaintainRatio(event.target.checked);
  };

  /*
   * Quick size preset.
   */
  const handlePreset = (presetWidth: number) => {
    const presetHeight = Math.round(
      presetWidth / aspectRatio
    );

    setWidth(String(presetWidth));
    setHeight(String(presetHeight));
  };

  /*
   * Resize the image using the reusable utility.
   */
  const handleResize = async () => {
    if (!selectedFile) {
      return;
    }

    const targetWidth = Number(width);
    const targetHeight = Number(height);

    if (
      !Number.isFinite(targetWidth) ||
      !Number.isFinite(targetHeight) ||
      targetWidth <= 0 ||
      targetHeight <= 0
    ) {
      setErrorMessage(
        "Please enter valid width and height values."
      );
      return;
    }

    setIsResizing(true);
    setErrorMessage("");
    setResizedFile(null);
    setResizedPreview("");

    try {
      const result = await resizeImage(
        selectedFile,
        targetWidth,
        targetHeight
      );

      const resultURL = URL.createObjectURL(result);

      setResizedFile(result);
      setResizedPreview(resultURL);
    } catch (error) {
      console.error("Resize failed:", error);

      setErrorMessage(
        "Image resizing failed. Please try again."
      );
    } finally {
      setIsResizing(false);
    }
  };

  /*
   * Reset the entire resizer state.
   */
  const handleReset = () => {
    setSelectedFile(null);
    setPreview("");

    setResizedFile(null);
    setResizedPreview("");

    setOriginalWidth(0);
    setOriginalHeight(0);

    setWidth("");
    setHeight("");

    setMaintainRatio(true);
    setErrorMessage("");

    requestAnimationFrame(() => {
      uploadRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const savedPercentage =
    selectedFile && resizedFile
      ? 100 -
        (resizedFile.size / selectedFile.size) * 100
      : 0;

  return (
    <main className="min-h-screen bg-[#F4F6F8] px-6 py-8">
      <section className="max-w-4xl mx-auto">

        {/* Hero */}

        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1A202C] mb-4">
            Resize Images Online
          </h1>

          <p className="text-lg text-gray-600">
            Resize JPG, PNG and WebP images to your desired dimensions.
            <br />
            Fast ⚡ • Free 💵 • Secure 🔒
          </p>
        </div>

        {/* Upload */}

        <div ref={uploadRef}>
          <ResizeUpload
            onFileSelect={handleFileSelect}
            onDrop={handleDrop}
          />
        </div>

        {/* Error */}

        {errorMessage && (
          <div className="mt-5 bg-red-50 text-red-700 border border-red-200 rounded-xl p-4 text-center">
            {errorMessage}
          </div>
        )}

        {/* Preview */}

        {selectedFile && preview && (
          <ResizePreview
            file={selectedFile}
            preview={preview}
            originalWidth={originalWidth}
            originalHeight={originalHeight}
          />
        )}

        {/* Settings */}

        {selectedFile && (
          <div ref={settingsRef}>
            <ResizeSettings
              width={width}
              height={height}
              maintainRatio={maintainRatio}
              isResizing={isResizing}
              aspectRatio={aspectRatio}
              onWidthChange={handleWidthChange}
              onHeightChange={handleHeightChange}
              onMaintainRatioChange={handleMaintainRatioChange}
              onPreset={handlePreset}
              onResize={handleResize}
            />
          </div>
        )}

        {/* Result */}

        {selectedFile && resizedFile && resizedPreview && (
          <div ref={resultRef}>
            <ResizeResult
              originalFile={selectedFile}
              originalPreview={preview}
              resizedFile={resizedFile}
              resizedPreview={resizedPreview}
              originalWidth={originalWidth}
              originalHeight={originalHeight}
              resizedWidth={Number(width)}
              resizedHeight={Number(height)}
              savedPercentage={savedPercentage}
              onReset={handleReset}
            />
          </div>
        )}

        {/* Privacy */}

        <div className="mt-12 bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-[#1A202C] text-center">
            🔒 Your Privacy Matters
          </h2>

          <div className="mt-8 grid md:grid-cols-2 gap-5">
            <p className="text-gray-600">
              ✓ Images are processed directly in your browser.
            </p>

            <p className="text-gray-600">
              ✓ Your images never leave your device.
            </p>

            <p className="text-gray-600">
              ✓ No account required.
            </p>

            <p className="text-gray-600">
              ✓ Free to use.
            </p>
          </div>
        </div>

      </section>
    </main>
  );
}
