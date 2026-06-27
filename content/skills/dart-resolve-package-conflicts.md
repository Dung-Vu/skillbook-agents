---
slug: dart-resolve-package-conflicts
title: Gỡ lỗi xung đột thư viện Dart
command: /dart-resolve-package-conflicts
category: mobile-development
tags:
  - app-development
  - android
complexity: intermediate
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến gỡ lỗi xung đột
  thư viện dart.
oneLiner: Công cụ hỗ trợ Gỡ lỗi xung đột thư viện Dart.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Gỡ lỗi xung đột thư viện Dart - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng gỡ lỗi xung
  đột thư viện dart trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giải quyết nhanh các lỗi xung đột phiên bản phụ thuộc (dependency conflict) khi chạy lệnh `pub get` khiến dự án không thể khởi động.

## ⚙️ Cách Hoạt Động

Phân tích cây phụ thuộc, xác định thư viện gây xung đột phiên bản và áp dụng ghi đè hoặc nâng cấp gói phù hợp.

## 🚀 Cách Sử Dụng

Sử dụng ngay khi lệnh `pub get` trả về lỗi không thể tìm thấy phiên bản thư viện thỏa dụng chung.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Giải quyết lỗi xung đột thư viện http trong file pubspec.yaml."

### Phản hồi:
> "Tôi sẽ kiểm tra cây phụ thuộc và tạm thời dùng `dependency_overrides` trong file `pubspec.yaml` để giải quyết:
```yaml
dependency_overrides:
  http: ^1.2.0
```"

## ⚠️ Lưu Ý & Gotchas

- Sử dụng `dependency_overrides` chỉ là giải pháp tạm thời, tốt nhất nên cập nhật các gói liên quan lên phiên bản mới nhất.
