---
slug: flutter-apply-architecture-best-practices
title: Kiến trúc ứng dụng Flutter chuẩn
command: /flutter-apply-architecture-best-practices
category: mobile-development
tags:
  - architecture
  - app-development
  - android
complexity: advanced
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến kiến trúc ứng
  dụng flutter chuẩn.
oneLiner: Công cụ hỗ trợ Kiến trúc ứng dụng Flutter chuẩn.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Kiến trúc ứng dụng Flutter chuẩn - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng kiến trúc
  ứng dụng flutter chuẩn trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giúp mã nguồn dự án dễ đọc, dễ bảo trì, dễ viết test và có thể mở rộng quy mô đội ngũ phát triển mà không bị chồng chéo code.

## ⚙️ Cách Hoạt Động

Tổ chức dự án theo mô hình phân lớp rõ ràng: Lớp giao diện (UI Layer), Lớp xử lý trạng thái (Business Logic) và Lớp dữ liệu (Data Layer).

## 🚀 Cách Sử Dụng

Áp dụng ngay từ bước khởi tạo dự án Flutter để tránh việc viết toàn bộ code vào một file chính duy nhất.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Hãy tổ chức cấu trúc thư mục cho tính năng đăng nhập."

### Phản hồi:
> "Tôi sẽ chia mã nguồn thành các thư mục: UI (`login_page.dart`), Business Logic (`login_cubit.dart`) và Data (`auth_repository.dart`)."

## ⚠️ Lưu Ý & Gotchas

- Không để lớp giao diện (UI) truy cập hoặc gọi trực tiếp API mạng, mọi kết nối phải đi qua lớp Repository trung gian.
