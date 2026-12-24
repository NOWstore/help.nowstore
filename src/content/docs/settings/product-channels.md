---
title: 設定商品通路
description: 啟用 Google Merchant Center、Meta 商品目錄的商品 Feed，檢查無法刊登的商品規格並取得評論 Feed。
sidebar:
  order: 15
---

啟用 **商品通路 Feed** 可讓 Google Merchant Center 與 Meta 商品目錄定期抓取公開商品資料（**提醒**：啟用 Feed 不會自動投放廣告或通過審核）。

## 提供 Google Merchant Center 商品 Feed

1. 在商店後台，前往 **設定** → **商品通路** → **Google Merchant Center**。
2. 啟用商品 Feed，複製 **Feed 網址**。
3. 在 Merchant Center 新增檔案連結資料來源並安排定期抓取（目前目標國家為台灣、幣別為新台幣）。

## 提供 Meta 商品目錄 Feed

1. 前往 **設定** → **商品通路** → **Meta 商品目錄**。
2. 啟用商品 Feed，複製 **Feed 網址**，貼入 Meta 商品目錄管理工具的排程 Feed。

- Feed 使用「商品規格 ID」與 NOW Store 的 Meta Pixel／Conversions API 對應。

## 檢查無法刊登商品

在各通路展開 **查看無法刊登的規格** 逐一修正：

| 無法刊登的原因 | 怎麼修 |
| --- | --- |
| **未發布／未上架／規格未公開** | 檢查[商品發布狀態及店內狀態](/products/add-products/#變更發布狀態)。 |
| **沒有可公開購買的台幣售價** | 補上該規格 TWD 售價。 |
| **沒有可公開讀取的商品圖片** | 確認[媒體庫](/website/media-library/)圖片存取權為公開。 |
| **未填品牌／識別碼未確認** | 補齊真實商品資料（**不要**編造條碼）。 |
| **預購無到貨日期** | 補齊預購到貨日期。 |

- **Feed 已可提供 ≠ 外部平台已審核上架**：這只代表 NOW Store 能正常輸出資料，實際抓取排程與審核結果請至 Google／Meta 確認。
- **停用 Feed 後**：網址會停止輸出，但 Google／Meta 仍可能保留上次抓取的商品，須另行在外部平台移除。

## 提供 Google 商品評分 Feed

在 **設定** → **商品通路** → **Google 商品評分** 複製 **評論 Feed 網址**，依 Google 審核流程提交（想累積更多評價請見[設定評論邀請](/customers/reviews/#設定評論邀請)）。
