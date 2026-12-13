import type { Language, SakanaReDockInstance, SakanaReDockLabels, Theme } from "./types/site";

type SiteDictionary = Record<string, string>;

const SITE_TRANSLATIONS: Record<Language, SiteDictionary> = {
  zh: {
    documentTitle: "欢迎来到我的主页! | xiaotian7196",
    description: "Xiaotian 的个人主页",
    skip: "跳到主要内容",
    themeToLight: "切换到白天模式",
    themeToDark: "切换到黑夜模式",
    heroTitle: "欢迎！",
    herociallo: "Ciallo～(∠・ω< )⌒★",
    heroSummary: "我是 Xiaotian，没有什么项目所以只写了个个人主页，但是，非常感谢你的来访！",
    localTime: "现在你的时间",
    viewProfile: "往下滑",
    aboutTitle: "关于我",
    aboutLead: "目前在学习人工智能相关内容，也在长期关注数码硬件与音频设备",
    focusKey: "学习方向",
    focusValue: "人工智能",
    interestKey: "兴趣",
    interestValue: "动画、HIFI、数码硬件",
    gamesKey: "游戏",
    gamesValue: "MSFS2020、X-plane12、战争雷霆、WARNO",
    animeLink: "看过的动画列表",
    projectsLink: "我的项目",
    projectsSite: "我的项目",
    projectsPageLink: "我的项目",
    animePageLink: "看番记录",
    recentTitle: "近期",
    recentIntro: "一些没有特别整理过的画面",
    BigPhoto: "日落",
    SmallPhoto1: "呼和浩特/大召",
    SmallPhoto2: "秋",
    musicTitle: "歌单",
    musicText: "我喜欢的歌单！，可以在右侧窗口内浏览曲目",
    openPlaylist: "在网易云音乐打开",
    contactTitle: "可以在这些地方找到我",
    liverySite: "我的模拟飞行涂装库",
    footerText: "无论如何，请不要后悔与我相遇",
    friends: "友情链接",
    moveWidget: "移动",
    sakanaNotice: "本站使用 ",
    sakanaBasedOn: "（基于 ",
    sakanaLicense: " 二次开发），以 ",
    sakanaArt: " 发布。角色图片 © 大伏アオ，请勿商用。",
    switchCharacter: "切换角色",
    restoreWidget: "恢复组件",
    minimizeWidget: "最小化组件",
    liverySkip: "跳到涂装列表",
    liveryHome: "主页",
    liveryPageLink: "涂装站",
    liveryRepo: "API 仓库 ↗",
    liveryListTitle: "涂装列表",
    liveryAll: "全部",
    liverySearchPlaceholder: "搜索涂装、机型…",
    liverySearchButton: "搜索",
    liveryLoading: "正在载入涂装…",
    liveryReset: "清除筛选",
    liveryFooter: "涂装资料由 LiveryAPI 提供，页面会随着仓库内容更新。",
    liverySource: "数据接口",
  },
  en: {
    documentTitle: "Welcome to my homepage! | xiaotian7196",
    description: "The personal site of Xiaotian",
    skip: "Skip to main content",
    themeToLight: "Switch to light mode",
    themeToDark: "Switch to dark mode",
    heroTitle: "Welcome!",
    herociallo: "Ciallo～(∠・ω< )⌒★",
    heroSummary:
      "I'm Xiaotian, and this site contains a few notes on my interests, recent photos, and useful links",
    localTime: "Your local time",
    viewProfile: "View profile",
    aboutTitle: "About me",
    aboutLead:
      "I am currently studying topics related to artificial intelligence, with a long-standing interest in digital hardware and audio equipment",
    focusKey: "Focus",
    focusValue: "Artificial intelligence",
    interestKey: "Interests",
    interestValue: "Anime, Hi-Fi, digital hardware",
    gamesKey: "Games",
    gamesValue: "MSFS2020、X-plane12, War Thunder, WARNO",
    animeLink: "Anime list",
    projectsLink: "My projects",
    projectsSite: "My projects",
    projectsPageLink: "Projects",
    animePageLink: "Watchlist",
    recentTitle: "Recent",
    recentIntro: "A few scenes, kept without much arrangement",
    BigPhoto: "Sunset",
    SmallPhoto1: "Hohhot / Daizhao",
    SmallPhoto2: "autumn",
    musicTitle: "Playlist",
    musicText:
      "A NetEase Cloud Music playlist I use regularly, with tracks available in the window",
    openPlaylist: "Open in NetEase Cloud Music",
    contactTitle: "You can find me here",
    liverySite: "My Flight simulator liveries",
    footerText: "どうか、私と出会ったことを後悔しないでください。",
    friends: "Links",
    moveWidget: "Move",
    sakanaNotice: "This site uses ",
    sakanaBasedOn: " (based on ",
    sakanaLicense: "), released under the ",
    sakanaArt: ". Character art © 大伏アオ, not for commercial use.",
    switchCharacter: "Switch character",
    restoreWidget: "Restore widget",
    minimizeWidget: "Minimize widget",
    liverySkip: "Skip to the livery list",
    liveryHome: "Home",
    liveryPageLink: "Liveries",
    liveryRepo: "API repository ↗",
    liveryListTitle: "Livery list",
    liveryAll: "All",
    liverySearchPlaceholder: "Search liveries, aircraft…",
    liverySearchButton: "Search",
    liveryLoading: "Loading liveries…",
    liveryReset: "Clear filters",
    liveryFooter: "Livery data is provided by LiveryAPI and updates with the repository.",
    liverySource: "Data API",
  },
  ja: {
    documentTitle: "私のホームページへようこそ! | xiaotian7196",
    description: "Xiaotianの個人サイト",
    skip: "メインコンテンツへ移動",
    themeToLight: "ライトモードに切り替える",
    themeToDark: "ダークモードに切り替える",
    heroTitle: "ようこそ!",
    herociallo: "Ciallo～(∠・ω< )⌒★",
    heroSummary:
      "Xiaotianの個人サイト、特にプロジェクトはないので、個人的なホームページを作成しただけですが、訪問してくださって本当にありがとうございます！",
    localTime: "現在のローカル時刻",
    viewProfile: "下にスクロールしてください",
    aboutTitle: "プロフィール",
    aboutLead:
      "現在は人工知能に関する内容を学んでおり、デジタル機器やオーディオにも以前から関心があります",
    focusKey: "分野",
    focusValue: "人工知能",
    interestKey: "趣味",
    interestValue: "アニメ、Hi-Fi、デジタル機器",
    gamesKey: "ゲーム",
    gamesValue: "MSFS2020、X-plane12、War Thunder、WARNO",
    animeLink: "見たアニメのリスト",
    projectsLink: "プロジェクト一覧",
    projectsSite: "プロジェクト一覧",
    projectsPageLink: "プロジェクト",
    animePageLink: "視聴記録",
    recentTitle: "最近",
    recentIntro: "特に整理せずに残している写真です",
    BigPhoto: "夕日",
    SmallPhoto1: "フフホト / 大召",
    SmallPhoto2: "秋",
    musicTitle: "プレイリスト",
    musicText: "私の好きなプレイリスト！右側のウィンドウ内で曲を閲覧できます。",
    openPlaylist: "NetEase Cloud Musicで開く",
    contactTitle: "こちらから見つけられます",
    liverySite: "私のフライトシミュレーター塗装ライブラリ",
    footerText: "どうか、私と出会ったことを後悔しないでください。",
    friends: "リンク",
    moveWidget: "移動",
    sakanaNotice: "このサイトでは ",
    sakanaBasedOn: "（",
    sakanaLicense: " をベースに改変）を使用しています。ライセンス：",
    sakanaArt: "。キャラクター画像 © 大伏アオ（商用利用不可）。",
    switchCharacter: "キャラクターを切り替え",
    restoreWidget: "ウィジェットを戻す",
    minimizeWidget: "ウィジェットを最小化",
    liverySkip: "塗装一覧へ移動",
    liveryHome: "ホーム",
    liveryPageLink: "塗装ステーション",
    liveryRepo: "APIリポジトリ ↗",
    liveryListTitle: "塗装一覧",
    liveryAll: "すべて",
    liverySearchPlaceholder: "塗装、機体を検索…",
    liverySearchButton: "検索",
    liveryLoading: "塗装を読み込み中…",
    liveryReset: "絞り込みを解除",
    liveryFooter: "塗装データはLiveryAPIから提供され、リポジトリの更新に合わせて変わります。",
    liverySource: "データAPI",
  },
};

