export default function FAQPage() {
  const faqs = [
    {
      question: "Are my images uploaded to a server?",
      answer:
        "No. Image compression is performed directly in your browser. Your image file does not need to be uploaded to our server for the compression process.",
    },
    {
      question: "Which image formats are supported?",
      answer:
        "ImageCompressor currently supports common image formats including JPG, PNG, and WebP.",
    },
    {
      question: "Is ImageCompressor free to use?",
      answer:
        "Yes. The basic image compression tool is free to use and does not require an account.",
    },
    {
      question: "Can I choose the target image size?",
      answer:
        "Yes. You can select a target size such as 100 KB, 200 KB, 500 KB, or 1 MB from the compression settings.",
    },
    {
      question: "Will my image quality be reduced?",
      answer:
        "Compression can reduce some image quality depending on the target size and the original image. The compressor attempts to achieve the requested size while maintaining reasonable visual quality.",
    },
    {
      question: "Will the compressed image always be exactly the target size?",
      answer:
        "Not necessarily. Image compression depends on the image content, dimensions, format, and browser encoding. The compressor aims to stay at or below the selected target size rather than guaranteeing an exact file size.",
    },
    {
      question: "Do I need to create an account?",
      answer:
        "No. You can use the image compressor without creating an account or signing in.",
    },
    {
      question: "Does ImageCompressor work on mobile devices?",
      answer:
        "Yes. The website is designed to work on modern smartphones, tablets, laptops, and desktop computers.",
    },
    {
      question: "What happens to my original image?",
      answer:
        "Your original file remains on your device. The browser creates a compressed version that you can download when the compression process is complete.",
    },
    {
      question: "Why should I compress an image?",
      answer:
        "Smaller images can use less storage and require less bandwidth when uploaded to websites, applications, email services, or online platforms.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#F4F6F8] px-6 py-12">

      <section className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-12 text-center">

          <h1 className="
            mb-4
            text-4xl
            font-bold
            text-[#1A202C]
            md:text-5xl
          ">
            Frequently Asked Questions
          </h1>

          <p className="
            mx-auto
            max-w-2xl
            text-lg
            text-gray-600
          ">
            Everything you need to know about
            ImageCompressor.
          </p>

        </div>


        {/* FAQ List */}

        <div className="space-y-4">

          {faqs.map((faq, index) => (

            <details
              key={index}
              className="
                group
                rounded-2xl
                bg-white
                p-6
                shadow-sm
              "
            >

              <summary className="
                flex
                cursor-pointer
                list-none
                items-center
                justify-between
                gap-6
                text-lg
                font-semibold
                text-[#1A202C]
              ">

                <span>
                  {faq.question}
                </span>

                <span className="
                  text-2xl
                  text-[#0066FF]
                  transition-transform
                  group-open:rotate-45
                ">
                  +
                </span>

              </summary>


              <p className="
                mt-4
                leading-relaxed
                text-gray-600
              ">
                {faq.answer}
              </p>

            </details>

          ))}

        </div>


        {/* CTA */}

        <div className="
          mt-12
          rounded-2xl
          bg-white
          p-8
          text-center
          shadow-sm
        ">

          <h2 className="
            mb-3
            text-2xl
            font-bold
            text-[#1A202C]
          ">
            Still have a question?
          </h2>

          <p className="
            mb-6
            text-gray-600
          ">
            We&apos;re working to make ImageCompressor
            as simple and useful as possible.
          </p>

          <a
            href="/contact"
            className="
              inline-block
              rounded-lg
              bg-[#0066FF]
              px-6
              py-3
              font-semibold
              text-white
              transition
              hover:bg-blue-700
            "
          >
            Contact Us
          </a>

        </div>

      </section>

    </main>
  );
}