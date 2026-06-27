---
slug: chrome-extensions
title: Phát triển Chrome Extension
command: /chrome-extensions
category: code-engineering
tags:
  - chrome
  - coding
  - typescript
complexity: intermediate
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến phát triển chrome
  extension.
oneLiner: Công cụ hỗ trợ Phát triển Chrome Extension.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Phát triển Chrome Extension - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng phát triển
  chrome extension trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Xây dựng các tiện ích mở rộng mạnh mẽ chạy trên trình duyệt Chrome nhằm tùy biến giao diện trang web, chặn quảng cáo, tự động hóa thao tác hoặc tích hợp trực tiếp các công cụ tiện ích vào UI của trình duyệt theo tiêu chuẩn Manifest V3 mới nhất.

## ⚙️ Cách Hoạt Động

Thiết lập cấu trúc Extension chuẩn Manifest V3. Viết `content_scripts` để can thiệp DOM trang web, `service_worker` chạy ngầm để xử lý sự kiện trình duyệt và `action` để tạo popup giao diện tương tác với người dùng.

## 🚀 Cách Sử Dụng

Sử dụng khi bạn muốn xây dựng các công cụ hỗ trợ năng suất cá nhân, tích hợp trợ lý AI trực tiếp vào bên cạnh trang web đang đọc, hoặc cào dữ liệu tự động ngay khi đang duyệt web.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Khởi tạo file manifest.json chuẩn V3 cho Chrome Extension."

### Phản hồi:
> "Tôi sẽ tạo file cấu hình Manifest V3 cơ bản cho extension:":"
```json
{
  "manifest_version": 3,
  "name": "My AI Extension",
  "version": "1.0",
  "action": {
    "default_popup": "popup.html"
  },
  "permissions": ["activeTab", "scripting"]
}
```

## ⚠️ Lưu Ý & Gotchas

- Manifest V3 cấm hoàn toàn việc nạp mã từ bên ngoài (External code). Mọi logic xử lý phải được đóng gói sẵn trong Extension. Cần quản lý vòng đời ngắn của Service Worker (Service worker lifecycle) vì nó sẽ tự tắt sau một thời gian không hoạt động.
