import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#1A202C] text-white mt-16">

      <div className="
        max-w-6xl
        mx-auto
        px-6
        py-12
        grid
        md:grid-cols-4
        gap-10
      ">

        {/* Brand */}

        <div>

          <Link
            href="/"
            className="
              text-2xl
              font-bold
              text-blue-400
            "
          >
            ImageCompressor
          </Link>

          <p className="
            mt-4
            text-gray-300
            leading-relaxed
          ">
            Compress images to your desired size
            while keeping quality.
            Fast, free and secure.
          </p>

        </div>


        {/* Tools */}

        <div>

          <h3 className="
            font-semibold
            text-lg
            mb-4
          ">
            Tools
          </h3>

          <ul className="
            space-y-3
            text-gray-300
          ">

            <li>
              <Link
                href="/"
                className="hover:text-white transition"
              >
                Compress Images
              </Link>
            </li>
            
            <li>
               <Link href="/image-converter" className="hover:text-white transition">
              Convert Images
            </Link>
            </li>
            

            <Link href="/image-resizer" className="hover:text-white transition">
             Resize Images
            </Link>

          </ul>

        </div>


        {/* Company */}

        <div>

          <h3 className="
            font-semibold
            text-lg
            mb-4
          ">
            Company
          </h3>

          <ul className="
            space-y-3
            text-gray-300
          ">

            <li>
              <Link
                href="/about"
                className="hover:text-white transition"
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/faq"
                className="hover:text-white transition"
              >
                FAQ
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                className="hover:text-white transition"
              >
                Contact
              </Link>
            </li>

          </ul>

        </div>


        {/* Legal / Features */}

        <div>

          <h3 className="
            font-semibold
            text-lg
            mb-4
          ">
            Legal
          </h3>

          <ul className="
            space-y-3
            text-gray-300
          ">

            <li>
              <Link
                href="/privacy"
                className="hover:text-white transition"
              >
                Privacy Policy
              </Link>
            </li>

            <li>
              <Link
                href="/terms"
                className="hover:text-white transition"
              >
                Terms of Service
              </Link>
            </li>

            <li className="text-gray-400">
              🔒 Privacy First
            </li>

            <li className="text-gray-400">
              ⚡ Fast Processing
            </li>

          </ul>

        </div>

      </div>


      {/* Copyright */}

      <div className="
        border-t
        border-gray-700
        py-5
        text-center
        text-gray-400
        text-sm
      ">

        © 2026 ImageCompressor.
        All rights reserved.

      </div>

    </footer>
  );
};

export default Footer;