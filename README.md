# 全職設計視角｜24 套輕量化 AI 網站樣板

> 不是下載一個首頁，而是一整套可交付客戶的完整網站。

「全職設計視角」是一套 **作品級繁體中文網站樣板展示系統**：收錄 **24 套完整網站樣板**，每套固定 **12 頁**（共 288 個 HTML 頁面），深色底 12 套、淺色底 12 套，每套都有獨立版型、獨立中文選單、獨立 Diff Prompt 與圖片策略。設計師可直接用瀏覽器開啟修改，不需安裝任何開發環境。

## 線上預覽方式

1. 下載或 clone 本專案。
2. 直接用瀏覽器（建議 Microsoft Edge 或 Chrome）開啟根目錄的 `index.html`。
3. 左側依產業／背景／版型篩選，右側點「預覽網站」進入各套首頁，點「查看詳情」看 12 頁清單與 SEO 說明。

全站為純靜態檔案支援 `file://` 直接開啟不需架設伺服器。

## 開發方式：全程使用 Muse Spark 1.3

本專案 **從規劃、設計、施工到驗收，全程由 Muse Spark 1.3 輔助完成**：

- **模型**：Muse Spark（`muse-spark-1.3-contributor`，由 OpenCode 驅動）
- **日期**：2026-12-02
- **做法**：AI 以「獲獎無數的網頁設計大師」視角逐套手工設計——每一套都重新定義 Header／Hero／章節節奏／卡片／配色／中文選單，版型重複度控制在 20% 以下，拒絕「換色換字的套版」。
- **驗收**：每套以 Microsoft Edge 實際開啟截圖驗收（桌機 1440 寬＋手機 390 寬），檢查中文選單、漢堡選單、RWD、圖片可顯示、SEO／OG／Schema 完整。

> 注意：本專案為 AI-assisted static website template gallery。圖片僅作設計示意，正式交付客戶前請替換為客戶自有或已授權圖片；文案、電話、地址、地圖請一併置換。

## 技術架構

- 純前端靜態網站：HTML5 / CSS3 / JavaScript（無框架、無打包流程）
- 可選 CDN：Bootstrap 5、Bootstrap Icons、Font Awesome、Google Fonts（Noto Sans TC／Noto Serif TC）
- 禁止項：React／Vue／npm／Vite／後端資料庫／登入／購物車（保持設計師雙擊即改）

## 資料夾結構

```text
index.html                  主展示站（篩選＋搜尋＋樣板卡片）
template-detail.html        樣板詳情頁（?id=template-xxx）
README.md                   本文件
assets/
  css/gallery.css           主展示站樣式
  js/gallery.js             篩選／搜尋／Grid-List 邏輯
  js/data.js                file:// 用的樣板資料（由 data/templates.json 產生）
  img/previews/             24 套 Edge 縮圖
data/
  templates.json            正式資料來源（24 筆）
  layout-assignment.json    24 套版型差異定義（防重複）
templates/
  template-001-luxury-bar/  ...每套一個資料夾，各 12 頁...
downloads/                  ZIP 產出區（目前僅 .gitkeep尚未打包）
```

每套樣板資料夾內含：`index.html` 等 12 頁、`template.json`、`tags.json`、`prompt.md`、`README.md`、`assets/css/style.css`、`assets/css/responsive.css`、`assets/js/main.js`、`assets/img/image-sources.md`、`assets/img/preview.jpg`。

## 24 套樣板清單（深色底 12 套）

| 編號 | 名稱 | 產業 | 版型 |
|---|---|---|---|
| T001 | 微醺黑金 Luxury Bar | 酒吧／餐飲甜點 | 大圖沉浸式 Hero |
| T002 | 盾心資安 Cyber Security | 資安／科技商務 | Dashboard 信任型 |
| T003 | 黑白衣櫥 Fashion Boutique | 服飾／零售商品 | Lookbook Gallery |
| T004 | 鑄力教練 Iron Coach | 健身／美容健康 | Split Trust 信任型 |
| T005 | 暗房影像 Darkroom Films | 影像／創意設計 | Masonry 作品牆 |
| T006 | 流線智能 FlowMind AI SaaS | AI／科技商務 | Bento Grid |
| T007 | 藍調小館 Blue Note | 爵士酒館／餐飲甜點 | 氛圍影音導向 |
| T008 | 馳騁車庫 Velocity | 精品車商／零售商品 | 商品目錄型 |
| T009 | 夜霧療癒 Mist Spa | 芳療／美容健康 | 全屏沉浸視覺 |
| T010 | 墨構建築 | 建築／空間生活 | 案例索引型 |
| T011 | 紫電音樂祭 Voltage Fest | 音樂祭／活動組織 | 活動售票型 |
| T012 | 側廳藝廊 Side Gallery | 藝廊／活動組織 | 左側導覽型 |

