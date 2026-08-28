export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {

    if (!file || file.size === 0) {
      reject(new Error("Invalid image file"));
      return;
    }

    const image = new Image();

    const url = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };

    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Failed to load image"));
    };

    image.src = url;

  });
}