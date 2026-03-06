import { BuilderWorkspace } from "@/components/builder/builder-workspace";

interface BuilderPageProps {
  params: Promise<{ templateId: string }>;
}

export default async function BuilderPage({ params }: BuilderPageProps) {
  const { templateId } = await params;

  return <BuilderWorkspace templateId={templateId} />;
}
