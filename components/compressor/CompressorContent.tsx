
import Link from "next/link";

import {
  ShieldCheck,
  Zap,
  BadgeCheck,
  Smartphone,
  ChevronDown,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Private by Design",
    description:
      "Your images are processed in your browser without uploading them to a compression server.",
  },
  {
    icon: Zap,
    title: "Fast Compression",
    description:
      "Reduce image file sizes directly on your device without waiting for server uploads.",
  },
  {
    icon: BadgeCheck,
    title: "Completely Free",
    description:
      "Compress images without creating an account or purchasing a subscription.",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    description:
      "Use the compressor on modern desktop, tablet and mobile browsers.",
  },
];

const steps = [
  {
    title: "Select an image",
    description:
      "Choose an image from your device or drag it into the upload area.",
  },
  {
    title: "Choose your target size",
    description:
      "Select 20 KB, 50 KB, 100 KB, 200 KB or enter a custom file size.",
  },
  {
    title: "Compress your image",
    description:
      "The compressor automatically adjusts image quality and dimensions to meet your target when possible.",
  },
  {
    title: "Download your image",
    description:
      "Compare the original and compressed images, then download the result.",
  },
];

const faqs = [
  {
    question: "How do I compress an image online?",
    answer:
      "Select an image, choose your desired file size and click Compress Image. Once compression is complete, download your compressed image.",
  },
  {
    question: "Can I compress an image to 20 KB or 50 KB?",
    answer:
      "Yes. Select the 20 KB or 50 KB preset. The achievable size and image quality depend on the original image and its dimensions.",
  },
  {
    question: "Are my images uploaded to a server?",
    answer:
      "No. Image compression is performed locally in your browser. Your selected image does not need to be uploaded to a compression server.",
  },
  {
    question: "Does image compression reduce quality?",
    answer:
      "Compression can reduce image quality. Smaller target sizes may require stronger compression or reduced image dimensions.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "The compressor accepts common browser-supported image formats such as JPG, PNG and WebP. Compressed images are exported as JPEG files.",
  },
  {
    question: "Is ImageCompressor free?",
    answer:
      "Yes. The image compressor is free to use and does not require registration.",
  },
];

export default function CompressorContent() {
  return (
    <div className="space-y-14">

      <section className="mt-14">
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Why Choose ImageCompressor?
        </h2>

        <p className="mt-2 text-center text-sm text-gray-600">
          Simple image compression with privacy at its core.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-200 bg-white p-6"
              >
                <div className="inline-flex rounded-lg bg-blue-50 p-3 text-blue-600">
                  <Icon
                    className="h-6 w-6"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900">
          How to Compress an Image Online
        </h2>

        <ol className="mt-7 space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">
                {index + 1}
              </span>

              <div>
                <h3 className="font-semibold text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-1 text-sm leading-relaxed text-gray-600">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>

        <div className="mt-6 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-xl border border-gray-200 bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-gray-900">
                {faq.question}

                <ChevronDown className="h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180" />
              </summary>

              <p className="px-5 pb-5 text-sm leading-relaxed text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/faq"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            View all frequently asked questions
          </Link>
        </div>
      </section>

    </div>
  );
}
