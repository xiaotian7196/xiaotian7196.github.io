import type { Language } from "./site";

export type ProjectCategory = "taxi" | "atc";

export type ProjectFilter = "all" | ProjectCategory;

export type ProjectAccent = "jpntaxi" | "strips";

export interface ProjectLocalizedCopy {
  title: string;
  description: string;
  stack: string;
}

export interface ProjectItem {
  id: string;
  accent: ProjectAccent;
  category: ProjectCategory;
  code: string;
  repoSlug: string;
  repoUrl: string;
  liveUrl: string;
  liveDisplay: string;
  tags: readonly string[];
  i18n: Record<Language, ProjectLocalizedCopy>;
}
