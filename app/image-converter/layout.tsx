import type { Metadata } from "next";
import type { ReactNode } from "react";

const url =
  "https://privacy-image-compressor-ten.vercel.app/image-converter";

const title =
  "Convert Images Online Free - JPG, PNG, WebP | ImageCompressor";

const description =
  "Convert images between JPG, PNG and WebP online for free. Fast, private image conversion directly in your browser without uploading files.";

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