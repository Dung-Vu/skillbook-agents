---
slug: dart-generate-test-mocks
title: Giả lập kiểm thử Dart (Mockito)
command: /dart-generate-test-mocks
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến giả lập kiểm thử
  dart (mockito).
oneLiner: Công cụ hỗ trợ Giả lập kiểm thử Dart (Mockito).
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Giả lập kiểm thử Dart (Mockito) - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng giả lập kiểm
  thử dart (mockito) trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giúp cô lập mã nguồn cần kiểm thử bằng cách giả lập các hành vi của cơ sở dữ liệu hoặc API mạng bên ngoài, giúp test chạy nhanh và ổn định.

## ⚙️ Cách Hoạt Động

Sử dụng package `mockito` kết hợp với annotation `@GenerateMocks` và chạy build_runner để tạo tự động các lớp Mock.

## 🚀 Cách Sử Dụng

Sử dụng khi viết Unit Test cho các class dịch vụ có phụ thuộc vào mạng internet hoặc bộ nhớ vật lý thiết bị.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Tạo class giả lập cho HttpClient để viết test cho UserService."

### Phản hồi:
> "Tôi sẽ khai báo annotation `@GenerateMocks([http.Client])` và chạy build_runner để tạo tự động file mock cho bạn:
```bash
dart run build_runner build
```"

## ⚠️ Lưu Ý & Gotchas

- Lớp giả lập được sinh ra tự động trong file `.mocks.dart`, cần import đúng file này để viết test.
