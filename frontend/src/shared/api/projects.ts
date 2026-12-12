import { apiRequest } from "@/shared/api/client";
import type {
  CreateProjectResponse,
  ProjectDetail,
  ProjectListResponse,
  ProjectSort,
  ProjectSubmission,
} from "@/shared/types/api";

export interface ProjectListParams {
  q?: string;
  sort: ProjectSort;
  page: number;
  limit: number;
}

export function getProjects(
  params: ProjectListParams,
  signal?: AbortSignal,
): Promise<ProjectListResponse> {
  const query = new URLSearchParams({
    sort: params.sort,
    page: String(params.page),
    limit: String(params.limit),
  });

  if (params.q?.trim()) {
    query.set("q", params.q.trim());
  }

  return apiRequest<ProjectListResponse>(`/api/projects?${query}`, { signal });
}

export function getProject(id: string, signal?: AbortSignal): Promise<ProjectDetail> {
  return apiRequest<ProjectDetail>(`/api/projects/${encodeURIComponent(id)}`, { signal });
}

export function getProgrammes(signal?: AbortSignal): Promise<{ data: string[] }> {
  return apiRequest<{ data: string[] }>("/api/programmes", { signal });
}

export function createProject(
  submission: ProjectSubmission,
): Promise<CreateProjectResponse> {
  const form = new FormData();
  form.append("name", submission.name.trim());
  form.append("teamName", submission.teamName.trim());
  form.append("programme", submission.programme.trim());
  form.append("year", String(submission.year));
  form.append("description", submission.description.trim());
  form.append("githubUrl", submission.githubUrl.trim());
  form.append("liveUrl", submission.liveUrl.trim());
  form.append(
    "builders",
    submission.members.map((member) => member.fullName.trim()).filter(Boolean).join("\n"),
  );
  form.append("members", JSON.stringify(submission.members));
  form.append("website", "");
  form.append("cover", submission.cover);

  for (const image of submission.images) {
    form.append("images", image);
  }

  if (submission.appFile) {
    form.append("appFile", submission.appFile);
  }

  return apiRequest<CreateProjectResponse>("/api/projects", {
    method: "POST",
    body: form,
  });
}
