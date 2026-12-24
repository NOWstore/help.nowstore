---
title: 串接 PAYUNi 統一金流
description: 設定 PAYUNi 金流與超商、黑貓物流，依供應商要求完成服務及連線 IP 設定。
sidebar:
  order: 3
---

NOW Store 支援 **PAYUNi 統一金流** 的金流與物流。申請請見[PAYUNi 官網](https://www.payuni.com.tw/)與[物流服務說明](https://www.payuni.com.tw/shipping)。

## 設定金流

:::note[若供應商要求設定 API 來源 IP]
請核對 PAYUNi 設定頁顯示的 **PAYUNi outbound IPs**；若沒有顯示或需確認，請聯絡 NOW Store 客服取得正確資訊。
:::

1. 在商店後台，前往 **設定** → **金流、物流與發票** → **管理服務串接** → **PAYUNi** → **前往設定**。
2. 在金流區塊依環境填寫 **Merchant ID**、**HashKey** 與 **HashIV**。
3. 開啟 **金流 啟用** → 點選 **儲存設定**。
4. 在 **第一層 · Provider Payment Methods** 勾選合約已開通的付款方式 → 儲存設定。
5. 返回 **金流、物流與發票** → 在 **付款方式** 啟用要提供給顧客的項目並儲存。

- 適用新台幣（TWD）：線上刷卡、銀聯卡與信用卡 3/6/9/12/18/24/30 期、ATM、超商代碼、LINE Pay、街口支付、icash Pay、Apple Pay、Google Pay、Samsung Pay 與 AFTEE 先享後付。

## 設定物流

1. 在 **PAYUNi** 設定頁的物流區塊，填寫 **Mer ID**、**HashKey** 與 **HashIV**，開啟 **物流 啟用** 並儲存。
2. 在 **第一層 · Provider Logistics Services** 依商品溫層與合約勾選服務（見下表）並儲存。
3. 返回供應商清單填寫 **出貨寄件人**，再至 **金流、物流與發票** 啟用[配送方式與運費](/settings/shipping/)。
   - 若要提供貨到付款，請另外啟用[貨到付款適用配送](/settings/payment-methods/#設定貨到付款)。

| 承運商 | 可選溫層／服務 |
| --- | --- |
| **7-ELEVEN** | C2C 常溫、C2C 冷凍、B2C 常溫 |
| **黑貓** | 常溫、冷藏、冷凍 |

## 確認設定結果

> **提醒**：顧客到店取貨或物流顯示完成，不等於系統已確認代收款項；請一律在原訂單核對付款結果。若交易遭拒，除憑證與合約外，請檢查來源 IP 白名單是否正確。
