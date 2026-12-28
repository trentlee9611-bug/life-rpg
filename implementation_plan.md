# Implementation Plan｜Life RPG 人生由你選擇

- 文件版本：v1.0
- 規劃日期：2026/12/07
- 對應需求文件：PRD.md v1.0
- 實作狀態：待審查核准，尚未開始生成網站

## 1. 實作目標

依照 PRD.md 建立四個原生 HTML5 靜態頁面，統一視覺與導覽，實作手機漢堡選單、回到頂部按鈕及三項選配微互動（分類篩選、FAQ、表單驗證）。本專案為遊戲介紹網站，不包含完整遊戲與後端系統。

## 2. 技術選型與限制

- HTML5：結構與語意化內容。
- CSS3：共用色票、Flexbox、Grid、媒體查詢、過渡動畫。
- Vanilla JavaScript：DOM 選取、事件監聽、classList、表單驗證。
- GitHub Desktop：檢查檔案變更、提交版本，日後部署 GitHub Pages。
- Antigravity：根據 PRD 與本計畫協助生成、檢查程式與素材。
- 嚴禁 Vue、React、Tailwind、Bootstrap、jQuery、Node.js 建置流程及套件相依。Google Fonts 僅作為字型來源，須具備本機系統字型備援。

## 3. 預計目錄架構

```text
life-rpg/
├── PRD.md
├── implementation_plan.md
├── index.html             # 首頁：Hero、遊戲簡介、人生階段預覽
├── team.html              # 開發者、創作理念、規劃里程碑
├── services.html          # 遊戲玩法、分類卡片、FAQ
├── contact.html           # 展示型玩家回饋表單
├── style.css              # 全站共用外部樣式表
├── script.js              # 全站共用原生 JS
└── img/
    ├── hero.webp
    ├── developer.webp
    ├── childhood.webp
    ├── school.webp
    ├── adulthood.webp
    ├── retirement.webp
    └── feedback.webp
```

四頁皆位於同一層，避免 GitHub Pages 子目錄路徑錯誤。上述 HTML、CSS、JS 與圖片為核准後的預計產出，非本次已完成檔案。

## 4. 個別檔案實作內容

| 檔案 | 實作內容 |
| --- | --- |
| index.html | 首頁 Hero 強調「人生由你選擇」，加入簡介、三大特色、人生時間軸與 CTA。 |
| team.html | 開發者簡介、創作動機、設計理念及尚未完成的里程碑規劃。 |
| services.html | 玩法介紹、四個人生階段卡片、分類按鈕、三選一事件示例、FAQ。 |
| contact.html | 暱稱、Email、回饋分類、意見欄位與展示型提交結果。 |
| style.css | :root 色票、字型、容器、共用導覽與頁尾、Hero、卡片、RWD、控制元件。 |
| script.js | 共用選單、回到頂部、分類篩選、FAQ 及表單驗證。 |

### 4.1 共用 HTML 結構

每頁皆使用 doctype、lang="zh-Hant"、UTF-8、viewport 與獨立 title。body 依序設置 header/nav、main 及 footer；內容區使用 section，獨立卡片使用 article。每頁只有一個主要 h1。

所有頁面引用：

```html
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
```

導覽連結一律使用 index.html、team.html、services.html、contact.html；當前頁在 HTML 內標記 class="active" 與 aria-current="page"。手機按鈕使用 id="menuToggle"、aria-controls="navLinks" 與 aria-expanded="false"。

### 4.2 共用 CSS 樣式

於 style.css 頂端定義：

```css
:root {
  --brand-primary: #98BA70;
  --brand-dark: #294536;
  --bg-main: #F8F7EF;
  --brand-accent: #D8A852;
  --text-main: #25302B;
  --card-bg: #FFFFFF;
}
```