export interface InitializeSiteOptions {
  skipDocumentMeta?: boolean;
}

const TIME_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
};
const CHINESE_ZONE_NUMBERS = [
  "零",
  "一",
  "二",
  "三",
  "四",
  "五",
  "六",
  "七",
  "八",
  "九",
  "十",
  "十一",
  "十二",
];
const localTimeFormatters: Partial<Record<Language, Intl.DateTimeFormat>> = {};
let utcTimeFormatter: Intl.DateTimeFormat | null = null;
let siteRevealObserver: IntersectionObserver | null = null;

let initialized = false;
let sakanaDock: SakanaReDockInstance | null = null;
let skipDocMeta = false;

export function isLanguage(value: string | null | undefined): value is Language {
  return value === "zh" || value === "en" || value === "ja";
}

export function getCurrentLanguage(): Language {
  const candidate = document.documentElement.dataset.language;
  return isLanguage(candidate) ? candidate : "zh";
}

export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}

export function isSafeHttpUrl(url: string | undefined): url is string {
  return Boolean(url && /^https?:\/\//i.test(url.trim()));
}

export function updateDocumentMeta(title: string, description: string): void {
  document.title = title;
  document
    .querySelector<HTMLMetaElement>('meta[name="description"]')
    ?.setAttribute("content", description);
}

export function applyTextTranslations(dictionary: Readonly<Record<string, string>>): void {
  document.querySelectorAll<HTMLElement>("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (key && key in dictionary) {
      element.textContent = dictionary[key];
    }
  });
}

