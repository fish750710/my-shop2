## 功能開發
- 1.熱重載 ❌
- 2.redis  https://upstash.com 之後使用線上免費
- 3.權限管理
- 4.全域 error 處理 ✅
- 5.全域 資料驗證 ✅
- 6.全域 response格式 ✅
- 7.middleware ✅
- 8.API 文件 http://localhost:3002/api-docs ✅
- 9.分頁功能 ✅
- 10.登入註冊 JWT ✅

## 建資料流程 =>
- 1.super-admin 建立店家 (測試帳號: superAdmin@example.com Aa123456)
- 2.產稱邀請碼 => 建立店家 admin 管理帳號 (測試帳號: admin@example.com Aa123456)
- 3.admin 建立類別、規格選項、商品依序建立



## Project setup

```bash
$ pnpm install
```

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```



| 表名        | 說明                 | 前台使用 | 後台使用 | 實作
| ----------- | -------------------- | -------- | -------- |
| `User`      | 使用者資料（會員）   | ✅       | ✅       | ✅ 
| `Product`   | 商品資料             | ✅       | ✅       | ✅ 
| `Category`  | 商品分類             | ✅       | ✅       | ✅ 
| `Order`     | 訂單主檔             | ✅       | ✅       | ✅ 
| `OrderItem` | 訂單內含商品（細項） | ✅       | ✅       | ✅ 
| `CartItem`  | 購物車內容（暫存）   | ✅       | ❌       | ✅
| `Review`    | 商品評論             | ✅       | ✅       |
| `AdminUser` | 後台管理員帳號       | ❌       | ✅       | ✅ 
| `Banner`    | 首頁輪播或公告       | ✅       | ✅       | ✅ 


網店 實體店

庫存管理
供應商

網站設置 結帳需登入 
基本資料
送貨、付款設定

網站設計 
網站目錄 
網站分頁
網站版型選擇(可改顏色)


model Review {
id Int @id @default(autoincrement())
user User @relation(fields: [userId], references: [id])
userId Int
product Product @relation(fields: [productId], references: [id])
productId Int
rating Int
comment String
createdAt DateTime @default(now())
}

