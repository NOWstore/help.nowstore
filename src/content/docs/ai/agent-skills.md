---
title: 使用官方 Agent Skills 與設計範本
description: 取得 NOW Store 公開的 Agent Skills 與 DESIGN.md 範本，產出品牌規格、製作自訂主題並優化商店外觀。
sidebar:
  label: 用 Agent Skills 設計主題
  order: 7
---

用公開資源庫 [`bboyfan/NOW-Store-agent-skills`](https://github.com/bboyfan/NOW-Store-agent-skills) 幫 AI 定品牌視覺、做自訂主題或打磨頁面。

只想改首頁或活動頁？直接用[頁面編輯器](/website/page-builder/)，不用安裝 Skills。

## 先載入資源

- **AI 開發工具**：執行 `npx skills add bboyfan/NOW-Store-agent-skills`
- **一般 AI 對話**：貼上資源庫網址或範本內容，再貼下方提示詞

:::caution[上傳自訂主題前]
自訂主題 `.zip` 須為 **Growth 以上方案**，並經送審、建置通過才能安裝啟用；Basic 可使用官方主題。AI 若要連結商店操作，請先看[選擇授權方式](/ai/connect-ai/#選擇授權方式)，重要動作的核准規則見[核准 AI 動作](/ai/approve-actions/)。
:::

## 先定品牌規格：`DESIGN.md`

適用時機：還沒定色彩、字體與版面方向。

```text wrap
請讀資源庫 design-templates/TEMPLATE.md
及 folio、north、minimal 三份範本。
品牌：[商店名稱]
商品與客群：[例如台中手工陶瓷器皿]
希望感覺：[例如安靜、留白，價格清楚]
參考網址（選填）：[網址]
先問我 3–5 個關鍵問題，
回覆後再產出我的 DESIGN.md，
用繁體中文排版，不要複製 Logo、
照片或未授權字體。
```

完成後確認色彩、字體與手機版規則已寫進 `DESIGN.md`，再進行下一段。

## 打包自訂主題：`.zip`

適用時機：已有確認後的 `DESIGN.md`。

```text wrap
請依資源庫 skills/now-theme-create/SKILL.md
與 references/theme-contract.md，
用我的 DESIGN.md 製作自訂主題：
[貼上 DESIGN.md 或檔案路徑]
實作 19 個頁面，保留後台
--ds-color-* 與字體設定，
不要寫死店名、假商品或假評論。
檢查電腦與手機版、長中文品名、
單張圖片與空購物車，
打包根目錄含 package.json、
不超過 24 MiB 的 .zip，
排除 node_modules 與 .git。
```

上線前親自預覽電腦與手機版，確認品名、價格、規格與結帳入口，再送審。

## 打磨現有頁面

適用時機：已有主題或頁面初版，要檢查手機與閱讀體驗。

```text wrap
請依資源庫 skills/now-ui-polish/SKILL.md，
檢查我的[主題專案／頁面草稿]。
同時看電腦與手機版：
資訊層級、中文斷行與間距、
按鈕與表單對比、鍵盤焦點、
輸入法、動畫效能與減少動態。
維持 DESIGN.md 風格，沒有畫面
依據不要猜測。最後列出已改、
已檢查與未檢查項目。
```

延伸：[選擇與管理主題](/website/themes/)、[自訂商店主題](/website/customize-theme/)。
