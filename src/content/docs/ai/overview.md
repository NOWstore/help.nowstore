---
title: 開始使用 AI 協作
description: 複製 NOW Store MCP 網址，在 ChatGPT、Claude 或 Codex 加入商店，完成授權並測試連線。
sidebar:
  order: 0
---

先複製 **NOW Store MCP 網址**，再到你常用的 **AI App** 新增連線。不用在商店後台建立 API 金鑰。

```text
https://api.nowstore.app/now/mcp
```

## 在你的 AI App 加入 NOW Store

選一個支援遠端 MCP 和 OAuth 登入的 App，點選名稱查看完整步驟：

- [ChatGPT 網頁版](/ai/app-connections/#在-chatgpt-網頁版加入-now-store)：**Plugins** → **Add custom MCP server**
- [Claude 網頁版或桌面版](/ai/app-connections/#在-claude-加入-now-store)：**Customize** → **Connectors** → **Add**
- [Codex 桌面版](/ai/app-connections/#在-codex-桌面版加入-now-store)：**MCP servers** → **Streamable HTTP**
- [Codex CLI 或 Claude Code](/ai/app-connections/#使用命令列選填)：複製對應的終端機指令。

## 授權並測試連線

還沒有商店？請先[建立商店與登入帳號](/getting-started/register-login/)。

1. 從 AI App 開啟 NOW Store 登入畫面。
2. 登入後，核對 **App 名稱、商店、角色與返回網域**。
3. 第一次測試，建議在 **授權方式** 選擇 **只讀**，避免修改商店資料。
4. 點選 **允許**。
5. 回到 AI App，在新對話中選取 **NOW Store**。
6. 貼上這句話：

   > 請查詢目前連線的商店名稱、我的角色和可用功能，不要修改任何資料。

確認 AI 回覆的店名和角色都正確，再開始[設定商店](/ai/setup-store/)或[處理日常店務](/ai/daily-operations/)。需要修改資料時，請先查看[授權方式](/ai/connect-ai/#選擇授權方式)。

## AI 可以協助哪些工作？

實際可執行的操作取決於你的 **商店方案、成員角色、連線授權** 與 **外部 AI App 能力**：

| 工作領域 | AI 可以幫你做什麼 |
| --- | --- |
| **開店準備** | 檢查設定進度、更新基本資料、整理待辦清單 |
| **商品管理** | 建立商品草稿、整理分類與規格、撰寫描述與 SEO、調整價格與庫存 |
| **網站設計** | 建立／編輯頁面草稿與商品詳情，調整主題支援的色彩、字型、頁首頁尾與導覽 |
| **訂單與出貨** | 查詢訂單／付款／出貨狀態、建草稿訂單、加備註、記錄已完成退款與受支援物流操作 |
| **行銷活動** | 規劃團購活動、優惠設定與活動內容，查看活動成效 |
| **營運分析** | 彙整訂單、營收、庫存與通知狀態，標出優先處理事項 |
| **品牌協作** | 讀取已確認的 Store Memory，維持一致的品牌語氣與營運偏好 |

想自訂主題或調整手機版排版？請看[使用官方 Agent Skills 與設計範本](/ai/agent-skills/)。

## 使用 AI 時，商店仍由你掌控

- **O 查詢不改資料**：純查詢與分析不會異動商店內容。
- **O 高影響操作必須經你核准**：取消正式訂單、建立物流單、記錄外部退款、刪除商品等操作，系統會要求你親自確認（見[審查與核准 AI 操作](/ai/approve-actions/)）。
- **X 一般寫入不一定跳出核准**：已授權的 AI 可以直接執行一般修改（如改價、改庫存或發布頁面）。若只想先看建議，務必在對話裡明確說「**先提供方案／儲存草稿，不要發布**」。
- **X 金流與秘密憑證不交給 AI**：金流／物流憑證、會員 Google 登入的 Client Secret 與實際交易確認，都須在你自己的後台或服務商完成，**切勿**貼進對話。

:::caution[資料隱私提醒]
透過 MCP 傳送的商店資料會由你所選的外部 AI 服務處理。使用前請確認該服務的隱私與保留設定；不需要時可隨時[撤銷連線](/ai/connect-ai/#撤銷-ai-連結)。
:::
