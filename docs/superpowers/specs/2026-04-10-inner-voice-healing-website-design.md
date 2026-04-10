# 嚮語療癒 Inner Voice Healing — 網站設計規格

## 概述

為「嚮語療癒 Inner Voice Healing」品牌建立一個單頁式 + 部落格的品牌網站。核心概念是「空白時間」——在忙碌世界裡替自己保留一段安靜。網站的設計語言要反映這個理念：大量留白、慢節奏、文字主導、不催促。

## 決策紀錄

| 項目 | 決定 | 理由 |
|------|------|------|
| 範圍 | 單頁首頁 + 部落格 | 首頁承載品牌故事與服務資訊，部落格未來累積內容做 SEO |
| 預約機制 | 純 LINE 連結（placeholder） | 零後端、符合品牌「不催促」調性、台灣用戶最自然的聯繫方式 |
| 技術棧 | Next.js 16 + Tailwind 4 + Framer Motion + TypeScript | 直接參考 bonnie-website 架構，可借用元件結構與動畫模式 |
| 部署 | Vercel（預設域名，之後再綁自訂域名） | 零維運成本，git push 即部署 |
| 視覺方向 | 微光淡綠 Soft Sage | Spa 自然療癒感，暖灰白 + 淡草綠 + 深苔色 |
| 設計方法 | 呼吸節奏 Breathing Rhythm | 感性段落沉浸長卷，資訊段落結構化卡片，節奏有呼吸感 |
| 品牌素材 | 從零開始 | 文字主導設計，文字型 logo，留白就是設計 |
| 部落格 | 架構先做，文章後補 | 上線時可為空或放 1-2 篇示範 |

## 技術架構

### 專案結構

```
inner-voice-healing/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 首頁（組合所有區塊）
│   │   ├── layout.tsx            # Root layout（字體、metadata、SEO）
│   │   ├── globals.css           # CSS 變數 + Tailwind
│   │   ├── blog/
│   │   │   ├── page.tsx          # 部落格列表
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # 個別文章
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── navbar.tsx
│   │   ├── hero.tsx
│   │   ├── pain-points.tsx       # 痛點共鳴（沉浸段）
│   │   ├── what-is.tsx           # 空白時間是什麼
│   │   ├── programs.tsx          # 三種空白時間（卡片）
│   │   ├── crystal-journey.tsx   # 水晶夢境旅程
│   │   ├── brand-story.tsx       # 品牌故事（沉浸段）
│   │   ├── closing-cta.tsx       # 結尾 CTA
│   │   ├── footer.tsx
│   │   └── fade-in.tsx           # 共用 scroll-triggered fade-in wrapper
│   └── lib/
│       ├── animations.ts         # Framer Motion variants
│       └── blog.ts               # 部落格資料（靜態定義）
├── public/                       # 靜態資源
├── tailwind.config.ts
└── package.json
```

### 依賴套件

```json
{
  "dependencies": {
    "next": "^16",
    "react": "^19",
    "react-dom": "^19",
    "framer-motion": "^12",
    "lucide-react": "^1"
  },
  "devDependencies": {
    "tailwindcss": "^4",
    "@tailwindcss/postcss": "^4",
    "@tailwindcss/typography": "^0.5",
    "typescript": "^5",
    "@types/react": "^19",
    "@types/react-dom": "^19"
  }
}
```

## 設計系統

### 色彩 Token

```css
:root {
  --bg:           #F4F2EA;   /* 米灰白底 */
  --bg-alt:       #EBE8DE;   /* 區塊交替底色 */
  --fg:           #3A3D38;   /* 主文字（深苔色）*/
  --fg-muted:     #6B6E68;   /* 次要文字 */
  --accent:       #97A88B;   /* 淡草綠（CTA、邊框、高亮）*/
  --accent-hover: #7F9471;   /* 懸停加深 */
  --accent-soft:  rgba(151, 168, 139, 0.12); /* 淡底色 */
}
```

### 字體

| 用途 | 字體 | Weight | 備註 |
|------|------|--------|------|
| 英文標題 | Cormorant Garamond | 400, 500 | Google Fonts, display: swap |
| 中文標題 | Noto Serif TC | 400, 500 | Google Fonts, display: swap |
| 中文內文 | Noto Sans TC | 300, 400 | Google Fonts, display: swap |

- 基礎大小：16px
- 內文行高：1.8（配合「慢閱讀」節奏）
- 部落格文章行高：1.9

### 動畫策略

所有動畫使用 Framer Motion 的 `useInView` 或 `whileInView`。

**沉浸段（Hero、痛點共鳴、品牌故事）**：
- scroll-triggered fade-in
- opacity 0 → 1 + translateY 20px → 0
- duration 0.8s, ease-out
- stagger 0.15s（多行文字逐句出現）

**結構段（方案卡片、水晶夢境）**：
- fade-up
- duration 0.5s
- stagger 0.1s

**全域規則**：
- `prefers-reduced-motion: reduce` 時關閉所有動畫
- 無裝飾性動畫——每個動畫服務於「慢慢浮現」的概念
- 動畫只觸發一次（`once: true`）

## 首頁區塊設計

### 1. Navbar

