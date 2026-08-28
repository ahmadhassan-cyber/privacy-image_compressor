export type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

export async function convertImage(
  file: File,
  outputFormat: OutputFormat
): Promise<File> {
  if (!file.type.startsWith("image/")) {
    throw new Error("Invalid image file.");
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

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Canvas is not supported.");
    }

    // JPEG does not support transparency.
    if (outputFormat === "image/jpeg") {
      context.fillStyle = "#ffffff";
      context.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
      );
    }

    context.drawImage(
      image,
      0,
      0,
      canvas.width,
      canvas.height
    );

    const blob = await new Promise<Blob>(
      (resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) {
              resolve(result);
            } else {
              reject(
                new Error("Image conversion failed.")
              );
            }
          },
          outputFormat,
          0.92
        );
      }
    );

    const extension =
      outputFormat === "image/jpeg"
        ? "jpg"
        : outputFormat === "image/png"
          ? "png"
          : "webp";

    const baseName = file.name.replace(
      /\.[^/.]+$/,
      ""
    );

    return new File(
      [blob],
      `converted-${baseName}.${extension}`,
      {
        type: outputFormat,
      }
    );
  } finally {
    URL.revokeObjectURL(imageURL);
  }
}