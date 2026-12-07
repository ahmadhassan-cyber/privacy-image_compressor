import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "ImageCompressor  - Compress Images Online Free",
    template: "%s | ImageCompressor ",
  },

  description:
    "Compress JPG, PNG and WebP images online to your desired size. Fast, free and privacy-focused image compression directly in your browser.",

  keywords: [
    "image compressor",
    "compress image online",
    "compress JPG",
    "compress PNG",
    "compress WebP",
    "reduce image size",
    "image optimizer",
    "compress image to 100KB",
    "compress image to 200KB",
    "compress image to 500KB",
  ],

  authors: [
    {
      name: "ImageCompressor ",
    },
  ],

  creator: "ImageCompressor ",

  verification: {
    google: "mEYUwbvpWtDrCV0qzRBV4v84Hf3T0UH3aHngWBgDhqQ",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "ImageCompressor AI - Compress Images Online Free",
    description:
      "Compress JPG, PNG and WebP images to your desired size. Fast, free and privacy-focused.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F4F6F8] text-[#1A202C]">

        <Header />

        <main>
          {children}
        </main>

        <Footer />
      <Analytics />
      </body>
    </html>
  );
}