import Image from "next/image";
import type { ToolLogoContent } from "@/types/skill";

type ToolLogoGridProps = {
  tools: ToolLogoContent[];
};

export function ToolLogoGrid({ tools }: ToolLogoGridProps) {
  return (
    <ul className="tools-logo-grid" aria-label="Tools and technologies">
      {tools.map((tool) => (
        <li key={tool.name}>
          <Image
            src={tool.src}
            alt={tool.alt}
            width={64}
            height={64}
            unoptimized
          />
        </li>
      ))}
    </ul>
  );
}
