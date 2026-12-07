import ToolStructuredData from "@/components/shared/ToolStructuredData";
import ImageToolWorkspace from "@/components/shared/ImageToolWorkspace";
import ToolCards from "@/components/shared/ToolCards";
import ToolContent from "@/components/shared/ToolContent";

const faqs = [
  {
    question: "How do I convert an image online?",
    answer:
      "Select an image, choose JPG, PNG or WebP as your output format, click Convert Image and download the converted file.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "Our image converter supports JPG, JPEG, PNG and WebP images in compatible browsers.",
  },
  {
    question: "Can I convert PNG to JPG?",
    answer:
      "Yes. Select your PNG image and choose JPG as the output format. Transparent areas will be replaced with a white background.",
  },
  {
    question: "Does converting an image reduce its file size?",
    answer:
      "Not necessarily. File size depends on the original image and selected output format. You can use our image compressor if you need a specific smaller file size.",
  },
  {
    question: "Are my images uploaded to a server?",
    answer:
      "No. Image conversion takes place directly in your browser. Your selected images are not uploaded for conversion.",
  },
  {
    question: "Is the image converter free?",
    answer:
      "Yes. You can convert supported images for free without creating an account.",
  },
];

export default function ImageConverterPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F8] px-3 pb-16 pt-5 sm:px-6 sm:pt-7">
      <div className="mx-auto max-w-4xl">
        <section className="mb-5 text-center sm:mb-6">
          <h1 className="text-2xl font-bold text-[#1A202C] sm:text-4xl">
            Convert Images Online
          </h1>

          <p className="mx-auto mt-2 max-w-2xl text-sm text-gray-600 sm:text-base">
            Convert JPG, PNG and WebP images. Free, fast and Secure.
          </p>
        </section>
        <ToolStructuredData
        name="Online Image Converter"
        description="Convert images between JPG, PNG and WebP formats directly in your browser for free."
        path="/image-converter"
        />
        <ImageToolWorkspace mode="convert" />

        <ToolCards currentTool="image-converter" />

        <ToolContent
          title="Image Converter"
          description="Convert images between popular formats without installing software or uploading your files to a server."
          steps={[
            "Select a JPG, PNG or WebP image from your device.",
            "Choose your desired output image format.",
            "Click Convert Image to process your file.",
            "Download the converted image to your device.",
          ]}
          faqs={faqs}
        />
      </div>
    </div>
  );
}