import type { ProjectItem } from "../types/projects";

export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "narita-taxi-guide",
    index: "01",
    accent: "narita",
    category: "taxi",
    code: "RJAA",
    badge: "AIRPORT TAXI GUIDE",
    repoSlug: "xiaotian7196/Narita_Taxi_Guide",
    repoUrl: "https://github.com/xiaotian7196/Narita_Taxi_Guide",
    liveUrl: "https://nrtrte.xn--3ckue.jp/",
    liveDisplay: "nrtrte.ソラ.jp",
    tags: ["TypeScript", "Vite", "RJAA / NRT", "LVP CAT II/III", "GSI Tiles", "EN / JA"],
    i18n: {
      zh: {
        title: "Narita Taxi Guide (RJAA)",
        sub: "东京成田国际机场 · 模拟飞行滑行指南",
        description:
          "面向模拟飞行的东京成田机场（RJAA）全屏滑行路线指南。选择跑道运行方向、跑道、停机位及脱离/进入口后，自动在网格化机场图上绘制 AIP Japan 标准滑行路线与逐步指令；支持 CAT II/III 低能见度（LVP）模式、GWY 机坪入口引导、跑道穿越提醒与日本国土地理院底图切换。",
        scope: "进离场模式 · 南风 (16R/16L) / 北风 (34L/34R) · LVP 低能见度 · GWY 机坪入口",
        data: "AIP Japan (ROUTE 7–10) · OpenStreetMap · GSI Tiles · 500m 网格",
        stack: "TypeScript · Vite · 英语 / 日语双语界面 · 深浅主题",
      },
      en: {
        title: "Narita Taxi Guide (RJAA)",
        sub: "Tokyo Narita · Flight Sim Taxi Route Guide",
        description:
          "An Apple-style, full-screen taxi route guide for Tokyo Narita (RJAA) built for flight simulation. Pick a runway configuration, runway, stand, and exit/entry point to plot AIP Japan standard routes with turn-by-turn steps, including LVP (CAT II/III) mode, GWY apron gateway routing, runway crossing callouts, a 500 m chart grid, and GSI map layers.",
        scope: "Arrival & Departure · South (16R/16L) & North (34L/34R) · LVP CAT II/III · GWY Gateways",
        data: "AIP Japan (ROUTE 7–10) · OpenStreetMap · GSI Tiles · 500 m Chart Grid",
        stack: "TypeScript · Vite · English / Japanese UI · Light & Dark Mode",
      },
      ja: {
        title: "Narita Taxi Guide (RJAA)",
        sub: "東京成田国際空港 · タキシールートガイド",
        description:
          "フライトシミュレーション向けの東京成田空港（RJAA）フルスクリーン・タキシールートガイド。滑走路運用、滑走路、スポット、離脱／進入ポイントを選ぶと、AIP Japan 標準ルートと手順をグリッド付きマップに描画。CAT II/III（LVP）、GWY エプロンゲートウェイ誘導、滑走路横断警告、国土地理院タイルに対応します。",
        scope: "到着・出発モード · 南風 (16R/16L) / 北風 (34L/34R) · LVP · GWY ゲートウェイ",
        data: "AIP Japan (ROUTE 7–10) · OpenStreetMap · 国土地理院タイル · 500mグリッド",
        stack: "TypeScript · Vite · 英語 / 日本語 UI · ライト / ダーク対応",
      },
    },
  },
  {
    id: "haneda-taxi-guide",
    index: "02",
    accent: "haneda",
    category: "taxi",
    code: "RJTT",
    badge: "AIRPORT TAXI GUIDE",
    repoSlug: "xiaotian7196/Haneda_taxi_route_manual",
    repoUrl: "https://github.com/xiaotian7196/Haneda_taxi_route_manual",
    liveUrl: "https://hndrte.xn--3ckue.jp/",
    liveDisplay: "hndrte.ソラ.jp",
    tags: ["TypeScript", "SVG", "RJTT / HND", "Navigraph AIRAC", "GSI Tiles", "EN / JA"],
    i18n: {
      zh: {
        title: "Haneda Taxi Guide (RJTT)",
        sub: "东京羽田国际机场 · 模拟飞行滑行指南",
        description:
          "面向模拟飞行的东京羽田机场（RJTT）全屏滑行路线指南。覆盖北风运行、南风海湾运行与南风市区运行三套常用流向，展示各跑道与航站楼组合的公布标准滑行路线及备选方案对比，并标注最短路径、跑道穿越点、500m 图幅网格与日本国土地理院（GSI）航空影像底图。",
        scope: "北风 (34L/34R/05) · 南风海湾 (22/23/16L/16R) · 南风市区 (16L/16R/22) · 多方案对比",
        data: "X-Plane 12 Navigraph AIRAC · OpenStreetMap · GSI Tiles · 500m 网格",
        stack: "TypeScript · SVG 矢量图表 · 英语 / 日语双语界面 · 移动端底部抽屉",
      },
      en: {
        title: "Haneda Taxi Guide (RJTT)",
        sub: "Tokyo Haneda · Flight Sim Taxi Route Guide",
        description:
          "An Apple-style, full-screen taxi route guide for Tokyo Haneda (RJTT) built for flight simulation. Supports North flow, South flow (Bay), and South flow (City) configurations, displaying published standard routes alongside tappable alternatives with shortest-route tags, runway crossing flags, a 500 m chart grid, and GSI background tiles.",
        scope: "North Flow (34L/34R/05) · South Bay (22/23/16L/16R) · South City (16L/16R/22)",
        data: "X-Plane 12 Navigraph AIRAC · OpenStreetMap · GSI Tiles · 500 m Chart Grid",
        stack: "TypeScript · SVG Airport Charts · English / Japanese UI · Responsive Sheet",
      },
      ja: {
        title: "Haneda Taxi Guide (RJTT)",
        sub: "東京羽田国際空港 · タキシールートガイド",
        description:
          "フライトシミュレーション向けの東京羽田空港（RJTT）フルスクリーン・タキシールートガイド。北風運用、南風（海側）、南風（都心）の3パターンに対応し、各滑走路とターミナルの標準ルートおよび代替ルートを比較表示。最短ルート表示、滑走路横断マーク、500mグリッド、国土地理院タイルを備えます。",
        scope: "北風 (34L/34R/05) · 南風・海側 (22/23/16L/16R) · 南風・都心 (16L/16R/22)",
        data: "X-Plane 12 Navigraph AIRAC · OpenStreetMap · 国土地理院タイル · 500mグリッド",
        stack: "TypeScript · SVG チャート · 英語 / 日本語 UI · モバイル対応",
      },
    },
  },
  {
    id: "modern-strips",
    index: "03",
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
