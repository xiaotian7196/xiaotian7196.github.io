import type { Language } from "./site";

export type AnimeCategoryId = "tv" | "movie" | "cn";

export type AnimeFilter = "all" | AnimeCategoryId;

export interface AnimeMeta {
  titleZh?: string;
  source?: string;
  updated?: string;
  note?: string;
}

export interface AnimeCategory {
  id: AnimeCategoryId;
  labels: Record<Language, string>;
}

export interface AnimeItem {
  id: string;
  category: AnimeCategoryId;
  zh: string;
  ja: string;
}

export interface AnimePayload {
  meta: AnimeMeta;
  categories: AnimeCategory[];
  items: AnimeItem[];
}
