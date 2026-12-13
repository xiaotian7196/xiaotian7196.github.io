import "./styles/base.css";
import "./styles/livery.css";
import {
  escapeHtml,
  getCurrentLanguage,
  initializeSite,
  isSafeHttpUrl,
  onLanguageChange,
  updateDocumentMeta,
} from "./site";
import type { LiveryApiResponse, LiveryGameFilter, LiveryItem } from "./types/livery";
import type { Language } from "./types/site";

interface LiveryText {
  documentTitle: string;
  description: string;
  loading: string;
  count: string;
  empty: string;
  error: string;
  rateLimit: string;
  detail: string;
  aircraft: string;
  game: string;
  version: string;
  download: string;
  cn: string;
  global: string;
  noDownload: string;
  close: string;
}

const LIVERY_TEXT: Record<Language, LiveryText> = {
  zh: {
    documentTitle: "模拟飞行涂装站 | xiaotian7196",
    description: "Xiaotian 的模拟飞行涂装站：浏览、搜索并下载 MSFS 与 X-Plane 涂装",
    loading: "正在载入涂装…",
    count: "显示 {n} 套涂装",
    empty: "没有找到匹配的涂装。",
    error: "API 暂时无法连接，涂装列表不可用。",
    rateLimit: "API 请求次数过多，请稍等再试。",
    detail: "涂装详情",
    aircraft: "机型",
    game: "模拟器",
    version: "版本",
    download: "下载涂装",
    cn: "国内下载",
    global: "全球下载",
    noDownload: "暂无下载地址",
    close: "关闭",
  },
  en: {
    documentTitle: "Flight Sim Liveries | xiaotian7196",
    description: "Xiaotian's flight simulator livery station for MSFS and X-Plane",
    loading: "Loading liveries…",
    count: "Showing {n} liveries",
    empty: "No liveries matched.",
    error: "The API is unavailable. The livery list cannot be displayed.",
    rateLimit: "Too many API requests. Please wait and try again.",
    detail: "Livery details",
    aircraft: "Aircraft",
    game: "Simulator",
    version: "Version",
    download: "Download",
    cn: "CN mirror",
    global: "Global mirror",
    noDownload: "No download link",
    close: "Close",
  },
  ja: {
    documentTitle: "フライトシム塗装ステーション | xiaotian7196",
    description: "Xiaotianのフライトシミュレーター塗装ステーション：MSFS・X-Plane向け塗装一覧",
    loading: "塗装を読み込み中…",
    count: "{n}件の塗装",
    empty: "一致する塗装がありません。",
    rateLimit: "APIリクエストが多すぎます。しばらくしてから再試行してください。",
    error: "APIに接続できないため、塗装一覧を表示できません。",
    detail: "塗装の詳細",
    aircraft: "機体",
    game: "シミュレーター",
    version: "バージョン",
    download: "ダウンロード",
    cn: "中国ミラー",
    global: "グローバル",
    noDownload: "ダウンロード先なし",
    close: "閉じる",
  },
};

const API = "https://api.xn--3ckue.jp/api/v1/liveries";

function isLiveryGameFilter(value: string | undefined): value is LiveryGameFilter {
  return value === "" || value === "MFS 2020" || value === "Xplane 11/12";
}

