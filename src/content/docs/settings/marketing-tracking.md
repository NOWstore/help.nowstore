---
title: 設定行銷追蹤
description: 連接 Google Analytics 4、Google Tag Manager、Meta Pixel 與 Conversions API，了解買家同意對事件收集的影響。
sidebar:
  order: 14
---

在 **設定** → **行銷追蹤** 填入追蹤 ID，即可把商店瀏覽與購買事件送給 Google 或 Meta 分析廣告成效。

## 設定 Google Analytics 4 或 Google Tag Manager

1. 在商店後台，前往 **設定** → **行銷追蹤** → **Google**。
2. 選擇 **載入方式**（兩者擇一，**不會**同時啟動）：
   - **直接載入 GA4**：輸入 **GA4 Measurement ID**（`G-` 開頭）。
   - **Google Tag Manager**：輸入 **GTM Container ID**（`GTM-` 開頭；須自行在 GTM 容器設定對應代碼接收標準 dataLayer 電商事件）。
3. 儲存變更。

## 設定 Meta Pixel 與 Conversions API

1. 前往 **設定** → **行銷追蹤** → **Meta**。
2. 選擇 **整合方式**：**僅 Pixel** 或 **Pixel + Conversions API**（後者會由伺服器補送購買事件並共用事件 ID 去重）。
3. 填入 **Meta Pixel ID**（若用 Conversions API，再填入**存取權杖**）。
4. 儲存變更（已存的權杖留空會保留原值；停用可點 **清除已保存的權杖**）。

- 若同時使用 Meta 商品目錄，請依[設定商品通路](/settings/product-channels/)確認事件與目錄使用相同的商品規格 ID。

## 了解顧客的 Cookie 同意

顧客首次進站可選 **全部接受**、**僅必要** 或 **自訂**（預設拒絕分析與行銷）；未取得同意前不會載入追蹤標籤，也不會送出伺服器購買事件。

## 確認行銷事件是否正常收到

1. 在 **買家同意與狀態** 確認整合顯示 **內部條件已就緒**。
2. 到前台點選同意 Cookie，並實際瀏覽商品／加購。
3. 使用 **GA4 DebugView、Tag Assistant 或 Meta 事件管理工具**驗證事件到達（若出現重複事件，請檢查是否同時在 GTM 或自訂程式碼重複埋碼）。
4. 使用 Conversions API 時，另在後台核對最近成功送達 Meta、待送／重試中、送出失敗與最近錯誤紀錄。
