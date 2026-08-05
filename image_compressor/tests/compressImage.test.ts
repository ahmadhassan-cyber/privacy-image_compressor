import { describe, it, expect, vi } from "vitest";
import { compressImage } from "../utils/compressImage";


describe("compressImage", () => {


  it("should return a compressed File", async () => {


    const file = new File(
      ["test image data"],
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
      ["test image"],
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