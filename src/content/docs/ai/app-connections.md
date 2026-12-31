---
title: 在 AI App 中加入 NOW Store
description: 找到 ChatGPT、Claude、Codex 的 MCP 設定入口和命令列指令，排解找不到連接器、連錯店或無法操作的問題。
sidebar:
  label: 各 App 設定與連線排錯
  order: 1
---

[ChatGPT](#在-chatgpt-網頁版加入-now-store) · [Claude](#在-claude-加入-now-store) · [Codex](#在-codex-桌面版加入-now-store) · [命令列](#使用命令列選填) · [連線排錯](#連線或操作遇到問題)

只需設定一個 App。先確認你能登入目標商店，再複製 **MCP 網址**。所有商店共用這個網址，請勿加上帳密或店名。

```text wrap
https://api.nowstore.app/now/mcp
```

## 在 ChatGPT 網頁版加入 NOW Store

1. 開啟 **Plugins** → **Add custom MCP server**。舊版入口在 **設定** → **Apps**。
2. 名稱填入 `NOW Store`。
3. 貼上 [MCP 網址](#_top)，驗證方式選 **OAuth**。
4. 依提示安裝外掛程式並[完成授權](#完成-now-store-授權)。
5. 開新對話，用 `@` 或工具選單選取 **NOW Store**。

找不到入口？請確認[工作區是否支援自訂 MCP](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)。

## 在 Claude 加入 NOW Store

1. 在 Claude 網頁版或桌面版開啟 **Customize** → **Connectors**。
2. 點選 **Add**，新增自訂連接器。
3. 名稱填入 `NOW Store`。
4. 貼上 [MCP 網址](#_top)，選擇需要登入的 **OAuth**。
5. 點選 **Connect** 並[完成授權](#完成-now-store-授權)。
6. 開新對話，在連接器選單啟用 **NOW Store**。

團隊帳號可能需要管理者先[新增自訂連接器](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)。

## 在 Codex 桌面版加入 NOW Store

1. 在設定中開啟 **MCP servers**，部分版本位於 **Plugins**。
2. 新增伺服器，名稱填入 `now-store`。
3. 連線類型選 **Streamable HTTP**。
4. 貼上 [MCP 網址](#_top) 後儲存，依提示重新載入。
5. 如需驗證，點選 **Authenticate** 並[完成授權](#完成-now-store-授權)。

若 ChatGPT 桌面版提供[本機 MCP 設定](https://learn.chatgpt.com/docs/extend/mcp)，也可使用這組設定。

## 使用命令列（選填）

**Codex CLI**：在終端機新增伺服器。

```sh wrap
codex mcp add now-store --url https://api.nowstore.app/now/mcp
```

尚未登入時執行 `codex mcp login now-store`。

**Claude Code**：在終端機執行以下指令，再回到 Claude Code 輸入 `/mcp`，選取 **now-store** 登入。

```sh wrap
claude mcp add --transport http --scope user now-store https://api.nowstore.app/now/mcp
```

指令參考：[Codex MCP](https://learn.chatgpt.com/docs/extend/mcp) · [Claude Code MCP](https://code.claude.com/docs/en/mcp)

## 完成 NOW Store 授權

確認 App 和返回網域可信，再[選擇授權方式](/ai/connect-ai/#選擇授權方式)。第一次測試建議選 **只讀**，核對店名與角色後點選 **允許**。若不認識連線來源，請選 **拒絕**。

## 確認連線成功

回到 AI App，在新對話啟用 NOW Store，請 AI「查詢目前連線的店名和我的角色」。核對無誤後，就能[開始處理店務](/ai/daily-operations/)。

## 連線或操作遇到問題

- **找不到新增入口**：確認 App 版本、方案和工作區是否支援遠端 MCP 與 OAuth。
- **已授權，對話卻查不到資料**：在新對話啟用 NOW Store。若連線已過期或撤銷，從原 App 重新連結。
- **店名不對**：停止操作，為正確商店另建連線。只在對話裡換店名無法切換商店。
- **能查不能改**：先確認 App 是否只支援查詢，再[檢查角色與授權](/ai/connect-ai/#檢查調整與切換連線)。

仍無法連線？[聯絡客服](/account/support/)時請附上 App 版本、操作步驟、錯誤訊息和時間，不要提供 Token、密碼或驗證碼。

## 使用手動 Token（進階）

只有工具不支援 OAuth、但支援 Bearer Token 時，才需要商店安全管理者建立 Token。

:::danger[Token 只顯示一次]
請直接存入工具的安全憑證欄位，不要貼進對話、程式碼或文件。**輪替**會立即停用舊 Token。
:::

1. 在商店後台開啟 **AI 助手** → **AI 連線與核准**。
2. 展開 **進階：手動 Token**。
3. 填寫 **名稱**，將 **有效期限** 設為未來的時間。
4. 在 **授權權限** 只勾選需要的項目。
5. 點選 **建立 Token**，依提示確認身分。
6. 將 Token 存入工具的安全憑證欄位，搭配 [MCP 網址](#_top) 使用。

過期時請由安全管理者重新建立。不再使用時，請[撤銷連結](/ai/connect-ai/#撤銷-ai-連結)。
