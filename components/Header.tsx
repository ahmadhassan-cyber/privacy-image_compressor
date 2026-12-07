
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  Minimize2,
} from "lucide-react";

import { tools } from "../config/tools";
import ToolIcon from "./shared/ToolIcon";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  function closeMenus() {
    setMenuOpen(false);
    setToolsOpen(false);
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setToolsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setToolsOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">

        <Link
          href="/"
          onClick={closeMenus}
          className="flex items-center gap-2 font-bold text-blue-600"
        >
          <Minimize2 className="h-6 w-6" aria-hidden="true" />

          <span className="text-lg sm:text-xl">
            ImageCompressor
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >

          <div ref={dropdownRef} className="relative">

            <button
              type="button"
              aria-expanded={toolsOpen}
              aria-controls="desktop-tools"
              onClick={() => setToolsOpen(!toolsOpen)}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-blue-600"
            >
              Tools

              <ChevronDown
                className={`h-4 w-4 transition-transform ${
                  toolsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {toolsOpen && (
              <div
                id="desktop-tools"
                className="absolute right-0 top-full mt-4 w-80 rounded-xl border border-gray-200 bg-white p-2 shadow-xl"
              >
                {tools.map((tool) => (
                  <Link
                    key={tool.id}
                    href={tool.href}
                    onClick={closeMenus}
                    className="flex items-start gap-3 rounded-lg p-3 hover:bg-blue-50"
                  >
                    <div className="rounded-lg bg-blue-100 p-2 text-blue-600">
                      <ToolIcon icon={tool.icon} />
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-900">
                        {tool.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {tool.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

          </div>

          <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            About
          </Link>

          <Link href="/faq" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            FAQ
          </Link>

          <Link href="/privacy" className="text-sm font-medium text-gray-700 hover:text-blue-600">
            Privacy
          </Link>

        </nav>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-gray-200 bg-white px-4 py-4 md:hidden"
        >

          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Image Tools
          </p>

          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              onClick={closeMenus}
              className="flex items-center gap-3 rounded-lg p-3 text-sm font-medium text-gray-700 hover:bg-blue-50"
            >
              <ToolIcon
                icon={tool.icon}
                className="h-5 w-5 text-blue-600"
              />

              {tool.name}
            </Link>
          ))}

          <div className="mt-3 space-y-1 border-t border-gray-200 pt-3">
            {[
              ["About", "/about"],
              ["FAQ", "/faq"],
              ["Privacy", "/privacy"],
              ["Terms", "/terms"],
              ["Contact", "/contact"],
            ].map(([name, href]) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenus}
                className="block rounded-lg p-3 text-sm text-gray-700 hover:bg-gray-100"
              >
                {name}
              </Link>
            ))}
          </div>

        </nav>
      )}

    </header>
  );
}
