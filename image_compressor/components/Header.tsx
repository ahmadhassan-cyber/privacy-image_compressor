"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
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

          <Link
            href="/"
            className="font-medium hover:text-[#0066FF] transition"
          >
            Compress
          </Link>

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

            <Link
              href="/"
              onClick={closeMenu}
              className="font-medium text-gray-700 hover:text-[#0066FF]"
            >
              Compress
            </Link>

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