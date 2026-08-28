export function createCanvas(
  image: HTMLImageElement,
  width: number,
  height: number
): HTMLCanvasElement {

  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Could not get canvas context");
  }

  context.drawImage(
    image,
    0,
    0,
    width,
    height
  );

  return canvas;
}