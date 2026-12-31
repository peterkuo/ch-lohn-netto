# ch-lohn-netto 多觀點產品評審報告（v2.0）

- **評審日期**：2026-12-27｜**批次**：B7-A（CH）｜**版本**：`v001 · Beta`
- **總分**：**90 / 100**（🏆 **推薦轉正候選 `candidate90`**｜補 1 行 `R105 !important` 並過 `PERSONA-QA` 即可摘除 Beta）

## 五維評分表

| 維度 | 分數 | 核心評語 |
|---|---:|---|
| 價值與痛點定位 | 92 | 1 秒算清瑞士薪資單 AHV/IV/EO、ALV、NBU、KTG 與 BVG 協調薪資，支援 12×/13× 切換 |
| 視覺美學與克制 | 92 | 暖白紙面＋墨綠主題＋瑞士千分位 `CHF 7'116`，堆疊拆解條清晰俐落 |
| 雙端佈局與互動 | 91 | 桌機與手機零溢位、零重疊、零過小按鈕，BVG 四檔年齡卡在手機 2×2 排版整潔 |
| 規範與隱私底線 | 87 | `R110`、零 CDN、零錯誤、離線全 PASS；僅缺 `R105 !important`（live `hidViol=0`） |
| 在地法規完整度 | 90 | 正確反映 ALV2 廢除（148.2k 封頂）與 2025–2026 BVG 新門檻（22,680 / 26,460 / 90,720） |

## 合規與底線核查

- **R105 全域 `[hidden]`**：⚠️ 缺 `!important`（靜態 `R105=N`，實機 `hidViol=0`）
- **R110 雙導流與分享**：✅ PASS（`#moreApps` 僅置於「？」底部；`#share` 依 R053 置於「？」頂端）
- **R042 / 穩定度**：✅ PASS（`console=0`、`page=0`、`failReq=0`、`extReq=0`、`CDN=0`、`NativeDlg=[]`、`Offline=Y`）
- **地區法規與免責**：✅ 標示 `CH Only`、2025–2026 法規常數與「不含各州所得稅／源泉稅」免責

## 尊重 `KNOWLEDGE.md` 定位確認

- 尊重其「Brutto→Netto 僅算社保與 BVG、不混算所得稅」的瑞士實務邊界，以及將進階 BVG 方案（Obligatorium / Überobligatorium）收進「？」彈窗的 80/20 克制設計。

## 實機截圖觀察（桌機 1280×800 ＋ 手機 390×844）

- **桌機**：首屏大字號 `CHF 7'116 / month (12×)` 與 `-11.0% deductions` 標籤一眼看懂，下方 `Annual / Monthly ×12 / Monthly ×13` 切換、BVG 年齡級距與 NBU/KTG 費率微調排版對稱，底部 Payslip Breakdown 橫條清楚呈現各項佔比。
- **手機**：`hdrH=97` 乾淨無壓迫，BVG 4 個年齡級距呈 2×2 卡片清楚易讀，NBU 區塊單欄排列零擠壓。

## Top 2 高槓桿建議

1. **補齊 R105 底線（1 行 CSS）**：於 `style.css` 加入 `[hidden] { display: none !important; }`。
2. **轉正前補語系**：補齊 `fr`/`it`（瑞士三大官方語系），對羅曼第與提契諾受僱者更友善。
