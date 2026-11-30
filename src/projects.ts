import "./styles/base.css";
import "./styles/projects.css";
import { PROJECTS } from "./data/projects";
import {
  escapeHtml,
  getCurrentLanguage,
  initializeScrollAnimations,
  initializeSite,
  onLanguageChange,
} from "./site";
import type { ProjectFilter } from "./types/projects";
import type { Language } from "./types/site";

type ProjectsPageTextKey =
  | "documentTitle"
  | "description"
  | "projectsSkip"
  | "projectsHome"
  | "projectsPageLink"
  | "animePageLink"
  | "liveryPageLink"
  | "projectsListTitle"
  | "projectsListIntro"
  | "projectsFilterAll"
  | "projectsCatTaxi"
  | "projectsCatAtc"
  | "projectsResultCount"
  | "projectsReset"
  | "projectsFooter"
  | "openLive"
  | "openRepo"
  | "specScope"
  | "specData"
  | "specStack";

const PAGE_TEXT: Record<Language, Record<ProjectsPageTextKey, string>> = {
  zh: {
    documentTitle: "我的项目 | xiaotian7196",
    description:
      "Xiaotian 的开源项目与模拟飞行 Web 工具：Narita Taxi Guide、Haneda Taxi Guide 与 Modern Strips",
    projectsSkip: "跳到项目列表",
    projectsHome: "主页",
    projectsPageLink: "我的项目",
    animePageLink: "看番记录",
    liveryPageLink: "涂装站",
    projectsListTitle: "我的项目",
    projectsListIntro: "围绕模拟飞行、机场滑行引导与 VATSIM 实时管制做的一些 Web 工具与开源项目。",
    projectsFilterAll: "全部",
    projectsCatTaxi: "滑行指南",
    projectsCatAtc: "管制工具",
    projectsResultCount: "共 {n} 个项目",
    projectsReset: "清除筛选",
    projectsFooter: "所有项目源码均托管在 GitHub，页面会随着新项目持续更新。",
    openLive: "在线访问",
    openRepo: "GitHub 仓库",
    specScope: "功能范围",
    specData: "数据来源",
    specStack: "技术栈",
  },
  en: {
    documentTitle: "Projects | xiaotian7196",
    description:
      "Xiaotian's open-source projects and flight simulation web tools: Narita Taxi Guide, Haneda Taxi Guide, and Modern Strips",
    projectsSkip: "Skip to projects",
    projectsHome: "Home",
    projectsPageLink: "Projects",
    animePageLink: "Watchlist",
    liveryPageLink: "Liveries",
    projectsListTitle: "My Projects",
    projectsListIntro:
      "Flight simulation web tools and open-source projects for airport taxi guidance and live VATSIM ground strips.",
    projectsFilterAll: "All",
    projectsCatTaxi: "Taxi Guides",
    projectsCatAtc: "ATC Tools",
    projectsResultCount: "{n} projects",
    projectsReset: "Clear filters",
    projectsFooter: "All source code is hosted on GitHub and this page updates as new projects ship.",
    openLive: "Open Live App",
    openRepo: "GitHub Repo",
    specScope: "Scope",
    specData: "Data Sources",
    specStack: "Tech Stack",
  },
  ja: {
    documentTitle: "プロジェクト | xiaotian7196",
    description:
      "Xiaotianのオープンソースプロジェクト：Narita Taxi Guide、Haneda Taxi Guide、Modern Strips",
    projectsSkip: "プロジェクト一覧へ移動",
    projectsHome: "ホーム",
    projectsPageLink: "プロジェクト",
    animePageLink: "視聴記録",
    liveryPageLink: "塗装ステーション",
    projectsListTitle: "プロジェクト",
    projectsListIntro:
      "フライトシミュレーション向けの空港タキシーガイドや、VATSIMリアルタイム運航票などのWebツールをまとめています。",
    projectsFilterAll: "すべて",
    projectsCatTaxi: "タキシーガイド",
    projectsCatAtc: "管制ツール",
    projectsResultCount: "全 {n} 件",
    projectsReset: "絞り込みを解除",
    projectsFooter: "各プロジェクトのソースコードは GitHub で公開しており、随時更新しています。",
    openLive: "オンライン版を開く",
    openRepo: "GitHub リポジトリ",
    specScope: "対応範囲",
    specData: "データソース",
    specStack: "技術スタック",
  },
};

function isProjectFilter(value: string | undefined): value is ProjectFilter {
  return value === "all" || value === "taxi" || value === "atc";
}

