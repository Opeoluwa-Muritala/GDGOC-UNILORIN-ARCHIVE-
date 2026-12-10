import { ProjectDetailPage } from "@/features/project-detail/project-detail-page";

export const instant = false;

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProjectDetailPage id={id} key={id} />;
}
