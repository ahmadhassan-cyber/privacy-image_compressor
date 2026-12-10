import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/config/compressionPages";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ImageCompressor for questions, feedback, bug reports and suggestions about our free online image tools.",
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
};

export default function Layout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
