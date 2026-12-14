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

export const compressionGuides = {
  20: {
    heading: "How to Reduce an Image to 20KB Without Losing Important Details",
    tips: [
      "Crop unnecessary background before compression.",
      "Use smaller image dimensions if the upload portal allows them.",
      "Check that signatures and facial features remain visible.",
      "Keep a copy of the original image."
    ],
    faqs: [
      {
        question: "Can I compress a signature to 20KB?",
        answer: "Yes. Crop unnecessary white space around the signature before compression to preserve more detail."
      },
      {
        question: "Why does my 20KB image look blurry?",
        answer: "A 20KB limit may require significant quality and resolution reduction, especially for large photographs."
      },
      {
        question: "What if my image remains larger than 20KB?",
        answer: "Try reducing its dimensions using the image resizer before compressing it again."
      }
    ]
  },

  50: {
    heading: "Preparing Photos for a 50KB Upload Limit",
    tips: [
      "Check the required photo dimensions before compression.",
      "Crop unnecessary background while preserving required framing.",
      "Check facial details after downloading the compressed photo.",
      "Verify the required file format before submission."
    ],
    faqs: [
      {
        question: "Can I compress a passport-style photo to 50KB?",
        answer: "Yes, but check the official requirements for dimensions, background, file format and image quality before submitting it."
      },
      {
        question: "Is 50KB enough for a profile picture?",
        answer: "It can be sufficient for a small profile picture, depending on its dimensions and visual complexity."
      },
      {
        question: "How can I improve the clarity of a 50KB photo?",
        answer: "Start with a sharp original photograph and remove unnecessary background where permitted."
      }
    ]
  },

  100: {
    heading: "Compressing Application Photos and Documents to 100KB",
    tips: [
      "Check the maximum file size specified by the application portal.",
      "Crop unnecessary borders from scanned documents.",
      "Make sure names, numbers and small text remain readable.",
      "Verify the downloaded file size before uploading."
    ],
    faqs: [
      {
        question: "Is 100KB suitable for university application photos?",
        answer: "It can be suitable when the university accepts JPEG images of this size. Always check its specific upload requirements."
      },
      {
        question: "Can I compress a scanned certificate to 100KB?",
        answer: "Yes, if the resulting image remains readable. Detailed certificates may require a larger file size."
      },
      {
        question: "What is the difference between 50KB and 100KB compression?",
        answer: "A 100KB target allows more image data and may preserve more detail than a 50KB target."
      }
    ]
  },

  200: {
    heading: "Reducing Large Photos and Document Images to 200KB",
    tips: [
      "Start with a clear, high-quality original image.",
      "Preserve sufficient resolution for detailed photographs.",
      "Zoom in to check small text on scanned documents.",
      "Compare the compressed image with the original before submission."
    ],
    faqs: [
      {
        question: "Can I compress a large photograph to 200KB?",
        answer: "Many large photographs can be reduced to 200KB by adjusting quality and dimensions. Results depend on the original image."
      },
      {
        question: "Is 200KB better than 100KB for scanned documents?",
        answer: "A 200KB limit provides more room to preserve text and fine details, although readability also depends on resolution."
      },
      {
        question: "Can I compress product photos to 200KB?",
        answer: "Yes. Check that product details, colors and important labels remain clear after compression."
      }
    ]
  }
} as const;

