import Link from "next/link";
import { Minimize2, ShieldCheck } from "lucide-react";

import {
  tools,
  companyLinks,
  legalLinks,
} from "../config/tools";

import {
  compressionPages,
  compressionSizes,
} from "../config/compressionPages";

export default function Footer() {
  return (
    <footer className="bg-[#1A202C] text-gray-300">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold text-white"
            >
              <Minimize2 className="h-6 w-6 text-blue-400" />
              ImageCompressor
            </Link>

            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Free, fast and privacy-focused online image tools.
              Process your images directly in your browser.
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm text-green-400">
              <ShieldCheck className="h-5 w-5" />
              Privacy by design
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-semibold text-white">
              Image Tools
            </h2>

            <ul className="space-y-3 text-sm">
              {tools.map((tool) => (
                <li key={tool.id}>
                  <Link
                    href={tool.href}
                    className="transition hover:text-white"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="mb-4 mt-6 font-semibold text-white">
              Popular Compression Sizes
            </h2>

            <ul className="space-y-3 text-sm">
              {compressionSizes.map((size) => (
                <li key={size}>
                  <Link
                    href={`/${compressionPages[size].slug}`}
                    className="transition hover:text-white"
                  >
                    Compress Image to {size} KB
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-semibold text-white">
              Company
            </h2>

            <ul className="space-y-3 text-sm">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-semibold text-white">
              Legal
            </h2>

            <ul className="space-y-3 text-sm">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} ImageCompressor. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

