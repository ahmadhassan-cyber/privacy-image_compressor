
export const siteUrl =
  "https://privacy-image-compressor-ten.vercel.app";

export const compressionPages = {
  100: {
    size: 100,
    slug: "compress-image-to-100kb",
    title: "Compress Image to 100KB Online Free",
    description:
      "Compress images to 100KB online for free. Reduce JPG, PNG and WebP images for online applications, documents and websites without uploading your files.",
    introduction:
      "Reduce your image to 100 KB directly in your browser. Ideal for online applications, document submissions and smaller website images.",
    useCases: [
      "University and job application forms",
      "Online document submissions",
      "Website images and thumbnails",
      "Email attachments",
    ],
    explanation:
      "A 100 KB target offers a useful balance between image quality and file size. It can help reduce large photographs and scanned documents while retaining reasonable visual detail.",
    quality:
      "For documents, check that small text remains readable before submitting the compressed image.",
  },

  50: {
    size: 50,
    slug: "compress-image-to-50kb",
    title: "Compress Image to 50KB Online Free",
    description:
      "Reduce image size to 50KB online for free. Compress photos, profile pictures and application images privately in your browser.",
    introduction:
      "Compress your photos to 50 KB for online forms, profile pictures and websites with strict upload limits.",
    useCases: [
      "Passport-style photographs",
      "Profile pictures",
      "Online registration forms",
      "Small website thumbnails",
    ],
    explanation:
      "A 50 KB limit is useful when an upload portal requires a small image. Large photographs may need reduced dimensions as well as lower JPEG quality.",
    quality:
      "Check facial details and image clarity after compression, especially for official photographs.",
  },

  200: {
    size: 200,
    slug: "compress-image-to-200kb",
    title: "Compress Image to 200KB Online Free",
    description:
      "Compress images to 200KB online. Reduce large photos and document images with automatic compression, free browser-based processing and no registration.",
    introduction:
      "Reduce large images to 200 KB while aiming to preserve useful visual detail for documents, photographs and online uploads.",
    useCases: [
      "Scanned documents",
      "Educational application portals",
      "Product photographs",
      "Blog and website images",
    ],
    explanation:
      "A 200 KB target provides more room for image detail than smaller limits such as 20 KB or 50 KB. It is suitable for many photographs and document images.",
    quality:
      "Compare the original and compressed images to ensure important details remain visible.",
  },

  20: {
    size: 20,
    slug: "compress-image-to-20kb",
    title: "Compress Image to 20KB Online Free",
    description:
      "Compress images to 20KB online for free. Reduce small photos, signatures and application images using private browser-based compression.",
    introduction:
      "Reduce your image to 20 KB for online forms and applications with very small file-size requirements.",
    useCases: [
      "Small identification photographs",
      "Signature images",
      "Strict online application limits",
      "Small icons and thumbnails",
    ],
    explanation:
      "A 20 KB limit requires aggressive compression for many images. Simple images with fewer colors and smaller dimensions are generally easier to compress to this size.",
    quality:
      "A very small target may cause noticeable quality loss. Check signatures, faces and text carefully before submission.",
  },
} as const;

export type CompressionSize = keyof typeof compressionPages;

export const compressionSizes = [100, 50, 200, 20] as const;
