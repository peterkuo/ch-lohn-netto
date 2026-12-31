# ch-lohn-netto 接手紀錄

## 專案定位與地區標記
- **產品名稱**：CH Brutto-Netto Salary（中文：瑞士 Brutto→Netto 薪資拆算）
- **Slug / Repo**：`ch-lohn-netto` / `peterkuo/ch-lohn-netto`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`CH`**（公開清單 `webApps` 標記 `data-region="CH"`）。
- **語系政策**：Beta 期產品內文 UI 支援 `[de, en]`（其餘首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附瑞士地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單連結，含完整 MIT License。

## 雙導流按鈕配置
- **作品主頁連結（`#moreApps`）**：僅置於「？」彈窗底部（`#feedback` 旁），不放主頁。
- **分享按鈕（`#share`）**：依 R053 純個人／家庭試算工具規範，置於「？」彈窗頂端，守住主頁極簡。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs ch-lohn-netto --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs ch-lohn-netto
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（嚴格遵循 GH 單線發布解耦，不在開發對話呼叫 `gh repo create` 或 `git push`）。
- **預計目標**：Public Repo `peterkuo/ch-lohn-netto`、分支 `main`、Pages 來源 `main` `/` 根目錄、正式網址 `https://peterkuo.github.io/ch-lohn-netto/`，投遞 `webApps` 標記 `data-region="CH"` 與 `Beta`。
- **Local 測試清單**：已透過 `catalog.mjs --add ch-lohn-netto "CH Brutto-Netto Salary"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`app-192.png`、`app-512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步建置零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` AHV/IV/EO 5.3%、ALV 1.1% 上限 148.2k、NBU、KTG 與 BVG 2025–2026 門檻／級距單元測試、`(A)` 類 `[de, en]` 與回退測試、18 語系 `directory-names.json`、離線雙白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs ch-lohn-netto --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs ch-lohn-netto`：PASS（5/5 gates：`clean-load`、`corrupt-storage`、`viewports-overflow`、`offline-mode`、`rapid-clicks`，已於併發槽位保護下執行並立即歸還）
- 無頭 Edge 深度互動與 Hit-Test（`390x844` `de`、`1280x800` `en`、`file://offline.html`、切換 13 月薪／年齡級距／Reset+Undo／`?` 彈窗 `#share` 與 `#moreApps`）：ALL PASS（0 水平溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規常數依據（2025–2026）：AHV/IV/EO 5.30%、ALV 1.10%（上限 CHF 148,200；2023 起廢除 ALV2 團結附加費）、NBU（≥ 8 小時／週，上限 CHF 148,200）、KTG（可調費率），以及 BSV 2025–2026 BVG 門檻（進入門檻 CHF 22,680、協調扣除 CHF 26,460、法定上限 CHF 90,720、最低協調薪資 CHF 3,780、年齡級距 7%/10%/15%/18% 法定 50/50 分攤）。不含州所得稅與源泉稅（Quellensteuer）。

## 已知限制與下一步
- 本試算為法定社會保險與 BVG 養老金扣除（Brutto→Netto），不含各州所得稅與外籍人士源泉稅（Quellensteuer）。
- 由常駐「GH 發布員」接手單線建倉、推送、啟用 Pages 與投遞 `directory-queue`。
- 日後轉正（移除 `Beta`）前須補齊全 18 語系 UI 與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T21:52:47.341Z
- **GitHub 儲存庫**：https://github.com/peterkuo/ch-lohn-netto（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/ch-lohn-netto/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs ch-lohn-netto --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選

phase6 CH-LOHN-NETTO-P1-001 salaryInput 與 salaryRange 以合法欄位值對齊，維持原步距 1000，原例 0 往右一步及反向、上下界與恢復。 未改公式。未提交、發布或獨立驗收。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、10 警告 → 0 錯誤、2 警告。LAW_META、複核期限缺完整適用起訖、原始複核日及官方依據，兩項保留待查。 Chrome 桌機與手機尺寸、網頁與離線證據見 _codex-review/lifecycle-20261229/phase9/T4/ch-lohn-netto.json。未提交、發布或獨立驗收。

## v003 `calculator-kit` 同位取代與法規缺陷修正（2027-01-01）

