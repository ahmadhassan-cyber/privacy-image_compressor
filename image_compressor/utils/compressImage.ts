import { loadImage } from "./imageUtils";
import { createCanvas } from "./canvas";
import { binarySearchQuality } from "./binarySearch";

export async function compressImage(
  file: File,
  targetSize: string = "100"
): Promise<File> {

  const image = await loadImage(file);

  let width = image.width;
  let height = image.height;

  const maxDimension = 1920;

  if (width > maxDimension || height > maxDimension) {
    const ratio = Math.min(
      maxDimension / width,
      maxDimension / height
    );

    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const canvas = createCanvas(
    image,
    width,
    height
  );

  const targetBytes = Number(targetSize) * 1024;

  const compress = (
    quality: number
  ): Promise<Blob> => {

    return new Promise((resolve, reject) => {

      canvas.toBlob(
        (blob) => {

          if (blob) {
            resolve(blob);
          } else {
            reject(
              new Error("Compression failed")
            );
          }

        },
        "image/jpeg",
        quality
      );

    });

  };

  // ===== DEBUG START =====

  console.log("Original File");
  console.log({
    name: file.name,
    type: file.type,
    sizeKB: (file.size / 1024).toFixed(2),
    width,
    height,
    targetSize,
    targetBytes,
  });

  const q100 = await compress(1.0);
  const q90 = await compress(0.9);
  const q80 = await compress(0.8);
  const q70 = await compress(0.7);
  const q50 = await compress(0.5);

  console.table({
    q100: (q100.size / 1024).toFixed(2),
    q90: (q90.size / 1024).toFixed(2),
    q80: (q80.size / 1024).toFixed(2),
    q70: (q70.size / 1024).toFixed(2),
    q50: (q50.size / 1024).toFixed(2),
  });

  // ===== DEBUG END =====

  const compressedBlob =
    await binarySearchQuality(
      compress,
      targetBytes
    );

  return new File(
    [compressedBlob],
    `compressed-${file.name}`,
    {
      type: "image/jpeg",
    }
  );

}