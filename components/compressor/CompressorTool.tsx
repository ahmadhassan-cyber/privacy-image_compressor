
"use client";

import { useEffect, useRef, useState } from "react";
import {
  UploadCloud,
  Image as ImageIcon,
  ShieldCheck,
  ChevronDown,
  Download,
  RefreshCw,
  Loader2,
  CheckCircle,
  AlertCircle,
  Minimize2,
  X,
} from "lucide-react";

import { compressImage } from "../../utils/compressImage";
import {
  getImageForCompressor,
  clearTransferredImage,
} from "../../utils/fileHandoff";

interface CompressorToolProps {
  initialTarget?: number;
}

const quickSizes = [20, 50, 100, 200];

const advancedSizes = [
  { label: "500 KB", value: 500 },
  { label: "1 MB", value: 1000 },
  { label: "2 MB", value: 2000 },
  { label: "5 MB", value: 5000 },
  { label: "10 MB", value: 10000 },
];

function formatSize(bytes: number) {
  return `${(bytes / 1000).toFixed(2)} KB`;
}

function LocalImage({
  file,
  alt,
  className,
}: {
  file: File;
  alt: string;
  className: string;
}) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    const url = URL.createObjectURL(file);
    image.src = url;

    return () => {
      image.removeAttribute("src");
      URL.revokeObjectURL(url);
    };
  }, [file]);

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={imageRef}
      alt={alt}
      className={className}
    />
  );
}

