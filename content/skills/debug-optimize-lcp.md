---
slug: debug-optimize-lcp
title: Tối ưu LCP (Largest Contentful Paint)
command: /debug-optimize-lcp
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
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến tối ưu lcp
  (largest contentful paint).
oneLiner: Công cụ hỗ trợ Tối ưu LCP (Largest Contentful Paint).
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Tối ưu LCP (Largest Contentful Paint) - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng tối ưu lcp
  (largest contentful paint) trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

LCP là chỉ số Core Web Vitals đo lường tốc độ tải phần tử lớn nhất hiển thị trên màn hình. Kỹ năng này giúp lập trình viên xác định chính xác nguyên nhân tải chậm và tối ưu hóa thời gian hiển thị trang web dưới 2.5 giây, nâng cấp đáng kể điểm SEO và trải nghiệm người dùng.

## ⚙️ Cách Hoạt Động

Sử dụng Lighthouse, Chrome DevTools Performance panel để đo lường các giai đoạn LCP (TTFB, Resource Load Delay, Resource Load Duration, Element Render Delay). Áp dụng các giải pháp nén ảnh hiện đại (WebP/AVIF), trì hoãn JS chặn render, tối ưu hóa CSS đường dẫn tới hạn (Critical CSS) và thiết lập tải ưu tiên.

## 🚀 Cách Sử Dụng

Áp dụng trong giai đoạn tối ưu hóa front-end của các dự án Web, đặc biệt khi trang chủ chứa hình ảnh banner lớn (Hero image), video giới thiệu hoặc khối văn bản lớn mất nhiều thời gian để render đầy đủ.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Trang chủ của tôi mất 4 giây để hiển thị hình ảnh chính."

### Phản hồi:
> "Tôi sẽ phân tích luồng tải và tối ưu hóa bằng cách thêm thuộc tính fetchpriority vào ảnh chính và nén ảnh:":"
```html
<!-- Thêm fetchpriority để tải ưu tiên hình ảnh chính LCP -->
<link rel="preload" fetchpriority="high" as="image" href="hero-desktop.webp" type="image/webp">
<img src="hero-desktop.webp" fetchpriority="high" alt="Hero Banner" />
```

## ⚠️ Lưu Ý & Gotchas

- LCP thường bị ảnh hưởng lớn bởi các font chữ tự thiết kế (Custom fonts) gây giật màn hình khi tải (layout shift) hoặc việc hiển thị chậm do thư viện JavaScript render Client-side (như React/Vue chưa tối ưu SSR).
