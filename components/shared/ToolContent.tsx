import {
  ShieldCheck,
  Zap,
  BadgeCheck,
  Smartphone,
  ChevronDown,
} from "lucide-react";

interface ToolContentProps {
  title: string;
  description: string;
  steps: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

const features = [
  {
    icon: ShieldCheck,
    title: "Private by Design",
    description: "Images are processed locally on your device.",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description: "Process images without waiting for server uploads.",
  },
  {
    icon: BadgeCheck,
    title: "Completely Free",
    description: "No subscription or registration required.",
  },
  {
    icon: Smartphone,
    title: "Works on Any Device",
    description: "Use the tool on modern mobile and desktop browsers.",
  },
];

export default function ToolContent({
  title,
  description,
  steps,
  faqs,
}: ToolContentProps) {
  return (
    <div className="mt-14 space-y-14">
      <section>
        <h2 className="text-center text-2xl font-bold text-gray-900">
          Why Use Our {title}?
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600">
          {description}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-gray-200 bg-white p-6"
            >
              <feature.icon className="mb-3 h-7 w-7 text-blue-600" />

              <h3 className="font-semibold text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-2xl font-bold text-gray-900">
          How to Use the {title}
        </h2>

        <ol className="mt-5 space-y-4">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
                {index + 1}
              </span>

              <span className="pt-1 text-gray-700">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="rounded-xl border border-gray-200 bg-white"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-medium text-gray-900">
                {faq.question}

                <ChevronDown className="h-5 w-5 shrink-0 text-gray-500" />
              </summary>

              <p className="px-4 pb-4 text-sm leading-relaxed text-gray-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
