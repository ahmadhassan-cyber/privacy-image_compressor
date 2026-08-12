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

  const targetBytes =
    Number(targetSize) * 1024;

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

  const compressedBlob =
    await binarySearchQuality(
      compress,
      targetBytes
    );

  return new File(
    [compressedBlob],
    `compressed-${file.name.replace(/\.[^/.]+$/, "")}.jpg`,
    {
      type: "image/jpeg",
    }
  );
}