export default function PrivacyPage() {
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
            Privacy Policy
          </h1>

          <p className="
            mx-auto
            max-w-2xl
            text-lg
            text-gray-600
          ">
            Your privacy matters to us. Here is how
            ImageCompressor handles your information.
          </p>

          <p className="
            mt-3
            text-sm
            text-gray-500
          ">
            Last updated: August 8, 2026
          </p>

        </div>


        {/* Policy Content */}
        <div className="
          space-y-10
          rounded-2xl
          bg-white
          p-6
          shadow-sm
          md:p-10
        ">


          {/* Introduction */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              1. Introduction
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              ImageCompressor is designed to provide a
              simple and privacy-focused image compression
              experience. This Privacy Policy explains how
              information is handled when you use our website.
            </p>

          </section>


          {/* Images */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              2. Your Images
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              Image compression is performed directly in your
              web browser. Your selected images are processed
              locally on your device and are not intentionally
              uploaded to our servers as part of the compression
              process.
            </p>

            <p className="
              mt-4
              leading-relaxed
              text-gray-600
            ">
              This allows you to compress images without
              requiring us to receive or store the image files
              themselves.
            </p>

          </section>


          {/* Personal Information */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              3. Personal Information
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              The image compressor does not require you to
              create an account or provide personal information
              in order to use the basic compression feature.
            </p>

          </section>


          {/* Cookies */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              4. Cookies and Analytics
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              The website may use cookies, analytics services,
              advertising services, or similar technologies in
              the future to understand website usage, improve
              the service, or support the operation of the
              website.
            </p>

            <p className="
              mt-4
              leading-relaxed
              text-gray-600
            ">
              If such technologies are introduced, this Privacy
              Policy may be updated to explain what information
              is collected and how it is used.
            </p>

          </section>


          {/* Security */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              5. Security
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              We aim to provide a secure service and minimize
              the amount of information required to use the
              image compressor. Processing images locally in
              the browser helps reduce the need to transfer
              image files to a server.
            </p>

          </section>


          {/* Third Parties */}
          <section>

            <h2 className="
              mb-4
              text-2xl
              font-bold
              text-[#1A202C]
            ">
              6. Third-Party Services
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              Our website may use third-party services for
              hosting, analytics, security, advertising, or
              other website functionality. These services may
              process limited technical information according
              to their own privacy policies.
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
              7. Changes to This Policy
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              We may update this Privacy Policy when our
              website, features, or services change. The
              updated version will be published on this page
              with a revised update date.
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
              8. Contact
            </h2>

            <p className="
              leading-relaxed
              text-gray-600
            ">
              If you have questions about this Privacy Policy
              or how ImageCompressor handles information, you
              can contact us through the Contact page.
            </p>

          </section>


          {/* Important Note */}
          <section className="
            rounded-xl
            bg-[#F4F6F8]
            p-5
          ">

            <h2 className="
              mb-2
              font-semibold
              text-[#1A202C]
            ">
              Privacy at a glance
            </h2>

            <ul className="
              space-y-2
              text-gray-600
            ">

              <li>✓ No account required for image compression.</li>

              <li>✓ Images are processed in your browser.</li>

              <li>✓ Image files are not intentionally uploaded for compression.</li>

              <li>✓ You remain in control of your image files.</li>

            </ul>

          </section>


        </div>

      </section>

    </main>
  );
}