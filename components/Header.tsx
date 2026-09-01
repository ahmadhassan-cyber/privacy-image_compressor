"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setToolsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-bold text-[#0066FF]"
        >
          ImageCompressor
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700">

          {/* Tools Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen(!toolsOpen)}
              aria-expanded={toolsOpen}
              className="font-medium hover:text-[#0066FF] transition flex items-center gap-1"
            >
              Tools
              <span className="text-sm">▾</span>
            </button>

            {toolsOpen && (
              <div className="absolute top-full left-0 mt-3 w-56 rounded-lg border bg-white shadow-lg py-2">

                <Link
                  href="/"
                  onClick={closeMenu}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  Image Compressor
                </Link>

                <Link
                  href="/image-converter"
                  onClick={closeMenu}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  Image Converter
                </Link>

                <Link
                  href="/image-resizer"
                  onClick={closeMenu}
                  className="block px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#0066FF]"
                >
                  Image Resizer
                </Link>

              </div>
            )}
          </div>

          <Link
            href="/about"
            className="font-medium hover:text-[#0066FF] transition"
          >
            About
          </Link>

          <Link
            href="/faq"
            className="font-medium hover:text-[#0066FF] transition"
          >
            FAQ
          </Link>

          <Link
            href="/privacy"
            className="font-medium hover:text-[#0066FF] transition"
          >
            Privacy
          </Link>

        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="md:hidden text-2xl text-gray-700"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="md:hidden border-t bg-white">

          <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-4">

            {/* Mobile Tools */}
            <div>
              <button
                type="button"
                onClick={() => setToolsOpen(!toolsOpen)}
                aria-expanded={toolsOpen}
                className="w-full flex items-center justify-between font-medium text-gray-700 hover:text-[#0066FF]"
              >
                <span>Tools</span>
                <span className="text-sm">
                  {toolsOpen ? "▴" : "▾"}
                </span>
              </button>

              {toolsOpen && (
                <div className="mt-3 ml-4 flex flex-col gap-3 border-l pl-4">

                  <Link
                    href="/"
                    onClick={closeMenu}
                    className="text-sm text-gray-700 hover:text-[#0066FF]"
                  >
                    Image Compressor
                  </Link>

                  <Link
                    href="/image-converter"
                    onClick={closeMenu}
                    className="text-sm text-gray-700 hover:text-[#0066FF]"
                  >
                    Image Converter
                  </Link>

                  <Link
                    href="/image-resizer"
                    onClick={closeMenu}
                    className="text-sm text-gray-700 hover:text-[#0066FF]"
                  >
                    Image Resizer
                  </Link>

                </div>
              )}
            </div>

            <Link
              href="/about"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              About
            </Link>

            <Link
              href="/faq"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              FAQ
            </Link>

            <Link
              href="/privacy"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              Privacy
            </Link>

            <Link
              href="/terms"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              Terms
            </Link>

            <Link
              href="/contact"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              Contact
            </Link>

          </div>

        </nav>
      )}
    </header>
  );
}