- 手機優先：預設單欄，卡片及表單寬度自適應。
- 使用 Flexbox 設定導覽列、按鈕排列與頁尾。
- 768px 以上導覽列展開、卡片 Grid 改為雙欄。
- 1024px 以上適當改為三欄；容器最大寬度約 1200px。
- 圖片使用 max-width: 100%、合理 aspect-ratio 及 object-fit。
- 按鈕具有 hover、focus-visible、active 樣式；動效尊重 prefers-reduced-motion。
- 明確提供 [hidden] { display: none !important; }，避免 Grid/Flexbox 覆蓋被篩選內容的隱藏狀態。

### 4.3 共用 JavaScript 功能設計

在 script.js 使用具描述性的獨立函式，初始化前先確認對應元素是否存在；避免其他頁缺少元件時出現 null 錯誤。

| 函式 | 實作重點 | 對應 PRD |
| --- | --- | --- |
| initMenu() | 查找 menuToggle 與 navLinks，click 時切換 class，更新 aria-expanded；點選導覽連結或 Escape 關閉，桌機斷點重設狀態。 | F01、F02 |
| initBackToTop() | 監聽 scroll，超過 300px 顯示按鈕；click 時回到頁首，尊重減少動態偏好。 | F03 |
| initFilters() | 取得 data-filter 按鈕與 data-category 卡片，點選後切換 hidden 及 aria-pressed；「全部」顯示所有。 | F04 |
| initFAQ() | 每個問題使用 button 與 aria-controls；點選時切換答案 hidden 及 aria-expanded，原生鍵盤可操作。 | F05 |
| initFeedbackForm() | 攔截 submit，檢查 trim 後必填文字、Email 格式、分類與意見長度；錯誤欄位旁呈現訊息，通過後以 aria-live 顯示展示用途提示。 | F06 |

表單可搭配 HTML required、type="email"、minlength、maxlength 加上 JavaScript 驗證；若採原生驗證，應處理 invalid 事件或使用 checkValidity/reportValidity 確保錯誤提示。表單內容不得傳送至任何伺服器、儲存於 localStorage 或呈現為實際成功寄送。

## 5. 素材生成計畫

初期可用專案內暫用的中性佔位圖進行版面調整；驗收前全部替換為原創正式圖片，不使用外部佔位網址。可透過 Antigravity 提供的圖像生成功能建立圖片（若工具不可用，改用自行繪製或明確授權素材）。

| 素材 | 用途 | 圖像規格及內容 |
| --- | --- | --- |
| hero.webp | 首頁主視覺 | 橫式 16:9，溫暖像素風，人生四階段形成連續冒險道路，保留標題留白，不生成文字。 |
| developer.webp | 開發者頁 | 橫式 4:3，原創桌面、筆記與電腦開發場景，不假冒真實人物照片。 |
| childhood.webp | 遊戲特色 | 4:3，童年場景與玩具，象徵探索。 |
| school.webp | 遊戲特色 | 4:3，書桌與趣味考試倒數情境。 |
| adulthood.webp | 遊戲特色 | 4:3，職涯與社交選擇情境。 |
| retirement.webp | 遊戲特色 | 4:3，退休角色在公園享受生活。 |
| feedback.webp | 玩家回饋頁 | 4:3，信封與對話框的原創插畫。 |

保持綠色、米白、暖金色調；圖片儲存在 img/，盡量壓縮至每張 500 KB 以內，具合適的 alt 與寬高設定。不得使用未授權的既有遊戲角色、標誌或素材。

## 6. 開發步驟與里程碑

| 階段 | 工作內容 | 預計時間 | 完成判定 |
| --- | --- | --- | --- |
| 1. 需求審核 | 檢查 PRD.md 及本計畫，確認主題、色票、頁面與技術護欄。 | 15 分鐘 | 計畫核准 |
| 2. 建立骨架 | 生成 4 個 HTML、共用 CSS/JS 及 img/ 資料夾。 | 30 分鐘 | 四頁可互相連結 |
| 3. 網頁排版 | 完成首頁與其他三頁內容、共用視覺及 RWD。 | 60 分鐘 | 各尺寸排版不破版 |
| 4. 微互動 | 完成手機選單、Top、階段篩選、FAQ 與表單。 | 45 分鐘 | 互動符合需求 |
| 5. 圖片素材 | 生成並壓縮 7 張圖片、填寫 alt、替換佔位圖。 | 45 分鐘 | 無破圖、授權清楚 |
| 6. 品質檢查 | 測試相對路徑、RWD、Console、表單與鍵盤操作，檢閱 Visual Diff。 | 30 分鐘 | 通過驗收 |
| 7. 版本提交 | GitHub Desktop 確認 Changes、Commit、Push，若後續要求則部署 GitHub Pages。 | 15 分鐘 | 版本可追蹤 |

