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

  const uploadRef =
    useRef<HTMLDivElement | null>(null);

  const converterRef =
    useRef<HTMLDivElement | null>(null);

  const resultRef =
    useRef<HTMLDivElement | null>(null);

  const previewURLRef =
    useRef<string>("");

  const convertedURLRef =
    useRef<string>("");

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

  const loadImage = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError(
        "Please select a valid image file."
      );
      return;
    }

    setError("");

    if (previewURLRef.current) {
      URL.revokeObjectURL(
        previewURLRef.current
      );
    }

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

  const handleFileSelect = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file =
      event.target.files?.[0];

    if (file) {
      loadImage(file);
    }

    event.target.value = "";
  };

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

  const handleFormatChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setOutputFormat(
      event.target.value as OutputFormat
    );
  };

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

      convertedURLRef.current =
        resultURL;

      setConvertedFile(result);
      setConvertedPreview(resultURL);

      requestAnimationFrame(() => {
        scrollToSection(resultRef);
      });
    } catch (conversionError) {
      console.error(
        conversionError
      );

      setError(
        conversionError instanceof Error
          ? conversionError.message
          : "Image conversion failed."
      );
    } finally {
      setIsConverting(false);
    }
  };

  const handleReset = () => {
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

    setSelectedFile(null);
    setPreview("");
    setWidth(0);
    setHeight(0);
    setConvertedFile(null);
    setConvertedPreview("");
    setError("");
    setIsConverting(false);

    requestAnimationFrame(() => {
      scrollToSection(uploadRef);
    });
  };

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

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-center">
            {error}
          </div>
        )}

        <div
          ref={converterRef}
          className="scroll-mt-6"
        >
          {selectedFile &&
            !convertedFile && (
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
                  onFormatChange={
                    handleFormatChange
                  }
                  onConvert={
                    handleConvert
                  }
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

        <div
          ref={resultRef}
          className="scroll-mt-6"
        >
          {selectedFile &&
            convertedFile && (
              <ConvertResult
                originalFile={selectedFile}
                originalPreview={preview}
                convertedFile={convertedFile}
                convertedPreview={
                  convertedPreview
                }
                onReset={handleReset}
              />
            )}
        </div>

      </div>
    </main>
  );
}