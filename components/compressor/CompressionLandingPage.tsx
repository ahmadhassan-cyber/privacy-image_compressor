import Link from "next/link";
import type { Metadata } from "next";
import ToolStructuredData from "../shared/ToolStructuredData";

import {
  ShieldCheck,
  CheckCircle,
  ChevronDown,
} from "lucide-react";

import CompressorTool from "./CompressorTool";
import PopularSizes from "./PopularSizes";
import ToolCards from "../shared/ToolCards";

import {
  compressionPages,
  compressionGuides,
  siteUrl,
  type CompressionSize,
} from "../../config/compressionPages";

export function getCompressionMetadata(
  size: CompressionSize
): Metadata {
  const page = compressionPages[size];
  const url = `${siteUrl}/${page.slug}`;

  return {
    title: {
      absolute: `${page.title} | ImageCompressor`,
    },

    description: page.description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: "website",
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

interface CompressionLandingPageProps {
  size: CompressionSize;
}

export default function CompressionLandingPage({
  size,
}: CompressionLandingPageProps) {
  const page = compressionPages[size];
  const guide = compressionGuides[size];

  const faqs = [
    {
      question: `How do I compress an image to ${size} KB?`,
      answer: `Select your image, keep the target at ${size} KB, click Compress and download the resulting image.`,
    },
    {
      question: `Will my image be exactly ${size} KB?`,
      answer: `The tool aims to produce an image at or below ${size} KB. The final file may be smaller. Some images may not reach the requested target with the available compression settings.`,
    },
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Image compression takes place directly in your browser. Your selected images are not uploaded for compression.",
    },
    {
      question: "Which image formats are supported?",
      answer:
        "You can select JPG, PNG, WebP and other images supported by your browser. The compressed output is JPEG, which does not preserve transparency.",
    },
    {
      question: `Will compression to ${size} KB affect quality?`,
      answer: page.quality,
    },
    {
      question: "Is this image compressor free?",
      answer:
        "Yes. You can use this image compressor for free without creating an account.",
    },
    ...guide.faqs,
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F8] px-3 pb-16 pt-5 sm:px-6 sm:pt-7">
      <div className="mx-auto max-w-4xl">

        {/* PAGE HEADING */}

        <section className="mb-5 text-center sm:mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-[#1A202C] sm:text-4xl">
            Compress Image to {size}KB
          </h1>

          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-600 sm:text-base">
            {page.introduction}
          </p>
        </section>

       {/* STRUCTURED DATA */}

       <ToolStructuredData
        name={`Compress Image to ${size}KB`}
        description={page.description}
        path={`/${page.slug}`}
           />

       {/* EXISTING COMPRESSOR */}

       <CompressorTool initialTarget={size} />

        {/* INTERNAL LINKS */}

        <PopularSizes currentSize={size} />

        {/* PAGE-SPECIFIC CONTENT */}

        <section className="mt-10 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            How to Compress an Image to {size}KB
          </h2>

          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-gray-700">
            {[
              "Select an image from your device.",
              `Choose ${size} KB as your target file size.`,
              "Click the Compress button.",
              "Check the result and download your image.",
            ].map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-600">
                  {index + 1}
                </span>

                {step}
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            When Should You Compress Images to {size}KB?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            {page.explanation}
          </p>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {page.useCases.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <CheckCircle
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-green-600"
                />
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm leading-relaxed text-blue-800">
            {page.quality}
          </p>
        </section>
        
         <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
           {guide.heading}
           </h2>

           <ul className="mt-4 space-y-3">
           {guide.tips.map((tip) => (
          <li
           key={tip}
           className="flex items-start gap-3 text-sm leading-relaxed text-gray-700" >
         <CheckCircle
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-green-600"/>
         <span>{tip}</span>
         </li>
          ))}
         </ul>

         <p className="mt-4 text-sm leading-relaxed text-gray-600">
           If your image is still too large, use our{" "}
         <Link
            href="/image-resizer"
            className="font-medium text-blue-600 hover:underline">
          image resizer
           </Link>{" "}
           to reduce its dimensions. If you need a different
          file format, try our{" "}
            <Link
           href="/image-converter"
           className="font-medium text-blue-600 hover:underline">
          image converter
         </Link>.
            </p>
        </section>

        {/* PRIVACY */}

        <section className="mt-8 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-5">
          <ShieldCheck
            aria-hidden="true"
            className="h-7 w-7 shrink-0 text-green-600"
          />

          <div>
            <h2 className="font-bold text-gray-900">
              Private Image Compression
            </h2>

            <p className="mt-1 text-sm leading-relaxed text-gray-600">
              Your images are processed directly on your device.
              No image uploads or account registration are required.
            </p>
          </div>
        </section>

        {/* FAQ */}

        <section className="mt-10">
          <h2 className="text-center text-2xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          <div className="mt-5 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-xl border border-gray-200 bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 text-sm font-semibold text-gray-900">
                  {faq.question}

                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                  />
                </summary>

                <p className="px-4 pb-4 text-sm leading-relaxed text-gray-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <ToolCards currentTool="image-compressor" />

      </div>
    </div>
  );
}
