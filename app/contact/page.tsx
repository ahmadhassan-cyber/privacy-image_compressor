export default function ContactPage() {
return (
<main className="min-h-screen bg-[#F4F6F8] px-6 py-12">

  <section className="mx-auto max-w-4xl">

    {/* Page Header */}

    <div className="mb-12 text-center">

      <h1 className="
        mb-4
        text-4xl
        font-bold
        text-[#1A202C]
        md:text-5xl
      ">
        Contact Us
      </h1>

      <p className="
        mx-auto
        max-w-2xl
        text-lg
        text-gray-600
      ">
        Have a question, suggestion, or problem?
        We&apos;d love to hear from you.
      </p>

    </div>


    {/* Contact Card */}

    <div className="
      rounded-2xl
      bg-white
      p-6
      shadow-sm
      md:p-10
    ">

      <section className="mb-10">

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          Get in Touch
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          If you have found a problem with ImageCompressor,
          have an idea for a new feature, or simply want
          to share your feedback, you can contact us by
          email.
        </p>

      </section>


      {/* Email */}

      <section className="
        rounded-xl
        bg-[#F4F6F8]
        p-6
      ">

        <h3 className="
          mb-2
          text-lg
          font-semibold
          text-[#1A202C]
        ">
          Email
        </h3>

        <p className="mb-4 text-gray-600">
          For questions and feedback:
        </p>

        <p className="
          font-semibold
          text-[#0066FF]
        ">
          privacyimagecompressor@gmail.com
        </p>

      </section>


      {/* What to Contact Us About */}

      <section className="mt-10">

        <h2 className="
          mb-6
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          What Can You Contact Us About?
        </h2>

        <div className="
          grid
          gap-5
          md:grid-cols-2
        ">

          <div className="
            rounded-xl
            bg-[#F4F6F8]
            p-5
          ">

            <h3 className="
              mb-2
              font-semibold
              text-[#1A202C]
            ">
              🐛 Report a Problem
            </h3>

            <p className="text-gray-600">
              Tell us if something isn&apos;t working as
              expected.
            </p>

          </div>


          <div className="
            rounded-xl
            bg-[#F4F6F8]
            p-5
          ">

            <h3 className="
              mb-2
              font-semibold
              text-[#1A202C]
            ">
              💡 Feature Suggestions
            </h3>

            <p className="text-gray-600">
              Have an idea that could make ImageCompressor
              better? Let us know.
            </p>

          </div>


          <div className="
            rounded-xl
            bg-[#F4F6F8]
            p-5
          ">

            <h3 className="
              mb-2
              font-semibold
              text-[#1A202C]
            ">
              🔒 Privacy Questions
            </h3>

            <p className="text-gray-600">
              Ask us about how image processing and
              privacy work.
            </p>

          </div>


          <div className="
            rounded-xl
            bg-[#F4F6F8]
            p-5
          ">

            <h3 className="
              mb-2
              font-semibold
              text-[#1A202C]
            ">
              💬 General Feedback
            </h3>

            <p className="text-gray-600">
              We&apos;d appreciate your thoughts about the
              website and the experience.
            </p>

          </div>

        </div>

      </section>


      {/* Response */}

      <section className="
        mt-10
        rounded-xl
        bg-[#F4F6F8]
        p-6
      ">

        <h2 className="
          mb-3
          text-xl
          font-bold
          text-[#1A202C]
        ">
          Before You Contact Us
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          For common questions about compression,
          supported formats, privacy, and target file
          sizes, check our FAQ page first.
        </p>

        <a
          href="/faq"
          className="
            mt-4
            inline-block
            font-semibold
            text-[#0066FF]
            hover:underline
          "
        >
          Visit FAQ →
        </a>

      </section>

    </div>

  </section>

</main>

);
}