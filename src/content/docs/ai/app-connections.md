---
title: 在 AI App 中加入 NOW Store
description: 在 Claude、Codex 或 ChatGPT 設定 NOW Store MCP 遠端連線，登入授權並確認商店，或為進階工具使用手動 Token。
sidebar:
  order: 1
---

只要在常用的 AI App 填入 **NOW Store MCP 連線網址** 並完成 OAuth 登入授權，就能開始用對話管理商店，不必建立 API 金鑰或交出帳號密碼。

```text
https://api.nowstore.app/now/mcp
```

:::note[所有商店共用同一個網址]
不必在網址後面加上商店名稱、代稱或帳密；稍後在授權畫面選擇你要連結的商店即可。
:::

## 開始連線前

- 已完成[建立商店與登入帳號](/getting-started/register-login/)，並可登入目標商店。
- 準備 **1 個**支援遠端 MCP 與 OAuth 的 AI App（若該 App 或方案僅支援唯讀，即使在 NOW Store 給了寫入權限，也無法修改資料）：

| 你使用的 AI App | 設定方式 |
| --- | --- |
| **Claude**（網頁版／桌面版／Cowork） | 從自訂連接器加入，不需終端機指令 |
| **Codex／ChatGPT 桌面版** | 從本機 MCP 設定新增 Streamable HTTP 伺服器 |
| **ChatGPT 網頁版** | 從帳號或工作區的自訂 MCP／外掛程式入口加入 |
| **Codex CLI／Claude Code** | 使用終端機一行指令新增連線 |

## 在 Claude 加入 NOW Store

1. 開啟 Claude，前往 **Customize**（自訂）→ **Connectors**（連接器）。
2. 點選 **Add**，選擇新增自訂連接器。
3. 名稱填入 `NOW Store`，貼上上方 MCP 連線網址。
4. 驗證方式選擇需要登入的 **OAuth**（**不要**選無須登入）。
5. 點選 **Connect** 並完成下方的 [NOW Store 授權](#完成-now-store-授權)。
6. 開啟新對話，從連接器選單啟用 **NOW Store**。

- 公司或團隊帳號可能需要組織管理者先新增連接器。最新入口請參考 [Claude 自訂連接器教學](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)。

## 在 Codex 桌面版加入 NOW Store

1. 開啟 Codex（或含本機 MCP 設定的 ChatGPT 桌面 App），進入設定中的 **MCP servers**（部分版本位於 **Plugins**）。
2. 新增伺服器：名稱填 `now-store`、連線類型選 **Streamable HTTP**，並貼上 MCP 連線網址。
3. 儲存後，依畫面提示重新啟動或重新載入。
4. 若顯示需要驗證，點選 **Authenticate** 並完成下方的 [NOW Store 授權](#完成-now-store-授權)。
5. 回到 App 確認已啟用，並在新對話中使用（詳見 [OpenAI MCP 說明](https://learn.chatgpt.com/docs/extend/mcp)）。

## 在 ChatGPT 網頁版加入 NOW Store

1. 開啟 **Plugins**（外掛程式），點選新增 → **Add custom MCP server**（舊版介面位於 **設定** → **Apps**）。
2. 名稱填入 `NOW Store`，貼上 MCP 連線網址，驗證方式選 **OAuth**。
3. 依畫面建立並安裝外掛程式，完成下方的 [NOW Store 授權](#完成-now-store-授權)。
4. 開啟新對話，使用 `@` 或工具選單選取 **NOW Store**。

- 若工作區不支援寫入工具，建議改用 Claude 或 Codex。詳見 [OpenAI 自訂 MCP 說明](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)。

## 使用命令列（選填）

**Codex CLI**
```sh
codex mcp add now-store --url https://api.nowstore.app/now/mcp
```
尚未登入時執行 `codex mcp login now-store` 完成瀏覽器授權。

**Claude Code**
```sh
claude mcp add --transport http --scope user now-store https://api.nowstore.app/now/mcp
```
完成後在 Claude Code 輸入 `/mcp` 選擇 **NOW Store** 進行授權（參考 [Codex MCP](https://learn.chatgpt.com/docs/extend/mcp) 與 [Claude Code MCP](https://code.claude.com/docs/en/mcp)）。

## 完成 NOW Store 授權

1. 在彈出的 NOW Store 授權畫面登入，核對 **App 名稱、目標商店、角色與返回網域**。
2. 依[授權方式](/ai/connect-ai/#選擇授權方式)選擇範圍，展開 **檢視及調整權限** 確認勾選項目。
3. 點選 **允許**，返回 AI App。

:::note[管理多間商店時]
一組連線**只對應一間商店**；無法只在聊天裡輸入另一間店名就切換資料。請為不同商店分別授權。
:::

## 確認連線成功

開啟新對話並選用 NOW Store 工具，先貼上這段只讀指令：

> 「請透過 NOW Store 查詢目前連線的商店名稱、我的角色、已授權的能力及商店設定狀態。先不要新增或修改任何資料。」

> **完成後怎麼確認**：核對 AI 回覆的商店名稱，是否與後台 **AI Agent** → **Agent Access** → **已連結的 App** 中的 App、角色與狀態一致。確認無誤後即可開始[快速設定商店](/ai/setup-store/)或[處理日常店務](/ai/daily-operations/)。

## 使用手動 Token（進階）

僅在進階自動化工具**不支援 OAuth**、但支援 Bearer Token 時使用（須具備商店安全管理權限）：

1. 在商店後台，前往 **AI Agent** → **Agent Access** → **進階：手動 Token**。
2. 填寫 **Name**（名稱）與 **Expires**（未來到期時間），勾選必要 **Capabilities**（權限）。
3. 點選 **Create grant**。
4. 立即複製 Token 並存進外部工具的安全憑證欄位，以 Bearer Token 連接同一個 MCP 網址。

:::danger[Token 只顯示一次]
切勿把 Token 貼在聊天室、公開程式碼或文件中。需要更換時請點選 **輪替**（原 Token 立即失效）；停用時請立即 **撤銷**。
:::

## 連線或操作遇到問題

| 你遇到的狀況 | 怎麼處理 |
| --- | --- |
| **找不到 MCP／自訂連接器入口** | 確認 AI App 版本、方案與工作區權限，或改用 Claude／Codex。 |
| **授權後 AI 沒有呼叫 NOW Store** | 確認本對話已啟用連接器；必要時重載工具並開新對話。 |
| **連到錯誤的商店** | 立即停止修改，重新為正確商店授權，再用只讀指令確認。 |
| **連線過期或已撤銷** | 從原 AI App 重新連結（手動 Token 過期則由安全管理者重建）。 |
| **缺少操作授權** | 從原 App 重新發起授權並補勾權限；單純重新登入不會增加權限。 |
| **商店角色沒有該權限** | 請店主調整團隊角色或由有權限的人操作；重新授權無法突破原角色上限。 |
| **受方案或外部 App 限制** | 依阻擋原因調整方案或客戶端，不必重複建立連線。 |

仍無法排解時，請[聯絡 NOW Store 客服](/account/support/)，附上 AI App 版本、操作步驟、錯誤訊息與時間（**不要**提供 Token、密碼或驗證碼）。
