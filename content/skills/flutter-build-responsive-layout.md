---
slug: flutter-build-responsive-layout
title: Thiết kế UI Responsive Flutter
command: /flutter-build-responsive-layout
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến thiết kế ui
  responsive flutter.
oneLiner: Công cụ hỗ trợ Thiết kế UI Responsive Flutter.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Thiết kế UI Responsive Flutter - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng thiết kế ui
  responsive flutter trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Đảm bảo giao diện ứng dụng hiển thị đẹp mắt, cân đối trên mọi kích thước màn hình từ điện thoại nhỏ đến máy tính bảng và màn hình desktop.

## ⚙️ Cách Hoạt Động

Sử dụng các widget bố cục linh hoạt như LayoutBuilder, MediaQuery, AspectRatio, Expanded và Flexible để điều chỉnh kích thước động.

## 🚀 Cách Sử Dụng

Sử dụng khi phát hành ứng dụng chạy trên đa nền tảng (Android, iOS, Web, Desktop) từ một nguồn mã duy nhất.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Làm bố cục 2 cột trên tablet và 1 cột trên mobile."

### Phản hồi:
> "Tôi sẽ bọc bố cục bằng `LayoutBuilder` và kiểm tra constraints:
```dart
LayoutBuilder(builder: (context, constraints) {
  if (constraints.maxWidth > 600) return Row(children: [...]);
  return Column(children: [...]);
})
```"

## ⚠️ Lưu Ý & Gotchas

- Hạn chế sử dụng kích thước pixel cứng, hãy ưu tiên các tỷ lệ phần trăm hoặc bố cục co giãn.
