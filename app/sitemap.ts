
import type { MetadataRoute } from "next";

import {
  siteUrl,
  compressionPages,
  compressionSizes,
} from "../config/compressionPages";

export default function sitemap(): MetadataRoute.Sitemap {
  const existingRoutes = [
    "",
    "/image-converter",
    "/image-resizer",
    "/about",
    "/faq",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const compressionRoutes = compressionSizes.map(
    (size) => `/${compressionPages[size].slug}`
  );

  return [...existingRoutes, ...compressionRoutes].map(
    (route) => ({
      url: `${siteUrl}${route}`,
    })
  );
}
