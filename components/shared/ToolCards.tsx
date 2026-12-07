
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { tools } from "../../config/tools";
import ToolIcon from "./ToolIcon";

interface ToolCardsProps {
  currentTool?: string;
}

export default function ToolCards({
  currentTool = "image-compressor",
}: ToolCardsProps) {
  const otherTools = tools.filter(
    (tool) => tool.id !== currentTool
  );

  return (
    <section className="mt-12">
      <h2 className="text-center text-2xl font-bold text-gray-900">
        Explore More Tools
      </h2>

      <p className="mt-2 text-center text-sm text-gray-600">
        Everything you need to manage your images.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {otherTools.map((tool) => (
          <Link
            key={tool.id}
            href={tool.href}
            className="group rounded-xl border border-gray-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <ToolIcon
                  icon={tool.icon}
                  className="h-7 w-7"
                />
              </div>

              <ArrowRight className="h-5 w-5 text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              {tool.name}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {tool.description}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
