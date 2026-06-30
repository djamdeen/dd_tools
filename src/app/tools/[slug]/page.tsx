import { ToolRenderer } from "@/components/tools/ToolRenderer";
import { ToolPageLayout } from "@/components/layout/ToolPageLayout";
import { isRegisteredTool } from "@/lib/registered-tools";
import { getToolById, tools } from "@/lib/tools";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.id }));
}

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolById(slug);

  if (!tool) {
    return { title: "Outil introuvable" };
  }

  return {
    title: tool.name,
    description: tool.description,
  };
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolById(slug);

  if (!tool || !isRegisteredTool(slug)) {
    notFound();
  }

  return (
    <ToolPageLayout tool={tool}>
      <ToolRenderer toolId={slug} />
    </ToolPageLayout>
  );
}
