"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  RefreshCw,
  CheckCircle,
  Loader2,
  AlertCircle,
  Minimize2,
} from "lucide-react";

import ToolUpload from "@/components/shared/ToolUpload";
import ToolPrivacy from "@/components/shared/ToolPrivacy";
import ToolComparison from "@/components/shared/ToolComparison";

import {
  convertImage,
  type OutputFormat,
} from "@/utils/convertImage";

import { resizeImage } from "@/utils/resizeImage";
import { storeImageForCompressor } from "@/utils/fileHandoff";

interface Props {
  mode: "convert" | "resize";
}

const formats: {
  label: string;
  value: OutputFormat;
}[] = [
  { label: "JPG", value: "image/jpeg" },
  { label: "PNG", value: "image/png" },
  { label: "WebP", value: "image/webp" },
];

const presets = [1920, 1280, 1080, 800, 600];

function formatSize(bytes: number) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

function formatType(type: string) {
  return type === "image/jpeg"
    ? "JPG"
    : type.replace("image/", "").toUpperCase();
}

function useObjectURL(file: File | null) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (!file) return;

    const objectURL = URL.createObjectURL(file);

    // Synchronize the browser object URL with the selected file.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUrl(objectURL);

    return () => URL.revokeObjectURL(objectURL);
  }, [file]);

  return file ? url : "";
}