function initializeProjectsPage(): void {
  initializeSite({ skipDocumentMeta: true });

  const cardsContainer = document.getElementById("projects-cards");
  if (!cardsContainer) {
    return;
  }

  const resultCount = document.getElementById("projects-result-count");
  const resetButton = document.getElementById("projects-reset");
  const filterButtons = Array.from(document.querySelectorAll<HTMLButtonElement>(".projects-chip"));

  let activeFilter: ProjectFilter = "all";

  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) {
                return;
              }
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            });
          },
          { rootMargin: "0px 0px -6%", threshold: 0.06 },
        )
      : null;

  const t = (key: ProjectsPageTextKey): string => PAGE_TEXT[getCurrentLanguage()][key];

  const updateCounts = (): void => {
    const counts: Record<ProjectFilter, number> = {
      all: PROJECTS.length,
      taxi: PROJECTS.filter((item) => item.category === "taxi").length,
      atc: PROJECTS.filter((item) => item.category === "atc").length,
    };

    document.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
      const key = node.dataset.count;
      if (isProjectFilter(key)) {
        node.textContent = String(counts[key]);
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

  const renderCards = (): void => {
    const language = getCurrentLanguage();
    const visible =
      activeFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((item) => item.category === activeFilter);

    if (resultCount) {
      resultCount.textContent = t("projectsResultCount").replace("{n}", String(visible.length));
    }

    cardsContainer.innerHTML = visible
      .map((project, idx) => {
        const copy = project.i18n[language];
        const tagsHtml = project.tags
          .map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`)
          .join("");

        return `<article class="project-card" data-accent="${escapeHtml(project.accent)}" style="--reveal-delay:${idx * 90}ms">
          <div class="project-plate">
            <div class="project-plate-top">
              <span>${escapeHtml(project.index)}</span>
              <span>${escapeHtml(project.badge)}</span>
            </div>
            <div class="project-plate-code" aria-hidden="true">${escapeHtml(project.code)}</div>
            <div class="project-plate-bottom">
              <span class="project-plate-domain">${escapeHtml(project.liveDisplay)}</span>
              <span class="project-plate-sub">${escapeHtml(copy.sub)}</span>
            </div>
          </div>
          <div class="project-body">
            <div class="project-head">
              <h2 class="project-title">${escapeHtml(copy.title)}</h2>
              <span class="project-repo-slug">${escapeHtml(project.repoSlug)}</span>
            </div>
            <p class="project-desc">${escapeHtml(copy.description)}</p>
            <div class="project-specs">
              <div class="project-spec-row">
                <span>${escapeHtml(t("specScope"))}</span>
                <strong>${escapeHtml(copy.scope)}</strong>
              </div>
              <div class="project-spec-row">
                <span>${escapeHtml(t("specData"))}</span>
                <strong>${escapeHtml(copy.data)}</strong>
              </div>
              <div class="project-spec-row">
                <span>${escapeHtml(t("specStack"))}</span>
                <strong>${escapeHtml(copy.stack)}</strong>
              </div>
            </div>
            <div class="project-tags">${tagsHtml}</div>
            <div class="project-actions">
              <a class="button button-primary" href="${escapeHtml(project.liveUrl)}" rel="noopener noreferrer" target="_blank">
                <span>${escapeHtml(t("openLive"))}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a class="button button-secondary" href="${escapeHtml(project.repoUrl)}" rel="noopener noreferrer" target="_blank">
                <span>${escapeHtml(t("openRepo"))}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </article>`;
      })
      .join("");

    cardsContainer.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
      if (!revealObserver) {
        card.classList.add("is-visible");
        return;
      }
      revealObserver.observe(card);
    });
  };

  const applyProjectsLanguage = (): void => {
    const dict = PAGE_TEXT[getCurrentLanguage()];
    document.title = dict.documentTitle;
    const descriptionMeta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    descriptionMeta?.setAttribute("content", dict.description);

    document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n as ProjectsPageTextKey | undefined;
      if (key && key in dict) {
        element.textContent = dict[key];
      }
    });

    renderCards();
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      if (!isProjectFilter(filter)) {
        return;
      }
      activeFilter = filter;
      updateFilterButtons();
      renderCards();
    });
  });

  resetButton?.addEventListener("click", () => {
    activeFilter = "all";
    updateFilterButtons();
    renderCards();
  });

  onLanguageChange(applyProjectsLanguage);

  updateCounts();
  updateFilterButtons();
  applyProjectsLanguage();
  initializeScrollAnimations();
}

initializeProjectsPage();
