import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F4F6F8] px-6 py-12">

      <section className="mx-auto max-w-4xl">

        {/* Page Header */}
        <div className="text-center mb-12">

          <h1 className="
            text-4xl
            md:text-5xl
            font-bold
            text-[#1A202C]
            mb-4
          ">
            About ImageCompressor
          </h1>

          <p className="
            text-lg
            text-gray-600
            max-w-2xl
            mx-auto
          ">
            A simple, fast and privacy-focused way to
            compress your images online.
          </p>

        </div>


        {/* Main Content */}
        <div className="
          bg-white
          rounded-2xl
          shadow-sm
          p-6
          md:p-10
          space-y-10
        ">

          {/* Our Mission */}
          <section>

            <h2 className="
              text-2xl
              font-bold
              text-[#1A202C]
              mb-4
            ">
              Our Mission
            </h2>

            <p className="
              text-gray-600
              leading-relaxed
            ">
              ImageCompressor was created to make image
              compression simple and accessible to everyone.
              You should not need complicated software or
              technical knowledge just to reduce the size
              of an image.
            </p>

          </section>


          {/* Privacy */}
          <section>

            <h2 className="
              text-2xl
              font-bold
              text-[#1A202C]
              mb-4
            ">
              Privacy First
            </h2>

            <p className="
              text-gray-600
              leading-relaxed
            ">
              Privacy is one of the core principles behind
              ImageCompressor. Images are processed directly
              in your browser instead of being uploaded to
              our servers for compression.
            </p>

            <p className="
              mt-4
              text-gray-600
              leading-relaxed
            ">
              This means your images can stay on your device
              while you use the tool.
            </p>

          </section>


          {/* Simple */}
          <section>

            <h2 className="
              text-2xl
              font-bold
              text-[#1A202C]
              mb-4
            ">
              Simple by Design
            </h2>

            <p className="
              text-gray-600
              leading-relaxed
            ">
              Upload an image, choose your desired compression
              size and let the browser handle the rest.
              There is no account required and no complicated
              setup.
            </p>

          </section>


          {/* What We Believe */}
          <section>

            <h2 className="
              text-2xl
              font-bold
              text-[#1A202C]
              mb-6
            ">
              What We Believe
            </h2>

            <div className="
              grid
              md:grid-cols-2
              gap-5
            ">

              <div className="
                rounded-xl
                bg-[#F4F6F8]
                p-5
              ">

                <h3 className="
                  font-semibold
                  text-[#1A202C]
                  mb-2
                ">
                  🔒 Privacy
                </h3>

                <p className="text-gray-600">
                  Your personal files should remain yours.
                </p>

              </div>


              <div className="
                rounded-xl
                bg-[#F4F6F8]
                p-5
              ">

                <h3 className="
                  font-semibold
                  text-[#1A202C]
                  mb-2
                ">
                  ⚡ Speed
                </h3>

                <p className="text-gray-600">
                  Image compression should be quick and easy.
                </p>

              </div>


              <div className="
                rounded-xl
                bg-[#F4F6F8]
                p-5
              ">

                <h3 className="
                  font-semibold
                  text-[#1A202C]
                  mb-2
                ">
                  🎯 Simplicity
                </h3>

                <p className="text-gray-600">
                  Powerful tools don&apos;t need complicated interfaces.
                </p>

              </div>


              <div className="
                rounded-xl
                bg-[#F4F6F8]
                p-5
              ">

                <h3 className="
                  font-semibold
                  text-[#1A202C]
                  mb-2
                ">
                  🌎 Accessibility
                </h3>

                <p className="text-gray-600">
                  Useful tools should be available to everyone.
                </p>

              </div>

            </div>

          </section>


          {/* CTA */}
          <section className="
            text-center
            pt-4
          ">

            <h2 className="
              text-2xl
              font-bold
              text-[#1A202C]
              mb-3
            ">
              Ready to compress an image?
            </h2>

            <p className="
              text-gray-600
              mb-6
            ">
              Try ImageCompressor for free.
            </p>

            <Link
              href="/"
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
              Compress an Image
            </Link>

          </section>

        </div>

      </section>

    </main>
  );
}