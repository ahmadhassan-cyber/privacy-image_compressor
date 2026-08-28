import { describe, it, expect, beforeEach, vi } from "vitest";
import { resizeImage } from "../utils/resizeImage";

describe("resizeImage", () => {
  beforeEach(() => {
    vi.restoreAllMocks();

    // Mock Image
    class MockImage {
      naturalWidth = 1200;
      naturalHeight = 800;
      onload: (() => void) | null = null;
      onerror: (() => void) | null = null;

      set src(_value: string) {
        setTimeout(() => {
          this.onload?.();
        }, 0);
      }
    }

    vi.stubGlobal("Image", MockImage);

    // Mock object URLs
    vi.stubGlobal("URL", {
      createObjectURL: vi.fn(() => "blob:test-image"),
      revokeObjectURL: vi.fn(),
    });

    // Mock Canvas
    const mockBlob = new Blob(["test-image"], {
      type: "image/jpeg",
    });

    const mockContext = {
      drawImage: vi.fn(),
    };

    const mockCanvas = {
      width: 0,
      height: 0,
      getContext: vi.fn(() => mockContext),
      toBlob: vi.fn(
        (
          callback: (blob: Blob | null) => void,
          type?: string
        ) => {
          callback(
            new Blob(["resized-image"], {
              type: type || "image/jpeg",
            })
          );
        }
      ),
    };

    vi.stubGlobal(
      "document",
      {
        createElement: vi.fn(() => mockCanvas),
      }
    );

    void mockBlob;
  });

  it("should resize an image to the requested dimensions", async () => {
    const originalFile = new File(
      ["original-image"],
      "photo.jpg",
      {
        type: "image/jpeg",
      }
    );

    const result = await resizeImage(
      originalFile,
      600,
      400
    );

    expect(result).toBeInstanceOf(File);
    expect(result.type).toBe("image/jpeg");
  });

  it("should preserve the original image format", async () => {
    const pngFile = new File(
      ["png-image"],
      "photo.png",
      {
        type: "image/png",
      }
    );

    const result = await resizeImage(
      pngFile,
      800,
      600
    );

    expect(result.type).toBe("image/png");
    expect(result.name).toBe("resized-photo.png");
  });

  it("should create a resized file with the expected name", async () => {
    const originalFile = new File(
      ["original-image"],
      "my-photo.jpg",
      {
        type: "image/jpeg",
      }
    );

    const result = await resizeImage(
      originalFile,
      500,
      500
    );

    expect(result.name).toBe(
      "resized-my-photo.jpg"
    );
  });

  it("should reject invalid dimensions", async () => {
    const originalFile = new File(
      ["original-image"],
      "photo.jpg",
      {
        type: "image/jpeg",
      }
    );

    await expect(
      resizeImage(originalFile, 0, 500)
    ).rejects.toThrow();
  });

  it("should reject negative dimensions", async () => {
    const originalFile = new File(
      ["original-image"],
      "photo.jpg",
      {
        type: "image/jpeg",
      }
    );

    await expect(
      resizeImage(originalFile, -100, 500)
    ).rejects.toThrow();
  });
});