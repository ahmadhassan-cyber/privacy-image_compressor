import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Free Online Image Tools | ImageCompressor",
    template: "%s | ImageCompressor",
  },

  description:
    "Compress, convert and resize images online for free. Fast, private image processing directly in your browser without uploading your files.",

  applicationName: "ImageCompressor",

  authors: [
    {
      name: "ImageCompressor",
    },
  ],

  creator: "ImageCompressor",

  verification: {
    google: "mEYUwbvpWtDrCV0qzRBV4v84Hf3T0UH3aHngWBgDhqQ",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Free Online Image Tools | ImageCompressor",
    description:
      "Compress, convert and resize images privately in your browser. Free and no registration required.",
    siteName: "ImageCompressor",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "Free Online Image Tools | ImageCompressor",
    description:
      "Free, fast and private browser-based image tools.",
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

        <main>{children}</main>

        <Footer />

        <Analytics />
      </body>
    </html>
  );
}
