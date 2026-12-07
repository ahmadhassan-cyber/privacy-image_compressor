import ToolStructuredData from "@/components/shared/ToolStructuredData";
import ImageToolWorkspace from "@/components/shared/ImageToolWorkspace";
import ToolCards from "@/components/shared/ToolCards";
import ToolContent from "@/components/shared/ToolContent";

const faqs = [
  {
    question: "How do I resize an image online?",
    answer:
      "Select an image, enter your desired width and height in pixels, click Resize Image and download the result.",
  },
  {
    question: "What does maintaining aspect ratio mean?",
    answer:
      "Maintaining aspect ratio keeps the original proportions of your image. Changing the width automatically adjusts the height, helping prevent distortion.",
  },
  {
    question: "Can I resize an image to custom dimensions?",
    answer:
      "Yes. Enter your required width and height in pixels. Disable aspect ratio locking if you need independent dimensions.",
  },
  {
    question: "Does resizing an image reduce its file size?",
    answer:
      "Reducing image dimensions often reduces file size, but the final size also depends on the image format and encoding. Use our image compressor for a specific file size limit.",
  },
  {
    question: "Will resizing affect image quality?",
    answer:
      "Reducing dimensions removes some image detail. Enlarging an image may make it appear blurry because resizing cannot restore missing details.",
  },
  {
    question: "Is the image resizer private and free?",
    answer:
      "Yes. Images are resized directly in your browser without uploading them for processing. No registration or payment is required.",
  },
];

export default function ImageResizerPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F8] px-3 pb-16 pt-5 sm:px-6 sm:pt-7">
      <div className="mx-auto max-w-4xl">
        <section className="mb-5 text-center sm:mb-6">
          <h1 className="text-2xl font-bold text-[#1A202C] sm:text-4xl">
            Resize Images Online
          </h1>

          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
            Change image dimensions. Free, fast and Secure.
          </p>
        </section>
        <ToolStructuredData
         name="Online Image Resizer"
         description="Resize images to custom pixel dimensions with optional aspect ratio locking directly in your browser."
         path="/image-resizer"
          />
        <ImageToolWorkspace mode="resize" />

        <ToolCards currentTool="image-resizer" />

        <ToolContent
          title="Image Resizer"
          description="Resize images to custom pixel dimensions for websites, online applications, social media and documents."
          steps={[
            "Select a JPG, PNG or WebP image from your device.",
            "Enter your desired width and height in pixels.",
            "Keep aspect ratio enabled to preserve image proportions.",
            "Click Resize Image and download your resized file.",
          ]}
          faqs={faqs}
        />
      </div>
    </div>
  );
}