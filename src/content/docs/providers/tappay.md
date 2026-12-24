---
title: 串接 TapPay
description: 使用 TapPay Partner key、Merchant ID、App ID 與 App key 啟用信用卡付款。
sidebar:
  order: 7
---

NOW Store 支援 **TapPay** 信用卡付款。請先依 [TapPay Portal 官方教學](https://docs.tappaysdk.com/tutorial/zh/portal.html)申請商家與收單服務，並備妥 **Partner key**、**Merchant ID**、**App ID** 與 **App key**。

:::caution[網域與來源 IP 提醒]
- TapPay 應用程式設定必須符合商店的**實際對外網域**（日後更換[主要網域](/settings/domains/)時記得同步更新）。
- 若 TapPay 要求來源 IP，請聯絡 NOW Store 客服取得，**不要**填你個人電腦的 IP。
:::

## 設定金流

1. 在商店後台，前往 **設定** → **金流、物流與發票** → **管理服務串接** → **TapPay** → **前往設定**。
2. 在金流區塊依環境填寫 **Partner key**、**Merchant ID**、**App ID** 與 **App key**。
3. 開啟 **金流 啟用** → 點選 **儲存設定**。
4. 在 **第一層 · Provider Payment Methods** 勾選已開通的項目（一次付清或 3/6/12/24 期分期）→ 儲存設定。
5. 返回 **金流、物流與發票** → 在 **付款方式** 啟用要提供給顧客的項目並儲存（適用新台幣 TWD）。

## 確認設定結果

1. 開啟商店目前對外網域的前台結帳頁，確認 **TapPay 信用卡輸入欄位**能正常載入。
2. 若付款方式有顯示但欄位載入失敗，請核對 **App ID**、**App key**、環境（正式／測試）與 TapPay 後台的網域設定。
3. 若顧客已送出付款但結果待確認，先查原訂單狀態，**不要**叫顧客重新刷卡。
