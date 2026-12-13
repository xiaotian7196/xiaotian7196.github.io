import "./styles/base.css";
import "./styles/anime.css";
import animeFallbackData from "./data/anime-data.json";
import {
  applyTextTranslations,
  createRevealObserver,
  escapeHtml,
  getCurrentLanguage,
  initializeScrollAnimations,
  initializeSite,
  observeRevealElements,
  onLanguageChange,
  updateDocumentMeta,
} from "./site";
import type { AnimeCategoryId, AnimeFilter, AnimeItem, AnimePayload } from "./types/anime";
import type { Language } from "./types/site";

type AnimePageTextKey =
  | "documentTitle"
  | "description"
  | "animeCatTv"
  | "animeCatMovie"
  | "animeCatCn"
  | "animeListTitle"
  | "animeFilterAll"
  | "animeReset"
  | "animeLoading"
  | "animeEmpty"
  | "animeLoadError"
  | "animeDataNote"
  | "animeUpdatedLabel"
  | "animeSkip"
  | "animeHome"
  | "animePageLink";

const PAGE_TEXT: Record<Language, Record<AnimePageTextKey, string>> = {
  zh: {
    documentTitle: "看番记录单 | xiaotian7196",
    description: "Xiaotian 的看番记录单：日漫、剧场版与国漫列表",
    animeCatTv: "日漫",
    animeCatMovie: "剧场版",
    animeCatCn: "国漫",
    animeListTitle: "我看过的番！",
    animeFilterAll: "全部",
    animeReset: "清除筛选",
    animeLoading: "正在载入清单…",
    animeEmpty: "没有匹配的作品，换个关键词试试",
    animeLoadError: "清单载入失败，请通过本地服务器打开此页面",
    animeDataNote: "中文名为 B 站常用译名，日文名为官方原名；英文界面下同样显示日文原名。",
    animeUpdatedLabel: "最后整理于",
    animeSkip: "跳到番剧列表",
    animeHome: "主页",
    animePageLink: "看番记录",
  },
  en: {
    documentTitle: "Watchlist | xiaotian7196",
    description: "Xiaotian's watchlist of Japanese anime, anime films and Chinese animation",
    animeCatTv: "Japanese TV anime",
    animeCatMovie: "Anime films",
    animeCatCn: "Chinese animation",
    animeListTitle: "All titles",
    animeFilterAll: "All",
    animeReset: "Clear filters",
    animeLoading: "Loading the list…",
    animeEmpty: "No titles matched — try another keyword",
    animeLoadError: "Could not load the list. Open this page through a local server.",
    animeDataNote:
      "Chinese titles are the common Chinese translations; Japanese titles are the official originals and are also shown in the English view.",
    animeUpdatedLabel: "Last updated",
    animeSkip: "Skip to the anime list",
    animeHome: "Home",
    animePageLink: "Watchlist",
  },
  ja: {
    documentTitle: "視聴記録 | xiaotian7196",
    description: "Xiaotianの視聴記録：日本のアニメ、劇場版、中国アニメのリスト",
    animeCatTv: "日本のアニメ",
    animeCatMovie: "劇場版",
    animeCatCn: "中国アニメ",
    animeListTitle: "私が見たアニメ！",
    animeFilterAll: "すべて",
    animeReset: "絞り込みを解除",
    animeLoading: "リストを読み込み中…",
    animeEmpty: "該当する作品がありません",
    animeLoadError: "リストを読み込めませんでした。ローカルサーバー経由で開いてください。",
    animeDataNote:
      "中国語タイトルは一般的な中国語訳、日本語タイトルは公式の原題です。英語表示でも日本語の原題を表示します。",
    animeUpdatedLabel: "最終更新",
    animeSkip: "作品一覧へ移動",
    animeHome: "ホーム",
    animePageLink: "視聴記録",
  },
};

function isAnimeFilter(value: string | undefined): value is AnimeFilter {
  return value === "all" || value === "tv" || value === "movie" || value === "cn";
}

function isValidPayload(candidate: unknown): candidate is AnimePayload {
  if (!candidate || typeof candidate !== "object") {
    return false;
  }
  const obj = candidate as Partial<AnimePayload>;
  return Array.isArray(obj.items) && obj.items.length > 0 && Array.isArray(obj.categories);
}

