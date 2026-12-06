import type { ProjectItem } from "../types/projects";

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "jpn-airport-taxi-guide",
    index: "01",
    accent: "jpntaxi",
    category: "taxi",
    code: "JPN",
    badge: "AIRPORT TAXI GUIDES",
    repoSlug: "Cosmic-FS-Princess/JPN_airport_taxi_guide",
    repoUrl: "https://github.com/Cosmic-FS-Princess/JPN_airport_taxi_guide",
    liveUrl: "https://jpntaxi.xn--3ckue.jp/",
    liveDisplay: "jpntaxi.ソラ.jp",
    tags: ["TypeScript", "Vite", "SVG", "6 Airports", "GSI Tiles", "EN / JA"],
    i18n: {
      zh: {
        title: "JPN Airport Taxi Guides",
        sub: "日本六大主要机场 · 模拟飞行滑行指南",
        description:
          "由原成田与羽田滑行指南合并扩展而成的日本机场全屏滑行路线指南，覆盖羽田（RJTT）、成田（RJAA）、大阪伊丹（RJOO）、关西（RJBB）、那霸（ROAH）与新千岁（RJCC）六座机场。提供统一机场选择页与共享路由/地图引擎，在 500m 图幅网格上绘制各机场公布标准滑行路线与逐步指令，支持 LVP（CAT II/III）、GWY 机坪入口、跑道穿越提醒与日本国土地理院底图切换。",
        scope: "RJTT 羽田 · RJAA 成田 · RJOO 伊丹 · RJBB 关西 · ROAH 那霸 · RJCC 新千岁",
        data: "AIP Japan · X-Plane 12 Navigraph AIRAC · OpenStreetMap · GSI Tiles",
        stack: "TypeScript · Vite MPA · SVG 矢量地图 · 英语 / 日语双语 · 深浅主题",
      },
      en: {
        title: "JPN Airport Taxi Guides",
        sub: "Six Major Japanese Airports · Flight Sim Taxi Guides",
        description:
          "Unified full-screen taxi route guides for six major Japanese airports — Haneda (RJTT), Narita (RJAA), Osaka Itami (RJOO), Kansai (RJBB), Naha (ROAH), and New Chitose (RJCC) — built for flight simulation. Combines an airport chooser with a shared routing, map, and UI engine while preserving each airport's runway flows, stands, and AIP Japan taxi logic on a 500 m gridded map with GSI tiles.",
        scope: "RJTT Haneda · RJAA Narita · RJOO Itami · RJBB Kansai · ROAH Naha · RJCC New Chitose",
        data: "AIP Japan · X-Plane 12 Navigraph AIRAC · OpenStreetMap · GSI Tiles",
        stack: "TypeScript · Vite MPA · SVG Airport Maps · English / Japanese UI · Light & Dark",
      },
      ja: {
        title: "JPN Airport Taxi Guides",
        sub: "日本主要6空港 · フライトシム向けタキシーガイド",
        description:
          "旧羽田・成田ガイドを統合し、羽田（RJTT）・成田（RJAA）・大阪伊丹（RJOO）・関西（RJBB）・那覇（ROAH）・新千歳（RJCC）の主要6空港に対応したフルスクリーン・タキシールートガイド。共通のルート計算・マップ・UIエンジンと各空港固有のAIP標準ルールを組み合わせ、500mグリッド付きマップ上で滑走路運用・スポット別の標準ルートや国土地理院タイルを表示します。",
        scope: "RJTT 羽田 · RJAA 成田 · RJOO 伊丹 · RJBB 関西 · ROAH 那覇 · RJCC 新千歳",
        data: "AIP Japan · X-Plane 12 Navigraph AIRAC · OpenStreetMap · 国土地理院タイル",
        stack: "TypeScript · Vite MPA · SVG マップ · 英語 / 日本語 UI · ライト / ダーク対応",
      },
    },
  },
  {
    id: "modern-strips",
    index: "02",
    accent: "strips",
    category: "atc",
    code: "STRIP",
    badge: "VATSIM GROUND STRIPS",
    repoSlug: "xiaotian7196/ModernStyle_Strips",
    repoUrl: "https://github.com/xiaotian7196/ModernStyle_Strips",
    liveUrl: "https://mdstrip.xn--3ckue.jp/",
    liveDisplay: "mdstrip.ソラ.jp",
    tags: ["TypeScript", "React", "Vite", "VATSIM API v3", "VATSpy", "vNAS"],
    i18n: {
      zh: {
        title: "Modern Strips",
        sub: "VATSIM 实时机场地面飞行进程单",
        description:
          "参考 vStrips 交互与视觉打造的 VATSIM 实时机场地面飞行进程单 Web 应用。直接对接 VATSIM Data API v3、VATSpy 与 AIP 接口，每 15 秒同步美国管制席位机场的真实地面飞机；支持多机架拖拽排序、11 个标注格行内编辑、进程单打印机重打以及只读原始飞行计划面板。",
        scope: "美国管制席位机场实时 GROUND 机架 · 15 秒轮询 · 拖拽排序 · 标注编辑 · 快捷键",
        data: "VATSIM Data API v3 · VATSpy · vNAS ARTCC 目录 · VATSIM AIP API",
        stack: "TypeScript · React · Vite · localStorage 持久化 · 深浅主题与音效",
      },
      en: {
        title: "Modern Strips",
        sub: "Live VATSIM Airport Ground Flight Progress Strips",
        description:
          "A live VATSIM ground flight progress strip board inspired by vStrips and built with TypeScript, React, and Vite. Polls official VATSIM Data API v3, VATSpy, and AIP endpoints every 15 seconds for real ground aircraft at US ATC-staffed airports, with drag-and-drop bays, inline strip annotations, printer reprinting, and a read-only raw VATSIM data inspector.",
        scope: "US ATC-staffed Airports · 15 s Live Sync · Drag & Drop Bays · Inline Annotations",
        data: "VATSIM Data API v3 · VATSpy · vNAS ARTCC Directory · VATSIM AIP API",
        stack: "TypeScript · React · Vite · localStorage Persistence · Dark / Light & Audio",
      },
      ja: {
        title: "Modern Strips",
        sub: "VATSIM リアルタイム空港地上フライトストリップ",
        description:
          "vStrips の操作感とデザインを参考に構築した VATSIM リアルタイム地上運航票（フライトストリップ）アプリ。VATSIM Data API v3・VATSpy・AIP から15秒ごとに米国管制席空港の地上機データを取得し、ベイ間のドラッグ並び替え、注釈欄の直接編集、プリンタ再印刷、生フライトプラン確認に対応します。",
        scope: "米国管制席空港の地上ベイ · 15秒同期 · ドラッグ並び替え · 注釈編集 · ショートカット",
        data: "VATSIM Data API v3 · VATSpy · vNAS ARTCC · VATSIM AIP API",
        stack: "TypeScript · React · Vite · localStorage 保存 · ダーク / ライト・効果音",
      },
    },
  },
];
