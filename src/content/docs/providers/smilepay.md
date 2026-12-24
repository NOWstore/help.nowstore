---
title: 串接 SmilePay 速買配
description: 設定速買配金流、超商取貨及黑貓宅配，辨識付款取號與付款完成的差異。
sidebar:
  order: 4
---

NOW Store 支援 **SmilePay 速買配** 的金流與物流。申請說明請見[速買配 FAQ](https://www.smilepay.net/em/FAQ-F-apply.asp)。

## 設定金流

1. 在商店後台，前往 **設定** → **金流、物流與發票** → **管理服務串接** → **SmilePay** → **前往設定**。
2. 在金流區塊依環境填寫 **DCVC**、**RVG2C**、**Verify key** 與 **MID**。
3. 開啟 **金流 啟用** → 點選 **儲存設定**。
4. 在 **第一層 · Provider Payment Methods** 勾選合約已開通的付款方式 → 儲存設定。
5. 返回 **金流、物流與發票** → 在 **付款方式** 啟用要提供給顧客的項目並儲存。

- 適用新台幣（TWD）：線上刷卡、銀聯卡、ATM 虛擬帳號、超商條碼、7-ELEVEN ibon 代碼與全家 FamiPort 代碼。

:::note[取號 ≠ 完成付款]
ATM 虛擬帳號、超商條碼、ibon 與 FamiPort 僅提供繳費代碼給顧客，**不代表**已收款；出貨前請務必在原訂單核對實際付款狀態。
:::

## 設定物流

1. 在 **SmilePay** 設定頁的物流區塊，填寫 **DCVC**、**Verify key** 與 **RVG2C**。
2. 在 **CVS service type** 選擇合約適用的 **CVS B2C** 或 **CVS C2C**。
3. 開啟 **物流 啟用** → 儲存憑證 → 於 **第一層 · Provider Logistics Services** 勾選服務並儲存。
4. 返回供應商清單填寫 **出貨寄件人**，再至 **金流、物流與發票** 啟用[配送方式與運費](/settings/shipping/)。

- 可選服務：7-ELEVEN、全家、黑貓宅配、黑貓冷藏與黑貓冷凍（啟用貨到付款須確認物流合約允許代收）。

## 確認設定結果

> **常見情境**（只用 7-ELEVEN ibon 繳費＋自行配送）：金流勾選 **7-ELEVEN ibon 代碼 (SmilePay)** 並於付款方式啟用，配送改用[一般配送及自行出貨](/settings/shipping/#設定一般配送及自行出貨)即可，不需啟用超商物流。
