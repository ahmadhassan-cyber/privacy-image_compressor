
export type ToolCategory = "image" | "pdf" | "document" | "utility";

export type ToolIcon = "compress" | "convert" | "resize";

export interface Tool {
  id: string;
  name: string;
  description: string;
  href: string;
  category: ToolCategory;
  icon: ToolIcon;
}

export const tools: Tool[] = [
  {
    id: "image-compressor",
    name: "Image Compressor",
    description: "Reduce image file size quickly and privately.",
    href: "/",
    category: "image",
    icon: "compress",
  },
  {
    id: "image-converter",
    name: "Image Converter",
    description: "Convert images between JPG, PNG and WebP.",
    href: "/image-converter",
    category: "image",
    icon: "convert",
  },
  {
    id: "image-resizer",
    name: "Image Resizer",
    description: "Resize images to your desired dimensions.",
    href: "/image-resizer",
    category: "image",
    icon: "resize",
  },
];

export const toolCategories = {
  image: "Image Tools",
  pdf: "PDF Tools",
  document: "Document Tools",
  utility: "Other Tools",
};

export const compressionTargets = [
  {
    size: 100,
    label: "Compress Image to 100 KB",
    href: "/compress-image-to-100kb",
  },
  {
    size: 50,
    label: "Compress Image to 50 KB",
    href: "/compress-image-to-50kb",
  },
  {
    size: 200,
    label: "Compress Image to 200 KB",
    href: "/compress-image-to-200kb",
  },
  {
    size: 20,
    label: "Compress Image to 20 KB",
    href: "/compress-image-to-20kb",
  },
];

export const companyLinks = [
  { name: "About Us", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Contact Us", href: "/contact" },
];

export const legalLinks = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms of Service", href: "/terms" },
];
