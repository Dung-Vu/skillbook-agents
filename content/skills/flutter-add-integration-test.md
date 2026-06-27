---
slug: flutter-add-integration-test
title: Viết kiểm thử tích hợp Flutter
command: /flutter-add-integration-test
category: mobile-development
tags:
  - integration
  - app-development
  - android
complexity: advanced
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến viết kiểm thử
  tích hợp flutter.
oneLiner: Công cụ hỗ trợ Viết kiểm thử tích hợp Flutter.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Viết kiểm thử tích hợp Flutter - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng viết kiểm
  thử tích hợp flutter trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Kiểm tra toàn bộ luồng hoạt động của ứng dụng trên thiết bị thực tế để đảm bảo hệ thống chạy mượt mà.

## ⚙️ Cách Hoạt Động

Sử dụng thư viện `integration_test` để viết kịch bản mô phỏng hành vi vuốt chạm, nhập liệu thật và kiểm tra các thay đổi trên màn hình.

## 🚀 Cách Sử Dụng

Sử dụng trước khi xuất bản ứng dụng lên App Store hoặc Google Play để đảm bảo không có lỗi hệ thống nghiêm trọng.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Viết integration test mô phỏng mở app nhập email rồi click Đăng nhập."

### Phản hồi:
> "Tôi sẽ viết kịch bản test tích hợp mô phỏng nhập thông tin và bấm nút đăng nhập thực tế:
```dart
await tester.enterText(find.byKey(Key('email')), 'test@mail.com');
await tester.tap(find.byKey(Key('login_btn')));
```"

## ⚠️ Lưu Ý & Gotchas

- Integration test chạy thực tế trên thiết bị vật lý hoặc máy ảo nên thời gian thực thi sẽ lâu hơn đáng kể so với unit test thông thường.