export default function CompressorTool({
  initialTarget = 100,
}: CompressorToolProps) {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<File | null>(null);
  const [target, setTarget] = useState(String(initialTarget));
  const [advanced, setAdvanced] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const toolRef = useRef<HTMLElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const selectionVersion = useRef(0);
  const runningRef = useRef(false);

  const targetNumber = Number(target);

  const validTarget =
    /^\d+$/.test(target) &&
    Number.isSafeInteger(targetNumber) &&
    targetNumber >= 10;

  useEffect(() => {
    let active = true;
    const version = selectionVersion.current;

    async function restoreTransferredImage() {
      try {
        const transferred = await getImageForCompressor();

        if (
          transferred &&
          active &&
          version === selectionVersion.current
        ) {
          setFile(transferred);
          await clearTransferredImage();
        }
      } catch {
        if (active && version === selectionVersion.current) {
          setError("Unable to restore the transferred image.");
        }
      }
    }

    void restoreTransferredImage();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!file) return;

    controlsRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }, [file]);

  useEffect(() => {
    if (!result) return;

    resultRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [result]);

  function selectFile(selected: File | undefined) {
    if (!selected || runningRef.current) return;

    selectionVersion.current += 1;

    if (!selected.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    if (selected.size === 0) {
      setError("The selected image is empty.");
      return;
    }

    setFile(selected);
    setResult(null);
    setError("");
  }

  function updateTarget(value: string) {
    if (runningRef.current) return;

    setTarget(value);
    setResult(null);
    setError("");
  }

  async function handleCompress() {
    if (!file || !validTarget || runningRef.current) return;

    runningRef.current = true;
    selectionVersion.current += 1;

    setBusy(true);
    setError("");
    setResult(null);

    try {
      const compressed = await compressImage(file, target);
      setResult(compressed);
      setAdvanced(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to compress this image. Please try again."
      );
    } finally {
      runningRef.current = false;
      setBusy(false);
    }
  }

  function reset() {
    if (runningRef.current) return;

    selectionVersion.current += 1;

    setFile(null);
    setResult(null);
    setError("");
    setAdvanced(false);
    setTarget(String(initialTarget));

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    toolRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  function downloadImage() {
    if (!result) return;

    const url = URL.createObjectURL(result);
    const link = document.createElement("a");

    link.href = url;
    link.download = result.name;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  const reduction =
    file && result
      ? (1 - result.size / file.size) * 100
      : 0;

  return (
    <section
      ref={toolRef}
      aria-label="Image compression tool"
      className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label="Select image file"
        className="hidden"
        disabled={busy}
        onChange={(event) => {
          selectFile(event.target.files?.[0]);
          event.target.value = "";
        }}
      />

      <div className="grid items-start gap-4 md:grid-cols-2 md:gap-6">

        {/* IMAGE SELECTION */}

        <div className="min-w-0">
          <h2 className="mb-2 text-sm font-semibold text-gray-900">
            1. Select image
          </h2>

          {!file ? (
            <div
              onDragOver={(event) => {
                event.preventDefault();
                if (!busy) setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                selectFile(event.dataTransfer.files[0]);
              }}
              className={`flex flex-col items-center justify-center rounded-xl border-2 border-dashed px-3 py-4 text-center transition md:min-h-56 ${
                dragging
                  ? "border-blue-600 bg-blue-100"
                  : "border-blue-200 bg-blue-50/50"
              }`}
            >
              <UploadCloud
                className="mb-2 h-8 w-8 text-blue-600"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                <ImageIcon className="h-5 w-5" />
                Select Image
              </button>

              <p className="mt-2 text-sm text-gray-600">
                or drag and drop
              </p>

              <p className="mt-1 text-xs text-gray-500">
                JPG, PNG, WebP and more
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-3">

                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-white">
                  <LocalImage
                    file={file}
                    alt="Selected image"
                    className="max-h-16 max-w-full rounded-md object-contain"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    title={file.name}
                    className="truncate text-sm font-semibold text-gray-900"
                  >
                    {file.name}
                  </p>

                  <p className="mt-1 text-xs text-gray-600">
                    {formatSize(file.size)}
                  </p>

                  <p className="mt-1 text-xs font-medium text-green-700">
                    Ready for compression
                  </p>
                </div>

                <button
                  type="button"
                  onClick={reset}
                  disabled={busy}
                  aria-label="Remove selected image"
                  className="shrink-0 rounded-lg p-2 text-gray-500 hover:bg-gray-200 disabled:opacity-50"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={() => inputRef.current?.click()}
                className="mt-3 text-sm font-medium text-blue-600 hover:underline disabled:opacity-50"
              >
                Choose a different image
              </button>
            </div>
          )}
        </div>

        {/* COMPRESSION CONTROLS */}

        <div
          ref={controlsRef}
          className="min-w-0 scroll-mt-24"
        >
          <fieldset disabled={busy}>
            <legend className="mb-2 text-sm font-semibold text-gray-900">
              2. Choose target file size
            </legend>

            <div className="grid grid-cols-4 gap-2">
              {quickSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={target === String(size)}
                  onClick={() => updateTarget(String(size))}
                  className={`rounded-lg border px-1 py-3 text-sm font-semibold transition ${
                    target === String(size)
                      ? "border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-400"
                  }`}
                >
                  {size} KB
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-expanded={advanced}
              aria-controls="advanced-compression-settings"
              onClick={() => setAdvanced(!advanced)}
              className="mt-3 flex w-full items-center justify-between rounded-lg border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Custom size / Advanced
              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  advanced ? "rotate-180" : ""
                }`}
              />
            </button>

            {advanced && (
              <div
                id="advanced-compression-settings"
                className="mt-2 rounded-lg border border-gray-200 p-3"
              >
                <div className="flex flex-wrap gap-2">
                  {advancedSizes.map((size) => (
                    <button
                      key={size.value}
                      type="button"
                      aria-pressed={target === String(size.value)}
                      onClick={() => updateTarget(String(size.value))}
                      className={`rounded-lg border px-3 py-2 text-sm ${
                        target === String(size.value)
                          ? "border-blue-600 bg-blue-50 text-blue-700"
                          : "border-gray-200 text-gray-700"
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>

                <label
                  htmlFor="custom-target"
                  className="mt-3 block text-sm font-medium text-gray-700"
                >
                  Custom target size (KB)
                </label>

                <input
                  id="custom-target"
                  type="number"
                  min="10"
                  step="1"
                  value={target}
                  aria-invalid={!validTarget}
                  onChange={(event) => updateTarget(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />

                {!validTarget && (
                  <p className="mt-2 text-xs text-red-600">
                    Enter a whole number of at least 10 KB.
                  </p>
                )}
              </div>
            )}
          </fieldset>

          <p className="mt-3 text-xs text-gray-600">
            Target: {validTarget ? `${targetNumber} KB` : "Invalid size"}
            {" | "}Automatic quality{" | "}JPEG output
          </p>

          {error && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleCompress}
            disabled={!file || !validTarget || busy}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#0066FF] px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {busy ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Compressing...
              </>
            ) : (
              <>
                <Minimize2 className="h-5 w-5" />
                {validTarget
                  ? `Compress to ${targetNumber} KB`
                  : "Compress Image"}
              </>
            )}
          </button>

          {!file && (
            <p className="mt-2 text-center text-xs text-gray-500">
              Select an image to start compression.
            </p>
          )}
        </div>
      </div>

      {/* PRIVACY NOTICE */}

      <div className="mt-4 flex items-center justify-center gap-2 border-t border-gray-100 pt-3 text-center text-xs text-gray-600">
        <ShieldCheck className="h-4 w-4 shrink-0 text-green-600" />
        Your images never leave your device.
      </div>

      {/* RESULT AND DOWNLOAD */}

      {file && result && (
        <div
          ref={resultRef}
          className="mt-4 scroll-mt-24 rounded-xl border border-green-200 bg-green-50/40 p-3 sm:p-5"
        >
          <div
            role="status"
            className="flex items-center gap-2 font-semibold text-green-700"
          >
            <CheckCircle className="h-5 w-5" />
            Compression Complete
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">

            <div className="rounded-lg bg-white p-2 text-center">
              <p className="text-xs text-gray-500">Original</p>
              <p className="mt-1 text-sm font-bold text-gray-900">
                {formatSize(file.size)}
              </p>
            </div>

            <div className="rounded-lg bg-white p-2 text-center">
              <p className="text-xs text-gray-500">Compressed</p>
              <p className="mt-1 text-sm font-bold text-green-700">
                {formatSize(result.size)}
              </p>
            </div>

            <div className="rounded-lg bg-white p-2 text-center">
              <p className="text-xs text-gray-500">
                {reduction >= 0 ? "Reduced" : "Increased"}
              </p>
              <p className={`mt-1 text-sm font-bold ${
                reduction >= 0 ? "text-green-700" : "text-amber-700"
              }`}>
                {Math.abs(reduction).toFixed(1)}%
              </p>
            </div>

          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">

            <button
              type="button"
              onClick={downloadImage}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-3 font-semibold text-white hover:bg-green-700"
            >
              <Download className="h-5 w-5" />
              Download Image
            </button>

            <button
              type="button"
              onClick={reset}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <RefreshCw className="h-4 w-4" />
              Compress Another Image
            </button>

          </div>

          {/* OPTIONAL IMAGE COMPARISON */}

          <details className="mt-4 rounded-lg border border-gray-200 bg-white">
            <summary className="cursor-pointer px-4 py-3 text-sm font-semibold text-gray-700">
              Compare original and compressed images
            </summary>

            <div className="grid grid-cols-2 gap-3 p-3">

              <div className="min-w-0 rounded-lg bg-gray-50 p-2">
                <h3 className="mb-2 text-center text-xs font-semibold text-gray-700">
                  Original
                </h3>

                <LocalImage
                  file={file}
                  alt="Original image"
                  className="mx-auto max-h-64 max-w-full rounded-lg object-contain"
                />
              </div>

              <div className="min-w-0 rounded-lg bg-gray-50 p-2">
                <h3 className="mb-2 text-center text-xs font-semibold text-green-700">
                  Compressed
                </h3>

                <LocalImage
                  file={result}
                  alt="Compressed image"
                  className="mx-auto max-h-64 max-w-full rounded-lg object-contain"
                />
              </div>

            </div>
          </details>
        </div>
      )}
    </section>
  );
}