- 固定置頂，`--bg` 半透明 + `backdrop-blur`
- 左側：文字型 logo「嚮語療癒」（Noto Serif TC 400）
- 右側：錨點連結「空白時間」「品牌故事」「預約」（Noto Sans TC 300）
- 手機：漢堡選單 → 全螢幕覆蓋，淡入展開
- 滾動超過 Hero 區後顯示底線分隔（1px `--accent-soft`）

### 2. Hero（沉浸段）

- 全螢幕 100vh，垂直水平置中
- 動畫序列：
  1. 「世界很吵」fade-in
  2. 「但你可以安靜」fade-in（stagger 0.3s）
  3. 「城市很快，讓我們慢一點」fade-in
  4. 底部小字：「不用說話 · 不用急著得到答案 · 只是先停下來」
- CTA：「了解空白時間」按鈕 → smooth scroll 到方案區
- 無背景圖，純色 `--bg` + 文字。留白就是設計。
- 底部細微向下 chevron 暗示可滾動

### 3. 痛點共鳴（沉浸段）

- 上下 padding 各 150px+
- 開頭：「你有過這種時候嗎？」（Cormorant Garamond，大字）
- 每句獨立一行，scroll-triggered 逐句淡入
- 句間間距 60-80px，閱讀節奏如詩
- 文字置中，max-width 600px
- 文案來源：品牌文案的「咖啡廳太吵 · 公園太遠 · 城市太快」段落

### 4. 空白時間是什麼（過渡段）

- 背景切換為 `--bg-alt`
- 標題 + 三行解釋 + 四句「不用」小字
- 過渡到結構化區域的節奏切換點

### 5. 三種空白時間（結構段）

- 三欄卡片，手機堆疊為單欄
- 卡片設計：
  - 頂部 `--accent` 色帶 3px
  - 標題：「一小時」/「半日」/「兩日」
  - 「適合：」短句列表
  - 「方式/內容：」描述段落
  - 一小時方案：加值選項用 tag pill 呈現（頌缽 / 芳療 / 靈氣 / 白噪音 / 完全安靜）
- 邊框 1px `--accent-soft`，hover 時輕微上浮 + box-shadow

### 6. 水晶夢境旅程（結構段）

- 背景 `--bg-alt`
- 引言：「在安靜裡，有些人會開始看見內在的畫面。」（沉浸式淡入）
- 桌面：左文字 + 右四步驟流程
- 手機：上下排列
- 視覺上用 `--accent` 邊框或底色與方案卡片區分

### 7. 品牌故事（沉浸段）

- 回到大留白模式，padding 150px+
- 逐句 fade-in，置中，max-width 600px
- 核心句「嚮語療癒，就是為了這樣的時刻而存在。」用稍大字體突顯
- 結尾句：「不是為了逃離生活，而是讓你回到生活之前，先回到自己。」

### 8. 結尾 CTA

- 背景 `--bg`
- 「在很吵的世界裡，保留一段空白。」（大字）
- 「準備好為自己保留一段空白嗎？」
- 兩個按鈕：
  - 「預約現在」— 主 CTA，`--accent` 填滿背景 + 白字
  - 「LINE 聯絡」— outline 風格，`--accent` 邊框
- 都連到 LINE placeholder（`#`）

### 9. Footer

- 簡潔：「© 2026 嚮語療癒 Inner Voice Healing」
- 小字連結：部落格 · LINE
- 背景 `--fg` 深色反轉 + 白字

## 部落格架構

### 路由

- `/blog` — 文章列表頁（分頁，每頁 9 篇）
- `/blog/[slug]` — 個別文章

### 列表頁

- 標題暫定「嚮語日誌」（可調整）
- 2 欄卡片網格（手機 1 欄）
- 無圖模式：卡片靠字體層次 + `--accent` tag 色帶撐起視覺
- 每張卡：標題 + 摘要 + 日期 + tags
- 分頁：頁碼或「載入更多」

### 文章頁

- max-width 680px，置中
- 標題（Cormorant Garamond / Noto Serif TC）+ 日期 + tags
- 內文 Noto Sans TC，行高 1.9，段落間距 1.5em
- h2 左側 3px `--accent` 邊框
- 底部：返回列表 + 相關文章推薦（依 tag 匹配）

### 內容格式

- TypeScript 靜態定義（仿 bonnie-website 的 `blog-batch-*.ts` 模式）
- 每篇文章物件：`{ slug, title, date, tags, excerpt, content }`
- content 用模板字面值寫 HTML
- 未來可遷移到 MDX 或 CMS

### SEO

- `sitemap.ts` — 自動產生所有頁面 + 文章
- `robots.ts` — 標準 robots.txt
- 每篇文章：JSON-LD Article schema + Open Graph + Twitter card
- `llms.txt` route — AI 搜尋引擎的純文字版網站介紹

## 參考來源

- **架構參考**：[bonniestudio2021/bonnie-website](https://github.com/bonniestudio2021/bonnie-website) — Next.js 16 + Tailwind 4 + Framer Motion，單頁式服務業網站 + 部落格
- **品牌文案**：Canva 原始頁面 + 品牌故事文件（2026-04-10 提供）
- **設計系統**：UI/UX Pro Max skill 原則指引

## 不在範圍內

- 線上預約/付款系統（目前純 LINE 連結）
- 多語言（僅繁體中文）
- 自訂域名設定（之後處理）
- 部落格初始文章內容（架構先做）
- Logo 設計（先用文字型）
- 照片/影片素材（文字主導）
