
import {
  Minimize2,
  ArrowLeftRight,
  Maximize,
} from "lucide-react";

import type { ToolIcon as ToolIconType } from "../../config/tools";

interface ToolIconProps {
  icon: ToolIconType;
  className?: string;
}

export default function ToolIcon({
  icon,
  className = "h-6 w-6",
}: ToolIconProps) {
  const icons = {
    compress: Minimize2,
    convert: ArrowLeftRight,
    resize: Maximize,
  };

  const Icon = icons[icon];

  return (
    <Icon
      className={className}
      aria-hidden="true"
    />
  );
}
