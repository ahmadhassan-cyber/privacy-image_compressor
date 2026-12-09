import { loadImage } from "./imageUtils";
import { createCanvas } from "./canvas";
import { binarySearchQuality } from "./binarySearch";

export async function compressImage(
  file: File,
  targetSize: string = "100"
): Promise<File> {

  const image = await loadImage(file);

  const targetBytes = Math.floor(Number(targetSize) * 1000);

  if (!Number.isFinite(targetBytes) || targetBytes <= 0) {
    throw new Error("Invalid target size");
  }

  let width = image.width;
  let height = image.height;

  const maxDimension = 1920;

  // First limit the maximum resolution.
  if (width > maxDimension || height > maxDimension) {

    const ratio = Math.min(
      maxDimension / width,
      maxDimension / height
    );

    width = Math.round(width * ratio);
    height = Math.round(height * ratio);
  }

  const minDimension = 320;

  // We may need multiple resolution reductions for
  // difficult images such as high-detail camera photos.
  for (let attempt = 0; attempt < 12; attempt++) {

    const canvas = createCanvas(
      image,
      width,
      height
    );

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

    // SUCCESS:
    // The final file is actually within the requested target.
    if (compressedBlob.size <= targetBytes) {

      return new File(
        [compressedBlob],
        `compressed-${file.name.replace(/\.[^/.]+$/, "")}.jpg`,
        {
          type: "image/jpeg",
        }
      );
    }

    // Still too large.
    // Reduce resolution and try again.
    const scale = 0.85;

    const newWidth = Math.round(width * scale);
    const newHeight = Math.round(height * scale);

    // Prevent endlessly shrinking an image.
    if (
      newWidth < minDimension ||
      newHeight < minDimension
    ) {
      break;
    }

    width = newWidth;
    height = newHeight;
  }

  // Final attempt at the minimum practical resolution.
  const finalCanvas = createCanvas(
    image,
    width,
    height
  );

  const finalBlob = await new Promise<Blob>(
    (resolve, reject) => {

      finalCanvas.toBlob(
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
        0.05
      );

    }
  );

  if (finalBlob.size > targetBytes) {
    throw new Error(
      `Unable to compress image below ${targetSize} KB`
    );
  }

  return new File(
    [finalBlob],
    `compressed-${file.name.replace(/\.[^/.]+$/, "")}.jpg`,
    {
      type: "image/jpeg",
    }
  );
}