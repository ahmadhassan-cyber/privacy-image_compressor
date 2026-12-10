import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Read the terms of service for using ImageCompressor and its free online image compression, conversion and resizing tools.",
  alternates: {
    canonical: `${siteUrl}/terms`,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
