import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the ImageCompressor privacy policy to understand how our browser-based image tools handle files, analytics and user privacy.",
  alternates: {
    canonical: `${siteUrl}/privacy`,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
