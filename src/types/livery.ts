export type LiveryGameFilter = "" | "MFS 2020" | "Xplane 11/12";

export interface LiveryItem {
  id: number | string;
  name?: string;
  description?: string;
  game?: string;
  aircraft?: string;
  image_url?: string;
  download_url_cn?: string;
  download_url_global?: string;
  version?: string;
}

export interface LiveryApiResponse {
  items: LiveryItem[];
  page?: number;
  page_size?: number;
  total: number;
  total_pages: number;
}
