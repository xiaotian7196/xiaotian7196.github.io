export type Language = "zh" | "en" | "ja";

export type Theme = "dark" | "light";

export interface LanguageChangeDetail {
  language: Language;
}

export interface SakanaReDockLabels {
  move: string;
  minimize: string;
  restore: string;
  switch: string;
}

export interface SakanaReDockOptions {
  character?: string;
  size?: number;
  mobileSize?: number;
  position?: {
    left?: number;
    bottom?: number;
  };
  storageKey?: string;
  labels?: Partial<SakanaReDockLabels>;
  sakana?: Record<string, unknown>;
}

export interface SakanaReDockInstance {
  mount(el?: HTMLElement | string): this;
  unmount(): void;
  minimize(): void;
  restore(): void;
  readonly minimized: boolean;
  readonly character: string;
}

export interface SakanaReDockConstructor {
  new (options?: SakanaReDockOptions): SakanaReDockInstance;
  mount(options?: SakanaReDockOptions, el?: HTMLElement | string): SakanaReDockInstance;
}

declare global {
  interface Window {
    SakanaReDock?: SakanaReDockConstructor;
    __revealObserver?: IntersectionObserver;
  }

  interface WindowEventMap {
    "site-language-changed": CustomEvent<LanguageChangeDetail>;
  }
}
