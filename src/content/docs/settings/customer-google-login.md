---
title: 設定會員 Google 登入
description: 連結你自己的 Google OAuth 用戶端，讓顧客使用 Google 帳號登入或註冊商店會員。
sidebar:
  order: 13
---

你可以讓顧客用 Google 帳號一鍵註冊／登入商店會員。

:::note[商家 Google 登入 ≠ 顧客會員 Google 登入]
這裡設定的是給**顧客前台**使用的 OAuth Client，與你自己登入 NOW Store 後台的 Google 帳號無關。
:::

## 啟用會員 Google 登入

先在 Google Cloud 建立商店專用的 OAuth Client，取得 **Client ID**（結尾為 `.apps.googleusercontent.com`）與 **Client Secret**：

1. 在商店後台，前往 **設定** → **客戶與結帳** → **會員 Google 登入**。
2. 複製畫面提供的完整 **重新導向 URI** 清單。
3. 前往 Google Cloud OAuth 用戶端設定，把**每一個 URI** 加入「已授權的重新導向 URI」。
4. 回到後台填入 **Client ID** 與 **Client Secret**（首次設定必填）。
5. 勾選 **啟用會員 Google 登入** → 點選 **儲存 Google 登入設定**。

- 儲存後，請從**每個公開網域**實際登入測試一次（Secret 已儲存後不會顯示全文，**切勿**公開）。

## 顧客無法使用 Google 登入

| 狀況 | 處理方式 |
| --- | --- |
| **無法儲存憑證** | 檢查 Client ID 格式（`.apps.googleusercontent.com`）與首次是否填寫 Secret。 |
| **Google 拒絕登入或跳不回商店** | 核對 Google Cloud 已允許目前網域與完整的重新導向 URI。 |
| **換網域後無法登入** | 重查 NOW Store 的 URI 清單並同步更新至 Google Cloud。 |

## 既有會員使用 Google 登入

即使 Email 相同，系統也**不會**自動合併會員帳號；既有會員須先登入原帳號再自行綁定 Google（停用前若商店設為「僅限會員結帳」，請確認顧客仍有其他登入方式）。
