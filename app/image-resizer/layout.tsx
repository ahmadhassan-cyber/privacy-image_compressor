import type { Metadata } from "next";
import type { ReactNode } from "react";

const url =
  "https://privacy-image-compressor-ten.vercel.app/image-resizer";

const title =
  "Resize Images Online Free - Change Image Dimensions | ImageCompressor";

const description =
  "Resize JPG, PNG and WebP images online to custom pixel dimensions. Maintain aspect ratio and resize images privately in your browser for free.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: url,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url,
    type: "website",
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}