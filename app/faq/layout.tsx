import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about image compression, image conversion, resizing, supported formats and browser-based privacy.",
  alternates: {
    canonical: `${siteUrl}/faq`,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
