import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { ToolDefinition } from "@/lib/tools";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type ToolCardProps = {
  tool: ToolDefinition;
};

export function ToolCard({ tool }: ToolCardProps) {
  const Icon = tool.icon;

  return (
    <Link href={tool.href} className="group block h-full">
      <Card className="flex h-full flex-col transition-all duration-150 hover:border-primary/20 hover:shadow-md">
        <div className="mb-4 flex size-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <CardTitle className="text-base">{tool.name}</CardTitle>
        <CardDescription className="mt-2 flex-1">{tool.description}</CardDescription>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
          Utiliser l&apos;outil
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </Card>
    </Link>
  );
}