export default function ImageToolWorkspace({ mode }: Props) {
  const router = useRouter();
  const isConverter = mode === "convert";

  const action = isConverter ? "Convert" : "Resize";
  const resultLabel = isConverter ? "Converted" : "Resized";

  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<File | null>(null);

  const [originalWidth, setOriginalWidth] = useState(0);
  const [originalHeight, setOriginalHeight] = useState(0);

  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const [resultWidth, setResultWidth] = useState(0);
  const [resultHeight, setResultHeight] = useState(0);

  const [maintainRatio, setMaintainRatio] = useState(true);
  const [outputFormat, setOutputFormat] =
    useState<OutputFormat>("image/png");

  const [busy, setBusy] = useState(false);
  const [reading, setReading] = useState(false);
  const [transferring, setTransferring] = useState(false);
  const [error, setError] = useState("");

  const preview = useObjectURL(file);
  const resultPreview = useObjectURL(result);

  const toolRef = useRef<HTMLElement>(null);
  const settingsRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const selectionVersion = useRef(0);
  const runningRef = useRef(false);

  const locked = busy || transferring;

  const aspectRatio =
    originalWidth > 0 && originalHeight > 0
      ? originalWidth / originalHeight
      : 1;

  const validDimensions =
    /^\d+$/.test(width) &&
    /^\d+$/.test(height) &&
    Number.isSafeInteger(Number(width)) &&
    Number.isSafeInteger(Number(height)) &&
    Number(width) > 0 &&
    Number(height) > 0;

  const canProcess =
    !!file &&
    !reading &&
    !locked &&
    originalWidth > 0 &&
    originalHeight > 0 &&
    (isConverter || validDimensions);

  useEffect(() => {
    if (file && !reading && originalWidth > 0) {
      settingsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [file, reading, originalWidth]);

  useEffect(() => {
    if (result && resultPreview) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [result, resultPreview]);

  useEffect(() => {
    return () => {
      selectionVersion.current += 1;
    };
  }, []);

  function clearResult() {
    setResult(null);
    setResultWidth(0);
    setResultHeight(0);
    setError("");
  }

  function selectFile(selected: File) {
    if (runningRef.current || locked) return;

    if (
      !["image/jpeg", "image/png", "image/webp"].includes(
        selected.type
      ) ||
      selected.size === 0
    ) {
      setError("Please select a valid JPG, PNG or WebP image.");
      return;
    }

    const version = ++selectionVersion.current;

    clearResult();

    setFile(selected);
    setOriginalWidth(0);
    setOriginalHeight(0);
    setWidth("");
    setHeight("");
    setReading(true);

    const url = URL.createObjectURL(selected);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);

      if (version !== selectionVersion.current) return;

      setOriginalWidth(image.naturalWidth);
      setOriginalHeight(image.naturalHeight);
      setWidth(String(image.naturalWidth));
      setHeight(String(image.naturalHeight));
      setReading(false);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);

      if (version !== selectionVersion.current) return;

      setFile(null);
      setReading(false);
      setError("Unable to read the selected image.");
    };

    image.src = url;
  }

  function reset() {
    if (runningRef.current || locked) return;

    selectionVersion.current += 1;

    setFile(null);
    clearResult();

    setOriginalWidth(0);
    setOriginalHeight(0);
    setWidth("");
    setHeight("");
    setMaintainRatio(true);
    setOutputFormat("image/png");
    setReading(false);

    toolRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function changeWidth(value: string) {
    if (!/^\d*$/.test(value)) return;

    clearResult();
    setWidth(value);

    if (maintainRatio && file && value !== "") {
      setHeight(
        String(Math.max(1, Math.round(Number(value) / aspectRatio)))
      );
    }
  }

  function changeHeight(value: string) {
    if (!/^\d*$/.test(value)) return;

    clearResult();
    setHeight(value);

    if (maintainRatio && file && value !== "") {
      setWidth(
        String(Math.max(1, Math.round(Number(value) * aspectRatio)))
      );
    }
  }

  function applyPreset(value: number) {
    clearResult();

    setWidth(String(value));
    setHeight(
      String(Math.max(1, Math.round(value / aspectRatio)))
    );
  }

  async function processImage() {
    if (!file || !canProcess || runningRef.current) return;

    runningRef.current = true;

    clearResult();
    setBusy(true);

    try {
      const targetWidth = Number(width);
      const targetHeight = Number(height);

      const processed = isConverter
        ? await convertImage(file, outputFormat)
        : await resizeImage(file, targetWidth, targetHeight);

      setResultWidth(
        isConverter ? originalWidth : targetWidth
      );

      setResultHeight(
        isConverter ? originalHeight : targetHeight
      );

      setResult(processed);
    } catch (processingError) {
      setError(
        processingError instanceof Error
          ? processingError.message
          : `Unable to ${mode} the image. Please try again.`
      );
    } finally {
      runningRef.current = false;
      setBusy(false);
    }
  }

  async function openCompressor() {
    if (!result || transferring || runningRef.current) return;

    runningRef.current = true;
    setTransferring(true);
    setError("");

    try {
      await storeImageForCompressor(result);
      router.push("/");
    } catch (transferError) {
      setError(
        transferError instanceof Error
          ? transferError.message
          : "Unable to open the compressor."
      );

      setTransferring(false);
    } finally {
      runningRef.current = false;
    }
  }

  const sizeChange =
    file && result
      ? ((result.size - file.size) / file.size) * 100
      : 0;

  return (
    <section
      ref={toolRef}
      className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5 text-gray-900"
    >
      <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">
        <ToolUpload
          file={file}
          preview={preview}
          width={originalWidth}
          height={originalHeight}
          disabled={locked}
          onSelect={selectFile}
          onRemove={reset}
        />

        <div ref={settingsRef} className="scroll-mt-24 min-w-0">
          <fieldset disabled={locked}>
            <legend className="mb-3 text-lg font-semibold text-gray-900">
              2. {isConverter
                ? "Choose output format"
                : "Choose dimensions"}
            </legend>

            {isConverter ? (
              <>
                <div className="grid grid-cols-3 gap-2">
                  {formats.map((format) => (
                    <button
                      key={format.value}
                      type="button"
                      aria-pressed={outputFormat === format.value}
                      onClick={() => {
                        clearResult();
                        setOutputFormat(format.value);
                      }}
                      className={`rounded-lg border py-3 text-sm font-semibold transition ${
                        outputFormat === format.value
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-gray-300 text-gray-900 font-bold hover:border-blue-400 hover:bg-blue-50"
                      }`}
                    >
                      {format.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
                  {outputFormat === "image/jpeg" &&
                    "JPG is widely supported and suitable for photographs. Transparent areas become white."}

                  {outputFormat === "image/png" &&
                    "PNG supports transparency and lossless encoding. The output file may be larger."}

                  {outputFormat === "image/webp" &&
                    "WebP is a modern image format that supports transparency and efficient compression."}
                </div>

                <p className="mt-3 text-xs text-gray-600">
                  Original image dimensions will be preserved.
                </p>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="resize-width"
                      className="mb-2 block text-sm font-bold text-gray-900"
                    >
                      Width (px)
                    </label>

                    <input
                      id="resize-width"
                      type="text"
                      inputMode="numeric"
                      value={width}
                      disabled={!file || reading}
                      placeholder="Width"
                      onChange={(event) =>
                        changeWidth(event.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300
                      px-3 py-2.5 font-bold text-gray-900 bg-white
                    placeholder:text-gray-500 focus:border-blue-600
                      focus:outline-none disabled:bg-gray-50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="resize-height"
                      className="mb-2 block text-sm font-bold text-gray-900"
                    >
                      Height (px)
                    </label>

                    <input
                      id="resize-height"
                      type="text"
                      inputMode="numeric"
                      value={height}
                      disabled={!file || reading}
                      placeholder="Height"
                      onChange={(event) =>
                        changeHeight(event.target.value)
                      }
                      className="w-full rounded-lg border border-gray-300
                      px-3 py-2.5 font-bold text-gray-900 bg-white
                    placeholder:text-gray-500 focus:border-blue-600
                      focus:outline-none disabled:bg-gray-50"
                    />
                  </div>
                </div>

                <label className="mt-3 flex items-center gap-2 text-sm font-medium text-gray-700">
                  <input
                    type="checkbox"
                    checked={maintainRatio}
                    onChange={(event) => {
                      clearResult();
                      setMaintainRatio(event.target.checked);

                      if (
                        event.target.checked &&
                        file &&
                        Number(width) > 0
                      ) {
                        setHeight(
                          String(
                            Math.max(
                              1,
                              Math.round(Number(width) / aspectRatio)
                            )
                          )
                        );
                      }
                    }}
                    className="h-4 w-4 accent-blue-600"
                  />

                  Maintain aspect ratio
                </label>

                <details className="mt-4 rounded-lg border border-gray-200 p-3">
                  <summary className="cursor-pointer text-sm font-bold text-gray-900">
                    Quick width presets
                  </summary>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {presets.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        disabled={!file || reading}
                        onClick={() => applyPreset(preset)}
                        className="rounded-lg border border-gray-300 px-3 py-2
                        text-xs font-bold text-gray-900
                      hover:bg-blue-50 disabled:opacity-50"
                      >
                        {preset}px
                      </button>
                    ))}
                  </div>

                  <p className="mt-2 text-xs text-gray-500">
                    Presets preserve the original aspect ratio.
                  </p>
                </details>
              </>
            )}
          </fieldset>

          {error && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={processImage}
            disabled={!canProcess}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
          >
            {busy || reading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <RefreshCw className="h-5 w-5" />
            )}

            {reading
              ? "Reading image..."
              : busy
                ? isConverter
                  ? "Converting..."
                  : "Resizing..."
                : !file
                  ? "Select an image first"
                  : `${action} Image`}
          </button>

          <ToolPrivacy />
        </div>
      </div>

      {file && result && resultPreview && (
        <div
          ref={resultRef}
          className="mt-6 scroll-mt-24 border-t border-gray-200 pt-5"
        >
          <div
            role="status"
            className="flex items-center gap-2 text-green-700"
          >
            <CheckCircle className="h-6 w-6" />

            <h2 className="text-lg font-bold">
              Image {resultLabel} Successfully
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-xs text-gray-600">
                Original size
              </p>

              <p className="mt-1 wrap-break-word text-sm font-bold">
                {formatSize(file.size)}
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-3 text-center">
              <p className="text-xs text-gray-600">
                New size
              </p>

              <p className="mt-1 wrap-break-word text-sm font-bold text-blue-700">
                {formatSize(result.size)}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-3 text-center">
              <p className="text-xs text-gray-600">
                Size change
              </p>

              <p className="mt-1 text-sm font-bold">
                {sizeChange > 0 ? "+" : ""}
                {sizeChange.toFixed(1)}%
              </p>
            </div>
          </div>

          <div className="mt-3 rounded-lg bg-gray-50 p-3 text-center text-sm font-bold text-gray-900">
            {isConverter
              ? `${formatType(file.type)} to ${formatType(result.type)}`
              : `${originalWidth} x ${originalHeight} to ${resultWidth} x ${resultHeight} px`}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href={resultPreview}
              download={result.name}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-5 w-5" />
              Download Image
            </a>

            <button
              type="button"
              onClick={reset}
              disabled={locked}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-4 py-3 font-bold text-gray-900 hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw className="h-4 w-4" />
              {action} Another Image
            </button>
          </div>

          {isConverter && (
            <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <p className="text-sm font-medium text-gray-800">
                Need a smaller file?
              </p>

              {sizeChange > 0 && (
                <p className="mt-1 text-xs text-gray-600">
                  The converted image is larger than the original.
                  You can compress it to a smaller file size.
                </p>
              )}

              <button
                type="button"
                disabled={locked}
                onClick={openCompressor}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-blue-300 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100 disabled:opacity-50"
              >
                <Minimize2 className="h-4 w-4" />

                {transferring
                  ? "Opening Compressor..."
                  : "Compress This Image"}
              </button>

              <p className="mt-2 text-center text-xs text-gray-600">
                Your image is transferred locally on your device.
              </p>
            </div>
          )}

          <ToolComparison
            originalFile={file}
            originalPreview={preview}
            resultFile={result}
            resultPreview={resultPreview}
            resultLabel={resultLabel}
          />
        </div>
      )}
    </section>
  );
}