export function createRevealObserver(
  rootMargin: string,
  threshold: number,
): IntersectionObserver | null {
  if (!("IntersectionObserver" in window)) {
    return null;
  }
  return new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin, threshold },
  );
}

export function observeRevealElements(
  elements: Iterable<HTMLElement>,
  observer: IntersectionObserver | null,
): void {
  for (const element of elements) {
    if (observer) {
      observer.observe(element);
    } else {
      element.classList.add("is-visible");
    }
  }
}

export function onLanguageChange(handler: (language: Language) => void): void {
  window.addEventListener("site-language-changed", (event) => {
    handler(event.detail.language);
  });
}

function getStoredValue(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeValue(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The page still works when storage is unavailable.
  }
}

function getCookie(name: string): string | null {
  const prefix = `${encodeURIComponent(name)}=`;
  const cookie = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));

  if (!cookie) {
    return null;
  }

  try {
    return decodeURIComponent(cookie.slice(prefix.length));
  } catch {
    return null;
  }
}

function storeCookie(name: string, value: string): void {
  try {
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Max-Age=31536000; Path=/; SameSite=Lax`;
  } catch {
    // The page still works when cookies are unavailable.
  }
}

function updateThemeLabel(): void {
  const themeToggle = document.querySelector<HTMLButtonElement>(".theme-toggle");
  if (!themeToggle) {
    return;
  }
  const language = getCurrentLanguage();
  const key = document.documentElement.dataset.theme === "dark" ? "themeToLight" : "themeToDark";
  themeToggle.setAttribute("aria-label", SITE_TRANSLATIONS[language][key]);
}

function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const safeTheme: Theme = theme === "light" ? "light" : "dark";
  root.dataset.theme = safeTheme;
  themeMeta?.setAttribute("content", safeTheme === "dark" ? "#232323" : "#F5F5F5");
  updateThemeLabel();
  storeValue("xiaotian-theme", safeTheme);
}

function getLocalTimeFormatter(language: Language): Intl.DateTimeFormat {
  let formatter = localTimeFormatters[language];
  if (!formatter) {
    const locale = language === "zh" ? "zh-CN" : language === "ja" ? "ja-JP" : "en-GB";
    formatter = new Intl.DateTimeFormat(locale, TIME_FORMAT_OPTIONS);
    localTimeFormatters[language] = formatter;
  }
  return formatter;
}

function updateClock(): void {
  const timeNode = document.getElementById("local-time");
  const utcTimeNode = document.getElementById("utc-time");
  const timezoneNode = document.getElementById("timezone");
  if (!timeNode || !utcTimeNode || !timezoneNode) {
    return;
  }

  const language = getCurrentLanguage();
  const now = new Date();
  const offset = -now.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  const absOffset = Math.abs(offset);
  const zoneHours = Math.floor(absOffset / 60);
  const zoneMinutes = absOffset % 60;
  const hours = String(zoneHours).padStart(2, "0");
  const minutes = String(zoneMinutes).padStart(2, "0");

  utcTimeFormatter ??= new Intl.DateTimeFormat("en-GB", {
    ...TIME_FORMAT_OPTIONS,
    timeZone: "UTC",
  });
  timeNode.textContent = getLocalTimeFormatter(language).format(now);
  utcTimeNode.textContent = utcTimeFormatter.format(now);

  if (language === "zh") {
    const direction = offset >= 0 ? "东" : "西";
    const zoneNumber = CHINESE_ZONE_NUMBERS[zoneHours] ?? String(zoneHours);
    timezoneNode.textContent = zoneMinutes
      ? `${direction}${zoneNumber}点${zoneMinutes}分区`
      : `${direction}${zoneNumber}区`;
  } else if (language === "ja") {
    const direction = offset >= 0 ? "東" : "西";
    timezoneNode.textContent = zoneMinutes
      ? `${direction}${zoneHours}時${minutes}分`
      : `${direction}${zoneHours}時`;
  } else {
    timezoneNode.textContent = `UTC${sign}${hours}:${minutes}`;
  }
}

function applyLanguage(language: string | undefined, persist = false): void {
  const safeLanguage: Language = isLanguage(language) ? language : "zh";
  const dictionary = SITE_TRANSLATIONS[safeLanguage];
  const root = document.documentElement;
  const languageButtons = document.querySelectorAll<HTMLButtonElement>("[data-lang]");

  root.dataset.language = safeLanguage;
  root.lang = safeLanguage === "zh" ? "zh-CN" : safeLanguage === "ja" ? "ja-JP" : "en";

  if (!skipDocMeta) {
    updateDocumentMeta(dictionary.documentTitle, dictionary.description);
  }

  applyTextTranslations(dictionary);

  document.querySelectorAll<HTMLElement>("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (key && dictionary[key]) {
      element.setAttribute("placeholder", dictionary[key]);
    }
  });

  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === safeLanguage));
  });

  updateThemeLabel();
  updateClock();
  window.dispatchEvent(
    new CustomEvent("site-language-changed", { detail: { language: safeLanguage } }),
  );
  if (persist) {
    storeCookie("xiaotian-language", safeLanguage);
  }
}

export function initializeScrollAnimations(): void {
  const revealGroups: ReadonlyArray<readonly [string, string]> = [
    [".section-index", "reveal-from-left"],
    [".section-heading", ""],
    [".about-image", "reveal-from-left"],
    [".about-copy", "reveal-from-right"],
    [".music-copy", "reveal-from-left"],
    [".player-window", "reveal-from-right"],
    [".contact-panel", ""],
    [".footer-main", ""],
  ];

  revealGroups.forEach(([selector, direction]) => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      if (element.classList.contains("scroll-reveal")) {
        return;
      }
      element.classList.add("scroll-reveal");
      if (direction) {
        element.classList.add(direction);
      }
    });
  });

  document.querySelectorAll<HTMLElement>(".photo-card").forEach((card, index) => {
    if (card.classList.contains("scroll-reveal")) {
      return;
    }
    card.classList.add("scroll-reveal");
    card.style.setProperty("--reveal-delay", `${index * 90}ms`);
  });

  document.querySelectorAll<HTMLElement>(".contact-links a").forEach((link, index) => {
    if (link.classList.contains("scroll-reveal")) {
      return;
    }
    link.classList.add("scroll-reveal", "reveal-from-right");
    link.style.setProperty("--reveal-delay", `${120 + index * 70}ms`);
  });

  const elements = document.querySelectorAll<HTMLElement>(".scroll-reveal");
  siteRevealObserver ??= createRevealObserver("0px 0px -10%", 0.08);
  observeRevealElements(elements, siteRevealObserver);
}

function getSakanaLabels(dictionary: SiteDictionary): SakanaReDockLabels {
  return {
    move: dictionary.moveWidget,
    minimize: dictionary.minimizeWidget,
    restore: dictionary.restoreWidget,
    switch: dictionary.switchCharacter,
  };
}

function updateSakanaLabels(dictionary: SiteDictionary): void {
  const labels = getSakanaLabels(dictionary);
  const buttons: Record<keyof SakanaReDockLabels, string> = {
    move: ".sakana-redock-move",
    minimize: ".sakana-redock-minimize",
    restore: ".sakana-redock-restore",
    switch: ".sakana-redock-switch",
  };

  (Object.entries(buttons) as Array<[keyof SakanaReDockLabels, string]>).forEach(
    ([key, selector]) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((button) => {
        button.setAttribute("aria-label", labels[key]);
        button.title = labels[key];
      });
    },
  );

  document.querySelectorAll<HTMLElement>(".sakana-redock-move-text").forEach((element) => {
    element.textContent = labels.move;
  });
}

function mountSakanaWidget(): void {
  if (!window.SakanaReDock || sakanaDock) {
    return;
  }

  const language = getCurrentLanguage();
  sakanaDock = new window.SakanaReDock({
    character: "takina",
    storageKey: "xiaotian-sakana-redock",
    labels: getSakanaLabels(SITE_TRANSLATIONS[language]),
  }).mount();

  const syncCharacter = (): void => {
    const dock = document.querySelector<HTMLElement>(".sakana-redock");
    if (dock && sakanaDock) {
      dock.dataset.character = sakanaDock.character;
    }
  };
  syncCharacter();
  document
    .querySelector<HTMLElement>(".sakana-redock-switch")
    ?.addEventListener("click", syncCharacter);
}

function initializeSakanaWidget(): void {
  onLanguageChange((language) => {
    updateSakanaLabels(SITE_TRANSLATIONS[language]);
  });

  if (window.SakanaReDock) {
    mountSakanaWidget();
  } else {
    window.addEventListener("load", mountSakanaWidget, { once: true });
  }
}

function initializeFloatingControlsContext(): void {
  const controls = document.querySelector<HTMLElement>(".floating-controls");
  const heroImage = document.querySelector<HTMLElement>(".hero-art");
  if (!controls || !heroImage) {
    return;
  }

  let rafId = 0;
  const updateControlsStyle = (): void => {
    rafId = 0;
    const controlsRect = controls.getBoundingClientRect();
    const imageRect = heroImage.getBoundingClientRect();
    const centerX = controlsRect.left + controlsRect.width / 2;
    const centerY = controlsRect.top + controlsRect.height / 2;
    const isOverImage =
      centerX >= imageRect.left &&
      centerX <= imageRect.right &&
      centerY >= imageRect.top &&
      centerY <= imageRect.bottom;

    controls.classList.toggle("is-over-image", isOverImage);
  };

  const scheduleUpdate = (): void => {
    if (!rafId) {
      rafId = window.requestAnimationFrame(updateControlsStyle);
    }
  };

  updateControlsStyle();
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
}

function resolvePreferredTheme(): Theme {
  const stored = getStoredValue("xiaotian-theme");
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function resolvePreferredLanguage(): Language {
  const storedCookie = getCookie("xiaotian-language");
  if (isLanguage(storedCookie)) {
    return storedCookie;
  }

  const browserLanguages =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
  const matched = browserLanguages.find((lang) => {
    const normalized = String(lang || "").toLowerCase();
    return normalized.startsWith("ja") || normalized.startsWith("zh") || normalized.startsWith("en");
  });

  const normalized = String(matched || "").toLowerCase();
  if (normalized.startsWith("ja")) {
    return "ja";
  }
  if (normalized.startsWith("zh")) {
    return "zh";
  }
  return "en";
}

export function initializeSite(options: InitializeSiteOptions = {}): void {
  if (initialized) {
    return;
  }
  initialized = true;
  skipDocMeta = Boolean(options.skipDocumentMeta);

  const root = document.documentElement;
  root.classList.add("js");

  document.querySelectorAll<HTMLButtonElement>("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang, true));
  });

  const themeToggle = document.querySelector<HTMLButtonElement>(".theme-toggle");
  themeToggle?.addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  applyTheme(resolvePreferredTheme());
  applyLanguage(resolvePreferredLanguage());
  initializeScrollAnimations();
  initializeSakanaWidget();
  initializeFloatingControlsContext();

  if (document.getElementById("local-time")) {
    window.setInterval(() => {
      if (!document.hidden) {
        updateClock();
      }
    }, 1000);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        updateClock();
      }
    });
  }

  const currentYearNode = document.getElementById("current-year");
  if (currentYearNode) {
    currentYearNode.textContent = String(new Date().getFullYear());
  }
}
