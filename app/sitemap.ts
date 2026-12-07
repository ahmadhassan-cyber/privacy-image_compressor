import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    "https://privacy-image-compressor-ten.vercel.app";

  return [
    {
      url: `${baseUrl}/`,
    },
    {
      url: `${baseUrl}/image-converter`,
    },
    {
      url: `${baseUrl}/image-resizer`,
    },
    {
      url: `${baseUrl}/about`,
    },
    {
      url: `${baseUrl}/faq`,
    },
    {
      url: `${baseUrl}/contact`,
    },
    {
      url: `${baseUrl}/privacy`,
    },
    {
      url: `${baseUrl}/terms`,
    },
  ];
}