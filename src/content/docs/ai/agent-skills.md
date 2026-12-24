---
title: 使用官方 Agent Skills 與設計範本
description: 取得 NOW Store 公開的 Agent Skills 與 DESIGN.md 設計範本，快速複製提示詞協助規劃品牌視覺、製作自訂主題與優化商店外觀。
sidebar:
  order: 5
---

如果你想為商店訂出一致的品牌視覺規格（`DESIGN.md`），或讓 AI 協助製作自訂主題與優化手機版排版，可以直接使用公開的 [`bboyfan/NOW-Store-agent-skills`](https://github.com/bboyfan/NOW-Store-agent-skills) 範本庫。

:::note[這套資源與一般開店協作的差別]
本庫專供**客製網站外觀、設計規範與主題開發**使用。一般開店設定、上架商品與日常店務，請前往[開始使用 AI 協作](/ai/overview/)。
:::

## 目前提供的內容

| 名稱 | 用途 | 適合對象 |
| --- | --- | --- |
| `now-theme-create` | 依品牌定位產出 `DESIGN.md`、製作符合合約的自訂主題並打包為 `.zip` | 想打造專屬商店主題（Theme）的商家或開發者 |
| `now-ui-polish` | 檢查與修正排版層級、繁中混排斷行、無障礙操作、手機觸控與動畫效能 | 已做好頁面或主題初版、想再打磨細節的人 |
| `design-templates/` | 含空白範本（`TEMPLATE.md`）與 3 套風格參考（`folio` 紙感目錄、`north` 模組硬體、`minimal` 留白畫報） | 想先定好視覺方向再動手設計的人 |

## 安裝或載入方式

- **AI 開發工具（Claude Code、Codex、Cursor 等）**：在終端機執行一鍵安裝：
  ```bash
  npx skills add bboyfan/NOW-Store-agent-skills
  ```
- **一般 AI 對話 App（不需終端機）**：直接將儲存庫網址或其中一份 `DESIGN.md` 範本貼進對話，搭配下方提示詞即可。

## 快速複製提示詞

將 `[ ]` 括號內容換成你的品牌資訊後，直接複製貼進 AI 對話：

### 1. 產出品牌專屬的 `DESIGN.md` 設計規格

適用時機：動手排版或製作主題前，先把色彩、字體與版面規矩寫清楚。

```text
請讀取 https://github.com/bboyfan/NOW-Store-agent-skills 裡的 `design-templates/TEMPLATE.md`，以及 `folio.DESIGN.md`、`north.DESIGN.md`、`minimal.DESIGN.md` 三份不同風格的範本。

我要幫我的品牌規劃一份專屬的 `DESIGN.md`：
- 品牌／商店名稱：[填入商店名稱]
- 主要商品與客群：[例如：台中手工陶瓷器皿與生活選物，客群為注重材質感的家庭與設計愛好者]
- 希望的感覺：[例如：溫潤、安靜、留白多一點，但手機瀏覽商品時價格與按鈕要清楚]
- 參考網站或截圖（選填）：[貼上參考網址，沒有可留白]

請先問我 3 到 5 個會影響設計決定的關鍵問題；等我回覆後，再產生一份遵循 NOW Store `--ds-color-*` Design Set 角色與繁體中文排版規則的 `DESIGN.md`。不要直接複製參考網站的 Logo、照片或商業付費字體檔案。
```

### 2. 使用 `now-theme-create` 製作自訂商店主題（`.zip`）

適用時機：已有確認後的 `DESIGN.md`，想打包上傳至後台 **Theme / 主題**。

```text
請依照 https://github.com/bboyfan/NOW-Store-agent-skills 中的 `skills/now-theme-create/SKILL.md` 與 `skills/now-theme-create/references/theme-contract.md`，並使用以下確認好的 `DESIGN.md` 製作一份自訂 NOW Store 主題：

[貼上你的 DESIGN.md 內容或指定專案內的 DESIGN.md 檔案路徑]

執行要求：
1. 實作合約規定的全部 19 個商店頁面（Surface），並將元件樣式寫在 `.storefront-theme-root` 與 `@layer now-theme` 內，避免使用 `!important`。
2. 保留商店後台可自訂的 `--ds-color-*` 色彩與字體設定，不要寫死單一店家的名稱或假資料。
3. 只呈現 NOW Storefront 合約實際提供的商品、庫存與會員操作，不要虛構願望清單、站內預測搜尋、優惠券欄位或假評論。
4. 完成後檢查電腦版與手機版（包含長繁體中文商品名、單張圖片與空購物車狀態），最後打包為根目錄包含 `package.json` 且不超過 24 MiB 的標準 `.zip` 壓縮檔（排除 `node_modules` 與 `.git`）。
```

### 3. 使用 `now-ui-polish` 檢查並優化商店外觀

適用時機：頁面草稿或主題初版已完成，想系統性檢查閱讀性、對比與手機體驗。

```text
請依照 https://github.com/bboyfan/NOW-Store-agent-skills 中的 `skills/now-ui-polish/SKILL.md`，檢查並優化目前的[商店主題專案／頁面草稿]。

請同時檢查電腦版與手機版畫面，重點包含：
1. 資訊層級、商品名稱與價格的視覺區分是否清楚。
2. 繁體中文與英文、數字混排時的斷行與間距（不可把英文負字距套到中文上）。
3. 按鈕、表單與錯誤提示的對比度、鍵盤焦點及中文輸入法（IME）操作是否順暢。
4. 動畫效能與減弱動態（`prefers-reduced-motion`）設定是否正確，且固定側欄／購物車不會被父層 blur 或 transform 裁切。

修改時請維持原本 `DESIGN.md` 的風格方向；找不到明確依據或沒有實際看到的畫面不要猜測成問題。完成後請告訴我修改了哪些項目、實際檢查過哪些裝置與狀態，以及還有哪些項目未檢查。
```

## 使用前的注意事項

- **方案與審核限制**：上傳自訂 `.zip` 主題須為 **Growth 以上方案**（Grow、PRO、Partner），送審並建置通過後才能安裝啟用；Basic 方案可正常使用官方主題。
- **不一定要重做整套主題**：如果只是改首頁區塊、商品清單或活動頁，用[頁面編輯器](/website/page-builder/)或 MCP 協助建頁面草稿會更快。
- **上線前親自預覽**：無論 AI 產出頁面草稿或主題壓縮檔，發布前都請親自檢查電腦與手機版的名稱、價格、規格與結帳入口。

延伸閱讀：[選擇與管理主題](/website/themes/)、[自訂商店主題](/website/customize-theme/)、[使用 AI 快速設定商店](/ai/setup-store/)。
