import { SubmissionSuccess } from "@/features/project-submission/submission-success";

export const instant = false;

export default async function SubmittedPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SubmissionSuccess id={id} />;
}
