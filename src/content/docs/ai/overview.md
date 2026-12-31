---
title: 開始使用 AI 協作
description: 複製 MCP 網址，在 ChatGPT、Claude 或 Codex 連結商店。用第一句對話確認連線，接著選擇要處理的店務。
sidebar:
  order: 0
---

在你常用的 **AI App** 新增連線，貼上這個 **MCP 網址**：

```text wrap
https://api.nowstore.app/now/mcp
```

**在哪裡貼？** 選你用的 App，看設定步驟：

- [ChatGPT 網頁版](/ai/app-connections/#在-chatgpt-網頁版加入-now-store) → **Plugins**
- [Claude 網頁版或桌面版](/ai/app-connections/#在-claude-加入-now-store) → **Connectors**
- [Codex 桌面版](/ai/app-connections/#在-codex-桌面版加入-now-store) → **MCP servers**
- [Codex CLI 或 Claude Code](/ai/app-connections/#使用命令列選填) → 複製終端機指令

用支援遠端 MCP 與 OAuth 的 App 登入，不用建立 API 金鑰。還沒有商店？[先建立商店](/getting-started/register-login/)。

## 第一次連線怎麼確認？

AI 服務會處理你分享的商店資料。請先確認它的隱私設定；如果不認識 App 或返回網域，請選 **拒絕**。

1. 在 NOW Store 授權畫面核對 App、商店、角色和返回網域。
2. 在 **授權方式** 選 **只讀**，先讓 AI 查資料，不修改商店。
3. 點選 **允許**，依提示完成身分確認。
4. 回到 AI App，在新對話選取 **NOW Store**，貼上這句話：

```text wrap
請透過 NOW Store 查詢目前連線的商店名稱、
我的角色和可用功能。不要修改任何資料。
```

**店名和角色都符合預期**，就可以開始查詢。如果沒收到商店資料，請看[連線問題排解](/ai/app-connections/#連線或操作遇到問題)。

## 已經連上了，接下來呢？

- **準備開店**：[建立第一件商品](/ai/setup-store/#2-建立商品與分類) · [設計首頁](/ai/setup-store/#3-設計品牌網站)
- **處理店務**：[查報表、訂單與商品](/ai/daily-operations/) · [讓 AI 記住品牌偏好](/ai/store-memory/)
- **管理權限**：[調整或撤銷連線](/ai/connect-ai/) · [核准或拒絕操作](/ai/approve-actions/)
- **自訂主題**：[使用 Agent Skills 與設計範本](/ai/agent-skills/)
