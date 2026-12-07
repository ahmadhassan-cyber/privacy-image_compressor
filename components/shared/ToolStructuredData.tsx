interface ToolStructuredDataProps {
  name: string;
  description: string;
  path: string;
}

export default function ToolStructuredData({
  name,
  description,
  path,
}: ToolStructuredDataProps) {
  const siteUrl =
    "https://privacy-image-compressor-ten.vercel.app";

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: `${siteUrl}${path}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}