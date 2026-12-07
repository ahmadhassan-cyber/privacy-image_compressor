
import type { Metadata } from "next";
import ToolStructuredData from "@/components/shared/ToolStructuredData";
import CompressorTool from "../components/compressor/CompressorTool";
import CompressorContent from "../components/compressor/CompressorContent";
import PopularSizes from "../components/compressor/PopularSizes";
import ToolCards from "../components/shared/ToolCards";

export const metadata: Metadata = {
  title: {
    absolute: "Compress Images Online Free | ImageCompressor",
  },

  description:
    "Compress images online to 20 KB, 50 KB, 100 KB, 200 KB or a custom file size. Free, fast and private image compression directly in your browser.",

  alternates: {
    canonical: "https://privacy-image-compressor-ten.vercel.app/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4F6F8] px-3 pb-16 pt-5 sm:px-6 sm:pt-7">

      <div className="mx-auto max-w-4xl">

        <section className="mb-5 text-center sm:mb-6">

          <h1 className="text-2xl font-bold tracking-tight text-[#1A202C] sm:text-4xl">
            Compress Images Online
          </h1>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            Reduce image size to your desired KB.
            Free, fast and Secure.
          </p>

        </section>
        <ToolStructuredData
        name="Online Image Compressor"
        description="Compress JPG, PNG and WebP images to a desired file size directly in your browser for free."
        path="/"
        />
        <CompressorTool initialTarget={100} />

        <PopularSizes />

        <ToolCards currentTool="image-compressor" />

        <CompressorContent />

      </div>

    </div>
  );
}


