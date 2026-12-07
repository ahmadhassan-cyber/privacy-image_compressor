import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import {
  convertImage,
  type OutputFormat,
} from "../utils/convertImage";

describe("convertImage", () => {
  let mockContext: {
    fillStyle: string;
    fillRect: ReturnType<typeof vi.fn>;
    drawImage: ReturnType<typeof vi.fn>;
  };

  let mockToBlob: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.restoreAllMocks();

    class MockImage {
      naturalWidth = 800;
      naturalHeight = 600;

      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;

      set src(_value: string) {
        setTimeout(() => {
          this.onload?.();
        }, 0);
      }
    }

    vi.stubGlobal("Image", MockImage);

    vi.spyOn(URL, "createObjectURL")
      .mockReturnValue("blob:mock-image");

    vi.spyOn(URL, "revokeObjectURL")
      .mockImplementation(() => {});

    mockContext = {
      fillStyle: "",
      fillRect: vi.fn(),
      drawImage: vi.fn(),
    };

    mockToBlob = vi.fn();

    const originalCreateElement =
      document.createElement.bind(document);

    vi.spyOn(
      document,
      "createElement"
    ).mockImplementation(
      ((tagName: string) => {
        if (tagName === "canvas") {
          return {
            width: 0,
            height: 0,

            getContext: vi
              .fn()
              .mockReturnValue(mockContext),

            toBlob: mockToBlob,
          } as unknown as HTMLCanvasElement;
        }

        return originalCreateElement(tagName);
      }) as typeof document.createElement
    );
  });

  function mockSuccessfulEncoding(
    type: OutputFormat
  ) {
    mockToBlob.mockImplementation(
      (
        callback: BlobCallback
      ) => {
        callback(
          new Blob(
            ["converted-image"],
            { type }
          )
        );
      }
    );
  }

  it("should convert an image to JPEG", async () => {
    mockSuccessfulEncoding(
      "image/jpeg"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile =
      await convertImage(
        originalFile,
        "image/jpeg"
      );

    expect(convertedFile).toBeInstanceOf(
      File
    );

    expect(convertedFile.type).toBe(
      "image/jpeg"
    );

    expect(convertedFile.name).toBe(
      "test-image.jpg"
    );
  });

  it("should convert an image to PNG", async () => {
    mockSuccessfulEncoding(
      "image/png"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.jpg",
      { type: "image/jpeg" }
    );

    const convertedFile =
      await convertImage(
        originalFile,
        "image/png"
      );

    expect(convertedFile).toBeInstanceOf(
      File
    );

    expect(convertedFile.type).toBe(
      "image/png"
    );

    expect(convertedFile.name).toBe(
      "test-image.png"
    );
  });

  it("should convert an image to WebP", async () => {
    mockSuccessfulEncoding(
      "image/webp"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile =
      await convertImage(
        originalFile,
        "image/webp"
      );

    expect(convertedFile).toBeInstanceOf(
      File
    );

    expect(convertedFile.type).toBe(
      "image/webp"
    );

    expect(convertedFile.name).toBe(
      "test-image.webp"
    );
  });

  it("should use quality for JPEG", async () => {
    mockSuccessfulEncoding(
      "image/jpeg"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await convertImage(
      originalFile,
      "image/jpeg"
    );

    expect(mockToBlob).toHaveBeenCalledTimes(
      1
    );

    const [
      callback,
      type,
      quality,
    ] = mockToBlob.mock.calls[0];

    expect(type).toBe(
      "image/jpeg"
    );

    expect(quality).toBe(0.92);

    expect(callback).toEqual(
      expect.any(Function)
    );
  });

  it("should use quality for WebP", async () => {
    mockSuccessfulEncoding(
      "image/webp"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await convertImage(
      originalFile,
      "image/webp"
    );

    expect(mockToBlob).toHaveBeenCalledTimes(
      1
    );

    const [
      callback,
      type,
      quality,
    ] = mockToBlob.mock.calls[0];

    expect(type).toBe(
      "image/webp"
    );

    expect(quality).toBe(0.92);

    expect(callback).toEqual(
      expect.any(Function)
    );
  });

  it("should not pass a quality value for PNG", async () => {
    mockSuccessfulEncoding(
      "image/png"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.jpg",
      { type: "image/jpeg" }
    );

    await convertImage(
      originalFile,
      "image/png"
    );

    expect(mockToBlob).toHaveBeenCalledTimes(
      1
    );

    const [
      callback,
      type,
      quality,
    ] = mockToBlob.mock.calls[0];

    expect(type).toBe(
      "image/png"
    );

    expect(quality).toBeUndefined();

    expect(callback).toEqual(
      expect.any(Function)
    );
  });

  it("should fill the canvas with white when converting to JPEG", async () => {
    mockSuccessfulEncoding(
      "image/jpeg"
    );

    const originalFile = new File(
      ["test-image"],
      "transparent.png",
      { type: "image/png" }
    );

    await convertImage(
      originalFile,
      "image/jpeg"
    );

    expect(
      mockContext.fillRect
    ).toHaveBeenCalledWith(
      0,
      0,
      800,
      600
    );

    expect(
      mockContext.fillStyle
    ).toBe("#ffffff");
  });

  it("should not fill the canvas when converting to PNG", async () => {
    mockSuccessfulEncoding(
      "image/png"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.jpg",
      { type: "image/jpeg" }
    );

    await convertImage(
      originalFile,
      "image/png"
    );

    expect(
      mockContext.fillRect
    ).not.toHaveBeenCalled();
  });

  it("should draw the image at its original dimensions", async () => {
    mockSuccessfulEncoding(
      "image/webp"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await convertImage(
      originalFile,
      "image/webp"
    );

    expect(
      mockContext.drawImage
    ).toHaveBeenCalledWith(
      expect.anything(),
      0,
      0,
      800,
      600
    );
  });

  it("should revoke the temporary object URL after conversion", async () => {
    mockSuccessfulEncoding(
      "image/webp"
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await convertImage(
      originalFile,
      "image/webp"
    );

    expect(
      URL.revokeObjectURL
    ).toHaveBeenCalledWith(
      "blob:mock-image"
    );
  });

  it("should reject when image encoding fails", async () => {
    mockToBlob.mockImplementation(
      (callback: BlobCallback) => {
        callback(null);
      }
    );

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await expect(
      convertImage(
        originalFile,
        "image/webp"
      )
    ).rejects.toThrow(
      "Unable to create the converted image."
    );
  });

  it("should reject an invalid image file", async () => {
    const invalidFile = new File(
      ["not an image"],
      "test.txt",
      { type: "text/plain" }
    );

    await expect(
      convertImage(
        invalidFile,
        "image/png"
      )
    ).rejects.toThrow(
      "Please select a valid image file."
    );

    expect(
      URL.createObjectURL
    ).not.toHaveBeenCalled();
  });

  it("should reject an incorrect encoded image format", async () => {
    mockSuccessfulEncoding("image/png");

    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    await expect(
      convertImage(originalFile, "image/webp")
    ).rejects.toThrow(
      "Your browser does not support the selected output format."
    );
  });
});
