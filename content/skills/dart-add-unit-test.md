---
slug: dart-add-unit-test
title: Viết Unit Test trong Dart
command: /dart-add-unit-test
category: mobile-development
tags:
  - app-development
  - android
complexity: starter
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến viết unit test
  trong dart.
oneLiner: Công cụ hỗ trợ Viết Unit Test trong Dart.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Viết Unit Test trong Dart - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng viết unit
  test trong dart trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Bảo vệ các hàm xử lý logic nghiệp vụ quan trọng không bị thay đổi hành vi ngoài ý muốn khi lập trình viên cập nhật code mới.

## ⚙️ Cách Hoạt Động

Thiết lập cấu trúc thư mục test chuẩn, sử dụng `package:test` để viết các nhóm kiểm thử và chạy xác thực các giá trị đầu ra.

## 🚀 Cách Sử Dụng

Áp dụng cho mọi hàm tính toán toán học, lọc dữ liệu hoặc định dạng văn bản thuần túy không chứa giao diện.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Viết unit test kiểm tra hàm định dạng tiền tệ formatCurrency."

### Phản hồi:
> "Tôi sẽ tạo file `test/format_currency_test.dart` và viết các trường hợp kiểm thử:
```dart
test('formatCurrency returns dot-separated values', () {
  expect(formatCurrency(1000), '1.000');
});
```"

## ⚠️ Lưu Ý & Gotchas

- Tệp kiểm thử phải nằm trong thư mục `test/` và tên file phải kết thúc bằng hậu tố `_test.dart`.
