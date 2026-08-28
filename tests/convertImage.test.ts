import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  convertImage,
} from "../utils/convertImage";

describe("convertImage", () => {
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

    const mockContext = {
      fillStyle: "",
      fillRect: vi.fn(),
      drawImage: vi.fn(),
    };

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

            toBlob: vi
              .fn()
              .mockImplementation(
                (
                  callback: BlobCallback,
                  type?: string
                ) => {
                  callback(
                    new Blob(
                      ["converted-image"],
                      {
                        type:
                          type ??
                          "image/png",
                      }
                    )
                  );
                }
              ),
          } as unknown as HTMLCanvasElement;
        }

        return originalCreateElement(
          tagName
        );
      }) as typeof document.createElement
    );
  });

  it("should convert an image to JPEG", async () => {
    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile = await convertImage(
      originalFile,
      "image/jpeg"
    );

    expect(convertedFile).toBeInstanceOf(File);
    expect(convertedFile.type).toBe("image/jpeg");
  });

  it("should convert an image to PNG", async () => {
    const originalFile = new File(
      ["test-image"],
      "test-image.jpg",
      { type: "image/jpeg" }
    );

    const convertedFile = await convertImage(
      originalFile,
      "image/png"
    );

    expect(convertedFile).toBeInstanceOf(File);
    expect(convertedFile.type).toBe("image/png");
  });

  it("should convert an image to WebP", async () => {
    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile = await convertImage(
      originalFile,
      "image/webp"
    );

    expect(convertedFile).toBeInstanceOf(File);
    expect(convertedFile.type).toBe("image/webp");
  });

  it("should create the expected JPEG filename", async () => {
    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile = await convertImage(
      originalFile,
      "image/jpeg"
    );

    expect(convertedFile.name).toBe(
      "converted-test-image.jpg"
    );
  });

  it("should create the expected WebP filename", async () => {
    const originalFile = new File(
      ["test-image"],
      "test-image.png",
      { type: "image/png" }
    );

    const convertedFile = await convertImage(
      originalFile,
      "image/webp"
    );

    expect(convertedFile.name).toBe(
      "converted-test-image.webp"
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
      "Invalid image file."
    );
  });
});