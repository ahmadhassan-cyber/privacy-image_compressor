export type OutputFormat =
  | "image/jpeg"
  | "image/png"
  | "image/webp";

const getOutputExtension = (
  outputFormat: OutputFormat
): string => {
  switch (outputFormat) {
    case "image/jpeg":
      return "jpg";

    case "image/png":
      return "png";

    case "image/webp":
      return "webp";

    default:
      return "png";
  }
};

const loadImage = (
  file: File
): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(
        new Error(
          "Unable to load the image for conversion."
        )
      );
    };

    image.src = objectUrl;
  });
};

const canvasToBlob = (
  canvas: HTMLCanvasElement,
  outputFormat: OutputFormat
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(
            new Error(
              "Unable to create the converted image."
            )
          );
          return;
        }

        if (blob.type !== outputFormat) {
  reject(
    new Error(
      "Your browser does not support the selected output format."
    )
  );
  return;
}

resolve(blob);
      },
      outputFormat,
      outputFormat === "image/png" ? undefined : 0.92
    );
  });
};

export async function convertImage(
  file: File,
  outputFormat: OutputFormat
): Promise<File> {
  if (!(file instanceof File)) {
    throw new Error("Invalid image file.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error(
      "Please select a valid image file."
    );
  }

  const supportedFormats: OutputFormat[] = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!supportedFormats.includes(outputFormat)) {
    throw new Error(
      "Unsupported output image format."
    );
  }

  const image = await loadImage(file);

  const canvas = document.createElement("canvas");

  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error(
      "Unable to create image conversion canvas."
    );
  }

  /*
   * JPEG does not support transparency.
   * Use a white background when converting
   * transparent images to JPEG.
   */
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

  const blob = await canvasToBlob(
    canvas,
    outputFormat
  );

  const extension =
    getOutputExtension(outputFormat);

  const originalName =
    file.name.replace(
      /\.[^/.]+$/,
      ""
    );

  const outputName =
    `${originalName}.${extension}`;

  return new File(
    [blob],
    outputName,
    {
      type: outputFormat,
      lastModified: Date.now(),
    }
  );
}