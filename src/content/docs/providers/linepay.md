---
title: 串接 LINE Pay
description: 使用 LINE Pay 合作商店的 Channel ID 及 Channel SecretKey 開放獨立 LINE Pay 付款。
sidebar:
  order: 6
---

NOW Store 支援**獨立 LINE Pay** 付款連線。請先[申請 LINE Pay 合作商店](https://pay.line.me/merchant-apply/tw/create-account)，並在合作商店後台的開發者工具取得 **Channel ID** 與 **Channel Secret Key**（詳見 [LINE Pay 官方說明](https://developers-pay.line.me/zh/join-as-merchant)）。

:::note[獨立 LINE Pay vs 其他金流商內建 LINE Pay]
如果你是透過綠界、藍新或 PAYUNi 合約使用 LINE Pay，直接在該金流商頁面勾選即可，**不必**另外設定這裡的獨立 LINE Pay。
:::

## 設定金流

1. 在商店後台，前往 **設定** → **金流、物流與發票** → **管理服務串接** → **LINE Pay** → **前往設定**。
2. 在金流區塊依環境填寫 **Channel ID** 與 **Channel SecretKey**（若須設定伺服器 IP 白名單，請聯絡 NOW Store 客服取得）。
3. 開啟 **金流 啟用** → 點選 **儲存設定**。
4. 在 **第一層 · Provider Payment Methods** 勾選 **LINE Pay** → 儲存設定。
5. 返回 **金流、物流與發票** → 在 **付款方式** 啟用 **LINE Pay** 並儲存（適用新台幣 TWD）。

## 確認顧客付款

- 顧客跳回商店頁面後，請一律以**訂單詳情的實際收款狀態**為準。
- 若交易結果待確認，**不要**手動用銀行轉帳確認收款，也**不要**立即請顧客重複付款。

## 確認設定結果

- 若結帳找不到 LINE Pay，依序檢查：獨立 LINE Pay 憑證與開關 → 第一層是否勾選 → 第二層 **付款方式** 是否啟用 → 銷售市場與幣別是否為台灣／TWD。
