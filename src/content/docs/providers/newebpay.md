---
title: 串接 NewebPay 藍新
description: 設定藍新金流與超商物流，選擇 B2C 或 C2C 合約與實際可用的超商。
sidebar:
  order: 2
---

NOW Store 支援 **NewebPay 藍新** 的金流與超商物流。申請前請前往[藍新金流官網](https://www.newebpay.com/)與[藍新物流說明](https://www.newebpay.com/website/Page/content/logistic_step_by_step)確認服務開通。

## 設定金流

1. 在商店後台，前往 **設定** → **金流、物流與發票** → **管理服務串接** → **NewebPay 藍新** → **前往設定**。
2. 在金流區塊依環境填寫 **Merchant ID**、**HashKey** 與 **HashIV**。
3. 開啟 **金流 啟用** → 點選 **儲存設定**。
4. 在 **第一層 · Provider Payment Methods** 勾選合約已開通的付款方式 → 儲存設定。
5. 返回 **金流、物流與發票** → 在 **付款方式** 啟用要提供給顧客的項目並儲存。

- 適用新台幣（TWD）：線上刷卡、ATM 櫃員機轉帳、WebATM、超商代碼、超商條碼、TWQR、Apple Pay 與 LINE Pay（藍新提供的 LINE Pay 與獨立 [LINE Pay 連線](/providers/linepay/)分開設定）。

## 設定物流

1. 在 **NewebPay 藍新** 設定頁的物流區塊，填寫 **Merchant ID**、**HashKey** 與 **HashIV**。
2. 在 **CVS shipping type** 依合約選擇 **CVS B2C (7-ELEVEN only)** 或 **CVS C2C**，開啟 **物流 啟用** 並儲存。
3. 在 **第一層 · Provider Logistics Services** 依下表勾選合約可用的超商 → 儲存設定。
4. 返回供應商清單填寫 **出貨寄件人**，再至 **金流、物流與發票** 啟用[配送方式與運費](/settings/shipping/)。

| 合約類型 | 可選超商 |
| --- | --- |
| **CVS B2C（大宗寄倉）** | 7-ELEVEN（全家與萊爾富不可啟用） |
| **CVS C2C（店到店）** | 7-ELEVEN、全家、萊爾富（依合約） |

:::danger[OK 超商店到店已終止]
藍新已公告終止 OK 超商店到店物流（最後寄件日為 2026 年 6 月 5 日）。即使後台仍列出選項，請**不要**為新訂單啟用（詳見[藍新官方公告](https://www.newebpay.com/info/news/news_detail?post_data=9126db89b1c2d7357cbb46b1bf7503e35cd945591a2d18ae0d373d082884da63)）。
:::

## 確認設定結果

> **範例**：只想開藍新信用卡與 LINE Pay → 第一層只勾選 **線上刷卡 (藍新金流)**、**LINE Pay (藍新金流)**，回到 **付款方式** 啟用這兩項即可。

- 啟用超商取貨後，請從前台結帳確認門市選取與運費正常。排查指南見[設定金流與物流服務串接](/settings/provider-connections/)。
