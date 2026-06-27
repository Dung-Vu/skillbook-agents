---
slug: troubleshooting
title: Gỡ lỗi kết nối DevTools
command: /troubleshooting
category: tool-integration
tags:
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến gỡ lỗi kết nối
  devtools.
oneLiner: Công cụ hỗ trợ Gỡ lỗi kết nối DevTools.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Gỡ lỗi kết nối DevTools - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng gỡ lỗi kết
  nối devtools trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giải quyết nhanh các sự cố kết nối, lỗi cổng mạng, hoặc lỗi treo trình duyệt khi chạy các công cụ tự động hóa UI và kiểm thử Chrome DevTools Protocol (CDP). Đảm bảo quy trình CI/CD và chạy test tự động diễn ra thông suốt không bị gián đoạn do lỗi môi trường.

## ⚙️ Cách Hoạt Động

Quét và phát hiện các tiến trình Chrome/DevTools bị treo chạy ngầm chiếm dụng cổng 9222. Cấu hình đúng các cờ khởi động Chrome headless (như `--no-sandbox`, `--disable-dev-shm-usage`, `--remote-debugging-port`), và giải phóng cổng mạng bằng lệnh shell.

## 🚀 Cách Sử Dụng

Sử dụng ngay lập tức khi chạy các script kiểm thử tự động (Playwright, Puppeteer) bị báo lỗi mất kết nối cổng mạng ('Connection refused' hoặc 'Chrome failed to start').

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Agent báo lỗi không thể kết nối tới trình duyệt Chrome."

### Phản hồi:
> "Tôi sẽ kiểm tra cổng 9222 và giải phóng tiến trình Chrome bị treo:":"
```bash
# Tìm tiến trình đang dùng cổng 9222
lsof -i :9222
# Tắt sạch các tiến trình Chrome bị treo
killall -9 "Google Chrome"
killall -9 chromium
```

## ⚠️ Lưu Ý & Gotchas

- Chạy Chrome Headless trên môi trường Docker/CI thường yêu cầu bổ sung cờ `--disable-dev-shm-usage` để tránh lỗi cạn bộ nhớ chia sẻ (/dev/shm) khiến trình duyệt crash đột ngột.
