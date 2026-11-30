import type { Language } from "./site";

export type ProjectCategory = "taxi" | "atc";

export type ProjectFilter = "all" | ProjectCategory;

export type ProjectAccent = "narita" | "haneda" | "strips";

export interface ProjectLocalizedCopy {
  title: string;
  sub: string;
  description: string;
  scope: string;
  data: string;
  stack: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  accent: ProjectAccent;
  category: ProjectCategory;
  code: string;
  badge: string;
  repoSlug: string;
  repoUrl: string;
  liveUrl: string;
  liveDisplay: string;
  tags: readonly string[];
  i18n: Record<Language, ProjectLocalizedCopy>;
}