function initializeLiveryPage(): void {
  initializeSite({ skipDocumentMeta: true });

  const grid = document.getElementById("livery-grid");
  const result = document.getElementById("livery-result-count");
  const pagination = document.getElementById("livery-pagination");
  const search = document.getElementById("livery-search") as HTMLInputElement | null;
  const form = document.getElementById("livery-search-form") as HTMLFormElement | null;
  const reset = document.getElementById("livery-reset") as HTMLButtonElement | null;
  const modal = document.getElementById("livery-modal");
  const modalContent = document.getElementById("livery-modal-content");
  const modalClose = document.querySelector<HTMLButtonElement>(".livery-modal-close");

  if (!grid || !result || !pagination || !search || !form || !reset || !modal || !modalContent) {
    return;
  }

  let game: LiveryGameFilter = "";
  let keyword = "";
  let page = 1;
  let data: LiveryApiResponse = { items: [], total: 0, total_pages: 0 };
  let apiUnavailable = false;
  let apiRateLimited = false;
  let activeRequest: AbortController | null = null;
  let lastTrigger: HTMLElement | null = null;

  const lang = (): LiveryText => LIVERY_TEXT[getCurrentLanguage()];
  const labelGame = (value: string | undefined): string => String(value || "—").toUpperCase();

  const syncPageMeta = (): void => {
    const dict = lang();
    updateDocumentMeta(dict.documentTitle, dict.description);
    modalClose?.setAttribute("aria-label", dict.close);
  };

  const queryUrl = (): string => {
    const params = new URLSearchParams({ page: String(page), page_size: "20" });
    if (keyword) {
      params.set("search", keyword);
    }
    if (game) {
      params.set("game", game);
    }
    return `${API}?${params.toString()}`;
  };

  const card = (item: LiveryItem): string => {
    const image = isSafeHttpUrl(item.image_url)
      ? `<img alt="" loading="lazy" src="${escapeHtml(item.image_url)}">`
      : "✈";
    return `<article class="livery-card"><div class="livery-card-image">${image}</div><div class="livery-card-body"><div class="livery-card-game"><span>${escapeHtml(labelGame(item.game))}</span><span>#${escapeHtml(item.id)}</span></div><h3>${escapeHtml(item.name || "Untitled livery")}</h3><p class="livery-card-aircraft">${escapeHtml(item.aircraft || "Aircraft not specified")}</p><div class="livery-card-footer"><button class="livery-card-action" data-livery-id="${escapeHtml(item.id)}" type="button">${escapeHtml(lang().detail)} ↗</button><span class="livery-card-version">${escapeHtml(item.version || "—")}</span></div></div></article>`;
  };

  const openDetail = (item: LiveryItem | undefined, trigger: HTMLElement | null): void => {
    if (!item) {
      return;
    }
    lastTrigger = trigger;
    const links = (
      [
        [item.download_url_cn, lang().cn],
        [item.download_url_global, lang().global],
      ] as const
    )
      .filter((entry): entry is readonly [string, string] => isSafeHttpUrl(entry[0]))
      .map(
        ([url, name]) =>
          `<a class="button button-secondary" href="${escapeHtml(url)}" rel="noopener noreferrer" target="_blank">${escapeHtml(name)} ↗</a>`,
      )
      .join("");

    modalContent.innerHTML = `<div class="livery-detail"><p class="eyebrow">${escapeHtml(lang().detail)} / ${escapeHtml(labelGame(item.game))}</p><h2>${escapeHtml(item.name)}</h2><p>${escapeHtml(item.description || "")}</p><div class="livery-detail-meta"><div><span>${escapeHtml(lang().aircraft)}</span><strong>${escapeHtml(item.aircraft || "—")}</strong></div><div><span>${escapeHtml(lang().game)}</span><strong>${escapeHtml(labelGame(item.game))}</strong></div><div><span>${escapeHtml(lang().version)}</span><strong>${escapeHtml(item.version || "—")}</strong></div><div><span>ID</span><strong>${escapeHtml(item.id)}</strong></div></div><p>${escapeHtml(lang().download)}</p><div class="livery-downloads">${links || `<span class="livery-card-version">${escapeHtml(lang().noDownload)}</span>`}</div></div>`;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeDetail = (): void => {
    if (modal.getAttribute("aria-hidden") === "true") {
      return;
    }
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lastTrigger?.focus();
    lastTrigger = null;
  };

  const renderPagination = (): void => {
    pagination.innerHTML = "";
    const totalPages = Number(data.total_pages || 1);
    if (totalPages <= 1) {
      return;
    }
    for (let i = 1; i <= totalPages; i += 1) {
      const button = document.createElement("button");
      button.className = `livery-page-button${i === page ? " is-active" : ""}`;
      button.textContent = String(i).padStart(2, "0");
      button.type = "button";
      button.addEventListener("click", () => {
        page = i;
        void load();
        document.getElementById("livery-list")?.scrollIntoView({ behavior: "smooth" });
      });
      pagination.appendChild(button);
    }
  };

  const render = (): void => {
    syncPageMeta();
    const items = Array.isArray(data.items) ? data.items : [];
    result.textContent = apiRateLimited
      ? lang().rateLimit
      : apiUnavailable
        ? lang().error
        : lang().count.replace("{n}", String(data.total ?? items.length));
    reset.hidden = !game && !keyword;

    const countsByGame = new Map<string, number>();
    for (const item of items) {
      if (item.game) {
        countsByGame.set(item.game, (countsByGame.get(item.game) ?? 0) + 1);
      }
    }

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
      const countKey = node.dataset.count;
      node.textContent =
        countKey === "all"
          ? String(data.total ?? items.length)
          : String((countKey ? countsByGame.get(countKey) : 0) || "—");
    });

    if (apiRateLimited) {
      grid.innerHTML = `<p class="livery-empty">${escapeHtml(lang().rateLimit)}</p>`;
    } else if (apiUnavailable) {
      grid.innerHTML = `<p class="livery-empty">${escapeHtml(lang().error)}</p>`;
    } else if (!items.length) {
      grid.innerHTML = `<p class="livery-empty">${escapeHtml(lang().empty)}</p>`;
    } else {
      grid.innerHTML = items.map(card).join("");
    }

    renderPagination();
  };

  const load = async (): Promise<void> => {
    activeRequest?.abort();
    const controller = new AbortController();
    activeRequest = controller;

    grid.innerHTML = `<p class="livery-loading">${escapeHtml(lang().loading)}</p>`;
    try {
      const response = await fetch(queryUrl(), { cache: "no-store", signal: controller.signal });
      if (response.status === 429) {
        apiRateLimited = true;
        throw new Error("rate-limit");
      }
      if (!response.ok) {
        throw new Error(String(response.status));
      }
      data = (await response.json()) as LiveryApiResponse;
      apiUnavailable = false;
      apiRateLimited = false;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return;
      }
      data = { items: [], total: 0, total_pages: 0 };
      if (!(error instanceof Error) || error.message !== "rate-limit") {
        apiUnavailable = true;
      }
    }
    if (activeRequest === controller) {
      render();
    }
  };

  grid.addEventListener("click", (event) => {
    const trigger = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-livery-id]");
    if (!trigger) {
      return;
    }
    const items = Array.isArray(data.items) ? data.items : [];
    const match = items.find((item) => String(item.id) === trigger.dataset.liveryId);
    openDetail(match, trigger);
  });

  // Error events do not bubble, so capture lets one listener handle broken card previews.
  grid.addEventListener(
    "error",
    (event) => {
      if (event.target instanceof HTMLImageElement) {
        event.target.classList.add("is-broken");
      }
    },
    true,
  );

  const chips = Array.from(document.querySelectorAll<HTMLButtonElement>(".livery-chip"));
  chips.forEach((button) => {
    button.addEventListener("click", () => {
      const nextGame = button.dataset.game;
      if (!isLiveryGameFilter(nextGame)) {
        return;
      }
      game = nextGame;
      page = 1;
      chips.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      void load();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    keyword = search.value.trim();
    page = 1;
    void load();
  });

  reset.addEventListener("click", () => {
    game = "";
    keyword = "";
    search.value = "";
    page = 1;
    document.querySelector<HTMLButtonElement>('.livery-chip[data-game=""]')?.click();
  });

  document.querySelectorAll<HTMLElement>("[data-close-livery]").forEach((node) => {
    node.addEventListener("click", closeDetail);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDetail();
    }
  });

  onLanguageChange(render);
  syncPageMeta();
  void load();
}

initializeLiveryPage();
