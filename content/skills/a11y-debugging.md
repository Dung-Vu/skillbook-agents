---
slug: a11y-debugging
title: Kiểm tra khả năng tiếp cận (Accessibility)
command: /a11y-debugging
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến kiểm tra khả năng
  tiếp cận (accessibility).
oneLiner: Công cụ hỗ trợ Kiểm tra khả năng tiếp cận (Accessibility).
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Kiểm tra khả năng tiếp cận (Accessibility) - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng kiểm tra khả
  năng tiếp cận (accessibility) trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giúp kiểm tra, phát hiện và sửa các lỗi về khả năng tiếp cận (Accessibility) trên website theo tiêu chuẩn WCAG. Đảm bảo mọi người dùng bao gồm người khiếm thị sử dụng trình đọc màn hình (Screen readers) hoặc người chỉ dùng bàn phím đều tương tác được với trang web, nâng cao điểm SEO và tính pháp lý.

## ⚙️ Cách Hoạt Động

Sử dụng các công cụ audit tự động như axe-core, Lighthouse a11y, kiểm tra thủ công luồng focus bàn phím (Tab key), cấu trúc thẻ ARIA hợp lệ và độ tương phản màu sắc của văn bản.

## 🚀 Cách Sử Dụng

Sử dụng trong suốt quá trình phát triển UI/UX, đặc biệt là khi thiết kế các form nhập liệu phức tạp, modal popups hoặc thanh điều hướng (Dropdown menus).

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Kiểm tra xem trang đăng ký của tôi đã chuẩn tiếp cận chưa."

### Phản hồi:
> "Tôi sẽ quét trang và bổ sung thẻ label bị thiếu cho ô nhập mật khẩu để trình đọc màn hình nhận diện được:":"
```html
<!-- Sai ngữ cảnh: thiếu label liên kết -->
<input type="password" id="password" />

<!-- Sửa đúng chuẩn a11y -->
<label for="password">Mật khẩu</label>
<input type="password" id="password" aria-required="true" />
```

## ⚠️ Lưu Ý & Gotchas

- Không nên lạm dụng `role="presentation"` hoặc các thẻ ARIA sai ngữ cảnh vì có thể làm trầm trọng thêm trải nghiệm của người dùng sử dụng trình đọc màn hình.
