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
