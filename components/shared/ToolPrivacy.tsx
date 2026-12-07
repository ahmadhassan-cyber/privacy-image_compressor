import { ShieldCheck } from "lucide-react";

export default function ToolPrivacy() {
  return (
    <div className="mt-4 flex items-center justify-center
      gap-2 text-center text-xs text-gray-600">

      <ShieldCheck className="h-4 w-4 shrink-0 text-green-600" />

      <span>
        Your images never leave your device.
      </span>

    </div>
  );
}