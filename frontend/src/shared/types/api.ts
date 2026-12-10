export type ProjectSort = "newest" | "name" | "team" | "year";

export interface ProjectSummary {
  id: string;
  name: string;
  teamName: string;
  programme: string;
  year: number;
  coverImageUrl: string;
  createdAt: string;
}

export interface ProjectListResponse {
  data: ProjectSummary[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProjectMember {
  fullName: string;
}

export interface ProjectDetail extends ProjectSummary {
  description: string;
  githubUrl: string | null;
  liveUrl: string | null;
  appFileUrl: string | null;
  images: string[];
  members: ProjectMember[];
}

export interface ProjectMemberSubmission {
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  role: "designer" | "developer" | "team_lead";
}

export interface ProjectSubmission {
  name: string;
  teamName: string;
  programme: string;
  year: number;
  description: string;
  githubUrl: string;
  liveUrl: string;
  members: ProjectMemberSubmission[];
  cover: File;
  images: File[];
  appFile: File | null;
}

export interface CreateProjectResponse {
  id: string | null;
}
