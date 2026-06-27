---
slug: chrome-devtools
title: Tự động hóa Chrome DevTools
command: /chrome-devtools
category: tool-integration
tags:
  - chrome
  - tools
  - integration
  - mcp
complexity: intermediate
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến tự động hóa
  chrome devtools.
oneLiner: Công cụ hỗ trợ Tự động hóa Chrome DevTools.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Tự động hóa Chrome DevTools - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng tự động hóa
  chrome devtools trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giúp lập trình viên viết kịch bản tương tác web, thu thập dữ liệu tự động, chụp ảnh giao diện và kiểm thử luồng người dùng (User flows) trực tiếp trên nhân trình duyệt Chromium thông qua giao thức Chrome DevTools Protocol (CDP).

## ⚙️ Cách Hoạt Động

Gửi lệnh JSON-RPC tương tác trực tiếp tới API của Chromium. Điều khiển hành vi gõ bàn phím, click chuột, cuộn trang, theo dõi lưu lượng mạng (Network traffic) và giả lập thiết bị di động.

## 🚀 Cách Sử Dụng

Sử dụng cho các tác vụ viết bot cào dữ liệu (Web scraping) từ các trang web Single Page App (SPA) phức tạp, chụp ảnh màn hình giao diện để đối chiếu thiết kế, hoặc kiểm thử tự động các chức năng tương tác trên UI.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Hãy chụp ảnh màn hình trang giỏ hàng sau khi click thêm sản phẩm."

### Phản hồi:
> "Tôi sẽ viết kịch bản Puppeteer để click mua hàng và chụp ảnh màn hình:":"
```javascript
const browser = await puppeteer.launch();
const page = await browser.newPage();
await page.goto('https://example.com/products');
await page.click('#add-to-cart-btn');
await page.waitForSelector('.cart-updated-toast');
await page.screenshot({ path: 'cart_screenshot.png' });
await browser.close();
```

## ⚠️ Lưu Ý & Gotchas

- Cần xử lý khéo léo thời gian chờ đợi (waiting selectors) để tránh việc tương tác với các phần tử DOM chưa được tải xong, dẫn đến lỗi treo kịch bản (Timeout).