## 24 套樣板清單（淺色底 12 套）

| 編號 | 名稱 | 產業 | 版型 |
|---|---|---|---|
| T013 | 奶茶肌 MilkSkin | 美容／美妝美業 | 左右分割 Split |
| T014 | 晴空家醫 | 家庭診所／美容健康 | Split Trust 信任型 |
| T015 | 奶油早午餐 Butter Brunch | 早午餐／餐飲甜點 | Magazine 雜誌式 |
| T016 | 米白花事 White Bloom | 婚禮花藝／創意設計 | Masonry 作品牆 |
| T017 | 青綠選物 Green Mart | 有機選物／零售商品 | 商品目錄型 |
| T018 | 晴語學堂 Sunny Talk | 語言學校／教育課程 | 方案導向 Pricing-first |
| T019 | 暖白日常 Warm Daily | 家飾／空間生活 | Magazine 雜誌式 |
| T020 | 毛心診所 Paw Care | 寵物診所／寵物服務 | Split Trust 信任型 |
| T021 | 大地餐桌 Earth Farm | 地方小農／地方品牌 | 長卷軸 Storytelling |
| T022 | 紙香書店 Paper Books | 獨立書店／地方品牌 | 知識中心 Knowledge Hub |
| T023 | 白屋聚落 White House | 共享空間／空間生活 | Bento Grid |
| T024 | 鬧熱祭 Matsuri | 社區祭典／活動組織 | 活動型 |

## 每套固定 12 頁

`index`（首頁）／`about`（品牌故事）／`services`（服務一覽）／`service-detail`（單品深解）／`portfolio`（作品案例）／`reviews`（見證評價）／`faq`（常見問題，手風琴）／`booking`（預約表單，假送出）／`process`（流程）／`blog`（文章列表）／`blog-detail`（單篇文章，含 Article Schema）／`contact`（聯絡＋地圖）。

全站選單皆為繁體中文，手機版一律有漢堡選單；每頁含 title／meta description／canonical／Open Graph；實體店家含 LocalBusiness、公司組織含 Organization 的 JSON-LD。

## 如何修改成客戶的站

1. **改品牌名**：全文搜尋舊品牌（如「微醺」「NIGHTFALL」）取代。
2. **換圖片**：替換 Unsplash 連結或 `assets/img/` 本地圖並同步更新該套 `assets/img/image-sources.md`。
3. **改電話／Line／IG**：搜尋 `tel:`、`line.me`、`instagram.com`。
4. **改地圖**：`contact.html` 內 Google Maps iframe 的 `q=` 參數。
5. **改 SEO**：每頁 `<head>` 的 title／description／OG。
6. **改 CTA**：全站主按鈕一律連到同套 `booking.html`。
7. **更新資料**：改完 `data/templates.json` 後執行 `node -e` 重新產生 `assets/js/data.js`（或直接同步兩份）。

## ZIP 與圖片聲明

- 目前 24 套 `hasZip=false`：卡片上僅顯示「ZIP 待打包」不提供下載。未來打包時將各套資料夾壓成 `downloads/template-xxx.zip` 並把對應旗標改為 true。
- 圖片僅作設計示意（含 Unsplash 示意圖與 Edge 驗收截圖），正式交付前務必替換授權圖並重跑一次验收。

## 生成資訊

- Model: Muse Spark 1.3 (`muse-spark-1.3-contributor` via OpenCode)
- Date: 2026-12-02
- Operator: AI-assisted static template generation（人工已做中文、選單、RWD 與截圖驗收）
