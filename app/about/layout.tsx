import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ImageCompressor and our free, privacy-focused browser-based tools for image compression, conversion and resizing.",
  alternates: {
    canonical: `${siteUrl}/about`,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
