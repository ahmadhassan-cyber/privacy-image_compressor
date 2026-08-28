export async function resizeImage(
  file: File,
  targetWidth: number,
  targetHeight: number
): Promise<File> { 
  if (
  !Number.isFinite(targetWidth) ||
  !Number.isFinite(targetHeight) ||
  targetWidth <= 0 ||
  targetHeight <= 0
) {
  throw new Error(
    "Width and height must be positive numbers."
  );
}
  const image = new Image();

  const imageURL = URL.createObjectURL(file);

  try {
    image.src = imageURL;

    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve();

      image.onerror = () => {
        reject(new Error("Unable to load image."));
      };
    });

    const canvas = document.createElement("canvas");

    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Canvas is not supported.");
    }

    context.drawImage(
      image,
      0,
      0,
      targetWidth,
      targetHeight
    );

    const outputType =
      file.type === "image/png"
        ? "image/png"
        : file.type === "image/webp"
          ? "image/webp"
          : "image/jpeg";

    const blob = await new Promise<Blob>(
      (resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) {
              resolve(result);
            } else {
              reject(
                new Error("Image resizing failed.")
              );
            }
          },
          outputType,
          0.92
        );
      }
    );

    const extension =
      outputType === "image/png"
        ? "png"
        : outputType === "image/webp"
          ? "webp"
          : "jpg";

    const baseName = file.name.replace(
      /\.[^/.]+$/,
      ""
    );

    return new File(
      [blob],
      `resized-${baseName}.${extension}`,
      {
        type: outputType,
      }
    );
  } finally {
    URL.revokeObjectURL(imageURL);
  }
}