- **執行批次**：`batch-5-ch-lohn-netto`（A 軌同位取代，鎖定 2026 制度年度、`reviewDue: 2027-01-15`；2027 BVG 新門檻 CHF 23,040 依 Step 5「架構換代與法規跨年分離」獨立列為後續跨年升級項）。
- **核心架構升級**：
  - 依 `docs/LAW-SPEC.md` 與聯邦法原文獨立建立 `tools/calculator-kit/descriptor.json` 與 `tools/oracles/index.json`（12 筆官方／獨立手算／邊界回歸 Oracle + 6 項 R230 probes）。
  - 經 `regional-calc.mjs --upgrade ch-lohn-netto` 編譯產出單庫自包含 `calc-kit.js`、`calc-descriptor.js`、`tools/calculator-kit/calculator-kit.lock.json`、`tools/batch-profile.json`、`tools/batch-probes.mjs`。
  - `calc.js` 改寫為 Single-Engine 薄適配層（100% 委派 `CalculatorKit.createCalculatorEngine(CalculatorDescriptor)`），保留全部既有相容常數與函式，並新增標準 `LAW_META`、`STORAGE_KEYS`、`isValidStateV2`、`evaluateStrict`。
  - `app.js` 保留既有 `syncAmountRange`（`CH-LOHN-NETTO-P1-001`）與全套操作，儲存層升級為 `CalculatorKit.createRevisionSafeStorage`（保留原鍵 `ch-lohn-netto.state.v1` 雙向無損鏡像至 `ch-lohn-netto.state.v2`），並補齊跨過 `LAW_META.reviewDue` 之低調黃條（維持開放試算）。
  - `sw.js`、`index.html`、`offline.html` 同步納入 `calc-kit.js` 與 `calc-descriptor.js`；維持 `manifest.webmanifest` 原識別與 `v003` 進版。
  - **視覺升級**：桌機 `>= 900px` 雙欄一屏（`1280×800`, `scrollH=800`, `mainBottom=786`, 零捲動）；手機 `390×844` `<header>` 單行緊湊 `44px`、Hero 置頂、全部按鈕 ≥ 44×44px。
- **Parity Matrix（零功能閹割）**：
  - `preserved`：`Annual / Monthly ×12 / Monthly ×13`、`syncAmountRange` 步距 1000、BVG 年齡 4 檔與 3 方案切換、NBU/KTG 開關與微調、SVG 比例條、Payslip 表格、Copy Summary、Reset+Undo Toast（`popover="manual"`）、`de`/`en` 雙語與回退、`#language`/`#share`/`#moreApps` 彈窗配置、離線單檔與雙快取 SW。
  - `improved`：BigInt `rappen` 精確 `round2` HALF_UP（修正舊版未逐項 round2 之 380 筆 0.01 CHF 誤差）、`LAW_META` + `reviewDue` 黃條、R245 跨分頁安全 `createRevisionSafeStorage`（v1↔v2 無損遷移鏡像）、桌機雙欄一屏與手機 `44px` 緊湊頁首。
  - `corrected`：**Art. 2 Abs. 1 BVG 進入門檻等號邊界缺陷**——舊版 `calc.js` 誤用 `< 22680`（`22,680` 錯扣 `CHF 189.00`）；現依 Fedlex 原文改為嚴格大於 `> 22680`（`<= 22,680` 為 `0`，年淨薪 `CHF 20,933.64`，與 `tax-CH-law` 證據完全吻合；`22,681` 起協調薪資 `3,780`、`BVG CHF 189.00`）。
- **驗收證據（全綠）**：
  - `check-law-spec.mjs ch-lohn-netto --require-r0-verified`：PASS（`R0-VERIFIED`, 4 官方來源, 6 spot checks, 3 log rows）
  - 三方對拍（舊版 `calc.js` × 新版 `calculator-kit` × 獨立 Oracle，**1,500 組**）：`passed: true`, `matched: 1117`, `oracleVerifiedCount: 408`, `invariantCheckedCount: 6000`, `regressions: 0`, `bothWrong: 0`, `unresolved: 0`, `invariantFailures: 0`, `legacyBugsFixedCount: 383`（3 筆 BVG 22680 邊界 + 380 筆 round2 精度）
  - 變形測試：7/7；雙向遷移與回退演練：PASS；損毀 v2 保護：`corrupt-v2-preserved`；突變測試：`CH-M1..CH-M4` 4/4 + 通用目錄 `M01..M13` 13/13 攔截（`M14` 因無反推功能 N/A）
  - `node --test tools/verify.mjs`：20/20 PASS
  - `verify-calc-app.mjs ch-lohn-netto --require-law-spec --smoke`：PASS（`oracleCount: 12`, `r230Checks: 6`, `stability-lint --strict`: 0 error / 0 warn, `stability-smoke`: 8/8 gates）
  - Chrome 實測截圖自評（評審團 2.1）：**94 / 100**（0 P0 / 0 P1；桌機 `1280×800` `scrollH=800`、`headerH=44`、`mainBottom=786`；手機 `390×844` `scrollW=390`、`headerH=44`、`smallBtns=[]`；`ui-22680` 顯示 `−CHF 0` / `CHF 20'934`；瀏覽器 `v1→v2` 遷移 `synchronized`；`file://offline.html` PASS）
- **發布與待辦**：依 `R162` 乾淨提交 `v003` 並推送 `origin/main` + `publish-app.mjs ch-lohn-netto --sync --queue`；後續獨立安排 **2027 跨年 BVG 新門檻 ruleSet**（`23'040 / 26'880 / 92'160 / 65'280 / 3'840`）與轉正前語系（如 `fr`/`it`）。
