import { describe, it, expect } from "vitest";
import { compressImage } from "../utils/compressImage";


// Mock Image
class MockImage {
  width = 100;
  height = 100;
  onload: any;
  onerror: any;

  set src(value: string) {
    setTimeout(() => {
      this.onload();
    }, 0);
  }
}

global.Image = MockImage as any;


// Mock canvas
HTMLCanvasElement.prototype.getContext = () => {
  return {
    drawImage: () => {},
  } as any;
};


HTMLCanvasElement.prototype.toBlob = function(
  callback: BlobCallback
) {

  const blob = new Blob(
    ["fake compressed image"],
    {
      type: "image/jpeg",
    }
  );

  callback(blob);

} as any;



describe("compressImage", () => {


  it("should return a compressed File", async () => {

    const file = new File(
      ["fake image"],
      "test.jpg",
      {
        type: "image/jpeg",
      }
    );


    const result = await compressImage(
      file,
      "100"
    );


    expect(result).toBeInstanceOf(File);

    expect(result.name)
      .toContain("compressed-");

  });



  it("should accept different target sizes", async () => {

    const file = new File(
      ["fake image"],
      "photo.jpg",
      {
        type: "image/jpeg",
      }
    );


    const result = await compressImage(
      file,
      "200"
    );


    expect(result).toBeInstanceOf(File);

  });



  it("should reject invalid compression", async () => {

    const badFile = new File(
      [],
      "bad.jpg",
      {
        type: "image/jpeg",
      }
    );


    await expect(
      compressImage(
        badFile,
        "100"
      )
    ).rejects.toThrow();

  });


});