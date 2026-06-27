---
slug: firebase-firestore
title: Cơ sở dữ liệu NoSQL Firestore
command: /firebase-firestore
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến cơ sở dữ liệu
  nosql firestore.
oneLiner: Công cụ hỗ trợ Cơ sở dữ liệu NoSQL Firestore.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Cơ sở dữ liệu NoSQL Firestore - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng cơ sở dữ
  liệu nosql firestore trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Lưu trữ dữ liệu ứng dụng dưới dạng tài liệu linh hoạt, hỗ trợ tự động đồng bộ hóa thời gian thực trên mọi thiết bị.

## ⚙️ Cách Hoạt Động

Tổ chức dữ liệu theo mô hình Collection-Document, thiết lập truy vấn chỉ mục và kết nối SDK client-side trực tiếp.

## 🚀 Cách Sử Dụng

Sử dụng cho các ứng dụng cần cập nhật thông tin liên tục tức thì như ứng dụng chat, bảng tin mạng xã hội hoặc cộng tác nhóm.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Lưu tài liệu vào collection users trong Firestore."

### Phản hồi:
> "Tôi sẽ lưu dữ liệu người dùng mới vào Firestore:
```javascript
await addDoc(collection(db, 'users'), { name: 'Alice', age: 25 });
```"

## ⚠️ Lưu Ý & Gotchas

- Tránh cấu hình các câu lệnh truy vấn phức tạp không có chỉ mục vì sẽ làm chậm thời gian phản hồi và tăng chi phí.