function initializeAnimePage(): void {
  initializeSite({ skipDocumentMeta: true });

  const groupsContainer = document.getElementById("anime-groups");
  if (!groupsContainer) {
    return;
  }

  const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".anime-chip"));
  const resetButton = document.querySelector<HTMLButtonElement>(".anime-reset");
  const updatedLabel = document.getElementById("anime-updated");

  const fallbackPayload = animeFallbackData as AnimePayload;
  let data: AnimePayload = { meta: {}, categories: [], items: [] };
  let activeFilter: AnimeFilter = "all";

  const revealObserver = createRevealObserver("0px 0px -8%", 0.06);
  const t = (key: AnimePageTextKey): string => PAGE_TEXT[getCurrentLanguage()][key];

  /* 英文界面按需求显示日文原名 */
  const displayTitle = (item: AnimeItem): string =>
    getCurrentLanguage() === "zh" ? item.zh : item.ja;

  const categoryLabel = (id: AnimeCategoryId): string => {
    const category = data.categories.find((entry) => entry.id === id);
    return category?.labels[getCurrentLanguage()] || category?.labels.zh || id;
  };

  const updateCounts = (): void => {
    const counts: Record<string, number> = { all: data.items.length };
    for (const item of data.items) {
      counts[item.category] = (counts[item.category] ?? 0) + 1;
    }

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
      const key = node.dataset.count;
      if (key) {
        node.textContent = String(counts[key] ?? 0);
      }
    });
  };

  const updateFilterButtons = (): void => {
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    if (resetButton) {
      resetButton.hidden = activeFilter === "all";
    }
  };

  const updateFilterLabels = (): void => {
    filterButtons.forEach((button) => {
      const labelNode = button.querySelector("span");
      const filter = button.dataset.filter;
      if (!labelNode || !isAnimeFilter(filter)) {
        return;
      }
      labelNode.textContent = filter === "all" ? t("animeFilterAll") : categoryLabel(filter);
    });
  };

  const renderGroups = (): void => {
    const grouped = new Map<AnimeCategoryId, AnimeItem[]>();
    for (const item of data.items) {
      if (activeFilter !== "all" && item.category !== activeFilter) {
        continue;
      }
      const list = grouped.get(item.category);
      if (list) {
        list.push(item);
      } else {
        grouped.set(item.category, [item]);
      }
    }

    if (!grouped.size) {
      groupsContainer.innerHTML = `<p class="anime-empty">${escapeHtml(t("animeEmpty"))}</p>`;
      return;
    }

    const language = getCurrentLanguage();
    const parts: string[] = [];

    for (const category of data.categories) {
      const items = grouped.get(category.id);
      if (!items?.length) {
        continue;
      }

      const cards = items
        .map((item, index) => {
          const zhClass = language === "zh" ? "" : " is-secondary";
          const jaClass = language === "zh" ? " is-secondary" : "";
          return `<article class="anime-card" style="--reveal-delay:${Math.min(index, 12) * 45}ms">
            <span class="anime-card-no" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
            <h4 class="anime-card-title" lang="${language === "zh" ? "zh-CN" : "ja"}">${escapeHtml(displayTitle(item))}</h4>
            <p class="anime-card-alt">
              <span class="anime-card-zh${zhClass}" lang="zh-CN">${escapeHtml(item.zh)}</span>
              <span class="anime-card-ja${jaClass}" lang="ja">${escapeHtml(item.ja)}</span>
            </p>
          </article>`;
        })
        .join("");

      parts.push(`<section class="anime-group">
        <div class="anime-group-head">
          <h3>${escapeHtml(categoryLabel(category.id))}</h3>
          <span class="anime-group-count">${items.length}</span>
        </div>
        <div class="anime-grid">${cards}</div>
      </section>`);
    }

    groupsContainer.innerHTML = parts.join("");
    observeRevealElements(groupsContainer.querySelectorAll<HTMLElement>(".anime-card"), revealObserver);
  };

  const renderUpdated = (): void => {
    if (updatedLabel) {
      updatedLabel.textContent = data.meta?.updated ?? "--";
    }
  };

  const applyAnimeLanguage = (): void => {
    const dict = PAGE_TEXT[getCurrentLanguage()];
    updateDocumentMeta(dict.documentTitle, dict.description);
    applyTextTranslations(dict);
    updateFilterLabels();
    updateCounts();
    renderGroups();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      if (!isAnimeFilter(filter)) {
        return;
      }
      activeFilter = filter;
      updateFilterButtons();
      renderGroups();
    });
  });

  resetButton?.addEventListener("click", () => {
    activeFilter = "all";
    updateFilterButtons();
    renderGroups();
  });

  onLanguageChange(applyAnimeLanguage);

  const loadData = async (): Promise<AnimePayload> => {
    try {
      const response = await fetch("/anime-data.json", { cache: "no-cache" });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const payload: unknown = await response.json();
      return isValidPayload(payload) ? payload : fallbackPayload;
    } catch {
      return fallbackPayload;
    }
  };

  renderUpdated();
  updateFilterButtons();

  void loadData().then((payload) => {
    if (!isValidPayload(payload)) {
      groupsContainer.innerHTML = `<p class="anime-empty">${escapeHtml(t("animeLoadError"))}</p>`;
      return;
    }
    data = payload;
    renderUpdated();
    applyAnimeLanguage();
    initializeScrollAnimations();
  });
}

initializeAnimePage();
