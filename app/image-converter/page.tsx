"use client";

import { useEffect, useRef, useState } from "react";

import ConvertUpload from "@/components/converter/ConvertUpload";
import ConvertPreview from "@/components/converter/ConvertPreview";
import ConvertSettings from "@/components/converter/ConvertSettings";
import ConvertResult from "@/components/converter/ConvertResult";

import {
  convertImage,
  type OutputFormat,
} from "@/utils/convertImage";

export default function ImageConverterPage() {
  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
    useState<string>("");

  const [width, setWidth] =
    useState<number>(0);

  const [height, setHeight] =
    useState<number>(0);

  const [outputFormat, setOutputFormat] =
    useState<OutputFormat>("image/png");

  const [convertedFile, setConvertedFile] =
    useState<File | null>(null);

  const [convertedPreview, setConvertedPreview] =
    useState<string>("");

  const [isConverting, setIsConverting] =
    useState(false);

  const [error, setError] =
    useState<string>("");

  /*
   * Scroll targets
   */
  const uploadRef =
    useRef<HTMLDivElement | null>(null);

  const converterRef =
    useRef<HTMLDivElement | null>(null);

  const resultRef =
    useRef<HTMLDivElement | null>(null);

  /*
   * Keep track of object URLs so we can
   * safely revoke them when they are no
   * longer needed.
   */
  const previewURLRef =
    useRef<string>("");

  const convertedURLRef =
    useRef<string>("");

  /*
   * Smooth scrolling helper
   */
  const scrollToSection = (
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    requestAnimationFrame(() => {
      ref.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  /*
   * Load selected image
   */
  const loadImage = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError(
        "Please select a valid image file."
      );
      return;
    }

    setError("");

    /*
     * Clean up the previous preview URL
     * before creating a new one.
     */
    if (previewURLRef.current) {
      URL.revokeObjectURL(
        previewURLRef.current
      );
    }

    /*
     * Clean up an old converted image
     * if the user chooses another image.
     */
    if (convertedURLRef.current) {
      URL.revokeObjectURL(
        convertedURLRef.current
      );
      convertedURLRef.current = "";
    }

    const imageURL =
      URL.createObjectURL(file);

    previewURLRef.current = imageURL;

    setSelectedFile(file);
    setPreview(imageURL);
    setConvertedFile(null);
    setConvertedPreview("");
    setWidth(0);
    setHeight(0);

    const image = new Image();

    image.onload = () => {
      setWidth(image.naturalWidth);
      setHeight(image.naturalHeight);

      /*
       * IMPORTANT:
       * Do NOT revoke imageURL here.
       *
       * This URL is being used by the
       * preview <img>. Revoking it here
       * would make the original image
       * disappear from the Result section.
       */

      requestAnimationFrame(() => {
        scrollToSection(converterRef);
      });
    };

    image.onerror = () => {
      setError(
        "Unable to load the selected image."
      );

      URL.revokeObjectURL(imageURL);

      if (
        previewURLRef.current === imageURL
      ) {
        previewURLRef.current = "";
      }

      setPreview("");
      setSelectedFile(null);
    };

    image.src = imageURL;
  };

  /*
   * File input handler
   */
  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (file) {
      loadImage(file);
    }

    /*
     * Allows the user to select the
     * same file again after resetting.
     */
    event.target.value = "";
  };

  /*
   * Drag and drop handler
   */
  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();

    const file =
      event.dataTransfer.files?.[0];

    if (file) {
      loadImage(file);
    }
  };

  /*
   * Output format handler
   */
  const handleFormatChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setOutputFormat(
      event.target.value as OutputFormat
    );
  };

  /*
   * Convert image
   */
  const handleConvert = async () => {
    if (!selectedFile) {
      setError(
        "Please select an image first."
      );
      return;
    }

    setError("");
    setIsConverting(true);

    try {
      /*
       * Clean up any previous converted
       * preview before creating a new one.
       */
      if (convertedURLRef.current) {
        URL.revokeObjectURL(
          convertedURLRef.current
        );
        convertedURLRef.current = "";
      }

      const result = await convertImage(
        selectedFile,
        outputFormat
      );

      const resultURL =
        URL.createObjectURL(result);

      convertedURLRef.current = resultURL;

      setConvertedFile(result);
      setConvertedPreview(resultURL);

      /*
       * Wait until the Result section
       * has been rendered, then scroll to it.
       */
      requestAnimationFrame(() => {
        scrollToSection(resultRef);
      });
    } catch (conversionError) {
      console.error(conversionError);

      setError(
        conversionError instanceof Error
          ? conversionError.message
          : "Image conversion failed."
      );
    } finally {
      setIsConverting(false);
    }
  };

  /*
   * Reset converter
   */
  const handleReset = () => {
    /*
     * Clean up current object URLs.
     */
    if (previewURLRef.current) {
      URL.revokeObjectURL(
        previewURLRef.current
      );
      previewURLRef.current = "";
    }

    if (convertedURLRef.current) {
      URL.revokeObjectURL(
        convertedURLRef.current
      );
      convertedURLRef.current = "";
    }

    /*
     * Reset state.
     */
    setSelectedFile(null);
    setPreview("");
    setWidth(0);
    setHeight(0);
    setConvertedFile(null);
    setConvertedPreview("");
    setError("");
    setIsConverting(false);

    /*
     * Return the user to the upload
     * section instead of leaving them
     * near the footer.
     */
    requestAnimationFrame(() => {
      scrollToSection(uploadRef);
    });
  };

  /*
   * Final cleanup when the page is
   * actually unmounted.
   */
  useEffect(() => {
    return () => {
      if (previewURLRef.current) {
        URL.revokeObjectURL(
          previewURLRef.current
        );
      }

      if (convertedURLRef.current) {
        URL.revokeObjectURL(
          convertedURLRef.current
        );
      }
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#F4F6F8] py-12 px-4">
      <div className="max-w-4xl mx-auto">

        {/* =========================
            UPLOAD SECTION
        ========================== */}

        <div ref={uploadRef}>
          <div className="text-center mb-10">

            <h1 className="text-4xl md:text-5xl font-bold text-[#1A202C]">
              Image Converter
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              Convert JPG, PNG and WebP images
              directly in your browser.
            </p>

            <p className="mt-2 text-sm text-gray-500">
              🔒 Your images never leave your device.
            </p>

          </div>

          {!selectedFile && (
            <ConvertUpload
              onFileSelect={handleFileSelect}
              onDrop={handleDrop}
            />
          )}
        </div>

        {/* =========================
            ERROR
        ========================== */}

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-center">
            {error}
          </div>
        )}

        {/* =========================
            CONVERTER SECTION
        ========================== */}

        <div ref={converterRef} className="scroll-mt-6">
          {selectedFile && !convertedFile && (
            <>
              <ConvertPreview
                file={selectedFile}
                preview={preview}
                width={width}
                height={height}
              />

              <ConvertSettings
                outputFormat={outputFormat}
                isConverting={isConverting}
                onFormatChange={handleFormatChange}
                onConvert={handleConvert}
              />

              <button
                type="button"
                onClick={handleReset}
                className="
                  mt-4
                  w-full
                  bg-gray-100
                  hover:bg-gray-200
                  text-gray-700
                  py-3
                  rounded-xl
                  font-medium
                  transition
                "
              >
                Choose Different Image
              </button>
            </>
          )}
        </div>

        {/* =========================
            RESULT SECTION
        ========================== */}

        <div ref={resultRef} className="scroll-mt-6">
          {selectedFile && convertedFile && (
            <ConvertResult
              originalFile={selectedFile}
              originalPreview={preview}
              convertedFile={convertedFile}
              convertedPreview={convertedPreview}
              onReset={handleReset}
            />
          )}
        </div>

      </div>
    </main>
  );
}