預估總實作時間 4 小時，實際依 AI 生成結果及測試情況調整。每一階段完成後檢查 Visual Diff，不覆蓋其他既有作品；發現問題先修正再進下一步。

## 7. Verification Plan（驗證計畫）

以下為核准後的測試安排，尚未執行，不代表功能已完成。

### 7.1 手動測試

| 編號 | 測試情境及操作 | 預期結果 |
| --- | --- | --- |
| T01 | 分別開啟四個 HTML；從每一頁點選其他三個導覽連結。 | 正確跳轉、目前頁高亮、無 404。 |
| T02 | Chrome/Edge DevTools 設為 360、768、1280px。 | 無水平捲軸；內文、圖片及表單不溢出；卡片適當換欄。 |
| T03 | 360px 點漢堡按鈕、選取連結、按 Escape，再切換桌機寬度。 | 選單正常切換、ARIA 狀態一致、桌機導覽顯示。 |
| T04 | 網頁往下捲動超過 300px，點擊 Top。 | 按鈕可用且返回頁首。 |
| T05 | services.html 逐一選擇四個分類，再點全部。 | 只呈現對應階段；全部恢復所有卡片。 |
| T06 | 以滑鼠與鍵盤操作 FAQ。 | 答案可開合且 aria-expanded 正確。 |
| T07 | contact.html 提交全空、無效 Email、純空白暱稱、過短或過長回饋。 | 阻止提交並提示正確欄位。 |
| T08 | 輸入合法測試值與 10–500 字回饋，提交。 | 顯示「前端驗證完成，本表單僅供課程展示，不會傳送資料」。 |
| T09 | 檢查所有圖片、相對路徑、替代文字、字型備援。 | 沒有破圖、無外部佔位圖、無根目錄斜線。 |
| T10 | 檢查各頁 Console、Network、Tab 焦點及 reduce motion 設定。 | 無未處理 JS 錯誤；無表單資料傳輸；可用鍵盤操作。 |
| T11 | 檢查專案檔案列表、Visual Diff 與 GitHub Desktop Changes。 | 無額外框架或套件檔；原需求文件保留且修改可追蹤。 |

### 7.2 驗收方式
- 逐項比對 PRD.md 第 8 節驗收標準。
- 審閱每次新增及修改的檔案，確認不引入框架。
- 先本機直接開啟 index.html 測試；日後發布 GitHub Pages 再測試四頁實際網址與圖片。
- 未通過項目記錄原因、修正與重測結果，不宣稱未執行的功能已驗證。

## 8. Git 版本管理

1. 確認初始兩份企劃文件，預計提交訊息：docs: define Life RPG website requirements and implementation plan
2. 核准後建立網站骨架，提交：feat: create four native HTML pages and shared styles
3. 完成微互動，提交：feat: add native navigation filters FAQ and form validation
4. 完成圖像與測試，提交：feat: add original visual assets and verify responsive layout
5. 檢查 Changes 與 Diff，再進行 Commit、Push origin。

## 9. User Review Required（待確認事項）

- 確認採用 Life RPG 遊戲官網主題與 #98BA70 品牌主色。
- 確認首頁、開發者介紹、遊戲玩法、聯絡回饋四個頁面。
- 遊戲仍為規劃中，時間推進、屬性、事件數量與其他遊戲規則可在後續原型階段調整。
- 確認表單僅示範前端互動，不承諾實際傳送。
- Antigravity 內確認 PRD 與實作計畫後，再按 Proceed 或以文字批准動工。
