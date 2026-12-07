export default function TermsPage() {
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
        Terms of Service
      </h1>

      <p className="
        mx-auto
        max-w-2xl
        text-lg
        text-gray-600
      ">
        Please read these terms before using
        ImageCompressor.
      </p>

      <p className="
        mt-3
        text-sm
        text-gray-500
      ">
        Last updated: August 8, 2026
      </p>

    </div>


    {/* Terms Content */}

    <div className="
      space-y-10
      rounded-2xl
      bg-white
      p-6
      shadow-sm
      md:p-10
    ">

      {/* Acceptance */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          1. Acceptance of Terms
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          By accessing or using ImageCompressor, you
          agree to these Terms of Service. If you do not
          agree with these terms, please do not use the
          service.
        </p>

      </section>


      {/* Service */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          2. Our Service
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          ImageCompressor provides browser-based image
          compression tools designed to help users reduce
          the size of image files.
        </p>

        <p className="
          mt-4
          leading-relaxed
          text-gray-600
        ">
          We may improve, modify, add, or remove features
          from the service over time.
        </p>

      </section>


      {/* User Responsibility */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          3. User Responsibility
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          You are responsible for the files you choose
          to process using ImageCompressor. You should
          maintain appropriate backups of important files
          before using any file-processing tool.
        </p>

      </section>


      {/* Acceptable Use */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          4. Acceptable Use
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          You agree not to use ImageCompressor in a way
          that violates applicable laws or regulations,
          interferes with the operation of the service,
          or attempts to abuse, disrupt, or compromise
          the website.
        </p>

      </section>


      {/* Availability */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          5. Availability
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          We aim to keep ImageCompressor available and
          reliable, but we cannot guarantee that the
          service will always be available, uninterrupted,
          or free from errors.
        </p>

      </section>


      {/* Results */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          6. Compression Results
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          Image compression results can vary depending
          on the original image, format, dimensions,
          browser, and selected settings. We do not
          guarantee a specific visual quality or exact
          file size for every image.
        </p>

      </section>


      {/* Intellectual Property */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          7. Intellectual Property
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          The ImageCompressor website, branding, design,
          software, and original content are protected
          by applicable intellectual property laws.
          You may not copy, reproduce, or redistribute
          our website or its original content without
          appropriate permission.
        </p>

      </section>


      {/* Disclaimer */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          8. Disclaimer
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          ImageCompressor is provided on an &quot;as available&quot;
          basis. We make reasonable efforts to provide a
          useful and reliable service, but we do not
          guarantee that the service will always meet
          every user&apos;s requirements.
        </p>

      </section>


      {/* Changes */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
        ">
          9. Changes to These Terms
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          These Terms of Service may be updated as the
          website and its features develop. Any updated
          version will be published on this page with a
          revised update date.
        </p>

      </section>


      {/* Contact */}

      <section>

        <h2 className="
          mb-4
          text-2xl
          font-bold
          text-[#1A202C]
          ">
          10. Contact
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          If you have questions about these Terms of
          Service, please visit our Contact page.
        </p>

        <a
          href="/contact"
          className="
            mt-4
            inline-block
            font-semibold
            text-[#0066FF]
            hover:underline
          "
        >
          Contact Us →
        </a>

      </section>


      {/* Summary */}

      <section className="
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
          In short
        </h2>

        <p className="
          leading-relaxed
          text-gray-600
        ">
          Use ImageCompressor responsibly, keep backups
          of important files, and understand that
          compression results may vary between images
          and devices.
        </p>

      </section>

    </div>

  </section>

</main>

);
}