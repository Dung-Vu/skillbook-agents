---
slug: google-antigravity-sdk
title: Google Antigravity SDK
command: /google-antigravity-sdk
category: workflow-orchestration
tags:
  - sdk
complexity: intermediate
platforms:
  - universal
  - cursor
  - claude-code
featured: false
description: >-
  Kỹ năng Antigravity hỗ trợ thực hiện công việc liên quan đến google
  antigravity sdk.
oneLiner: Công cụ hỗ trợ Google Antigravity SDK.
sourceUrl: ''
sourceAuthor: antigravity
lastVerified: '2026-06-26'
relatedSkills: []
seoTitle: Google Antigravity SDK - Kỹ năng Antigravity
seoDescription: >-
  Tìm hiểu về công dụng, kịch bản lập trình và cách áp dụng kỹ năng google
  antigravity sdk trong công việc của bạn.
provider: antigravity
---

## 📖 Tại Sao Cần Skill Này?

Giúp lập trình viên thiết kế, triển khai và điều phối hệ thống AI Agents đa nhiệm tự động (Multi-agent systems). Cung cấp phương pháp thiết lập kênh giao tiếp, chia sẻ bộ nhớ (Memory) và ủy quyền tác vụ (Delegation) hiệu quả giữa các Agent con để giải quyết các luồng công việc phức tạp.

## ⚙️ Cách Hoạt Động

Sử dụng các class `Agent`, `Memory`, `Tool` từ Antigravity SDK. Thiết lập cấu hình hệ thống bằng cách đăng ký các công cụ của bên thứ ba (MCP tools), cấu hình bộ nhớ ngữ cảnh ngắn hạn/dài hạn, và thiết kế sơ đồ giao tiếp dạng Graph hoặc Pipeline giữa các Agent con.

## 🚀 Cách Sử Dụng

Áp dụng khi cần xây dựng hệ thống nhiều Agent cộng tác (như Agent viết code và Agent kiểm thử cộng tác), hoặc khi xây dựng các chatbot thông minh có khả năng tự chia nhỏ nhiệm vụ cho các subagents chuyên biệt.

## 💡 Kịch Bản Lập Trình Thực Tế

### Yêu cầu:
> "Tạo 2 agent: một lập trình và một kiểm thử cộng tác với nhau."

### Phản hồi:
> "Tôi sẽ viết mã khởi tạo Agent Lập trình và Agent Kiểm thử, thiết lập kênh giao tiếp trực tiếp giữa hai agent bằng Antigravity SDK:"
```typescript
import { Agent, ConversationGraph } from 'google-antigravity-sdk';

const coder = new Agent({ name: 'Coder', role: 'Software Developer' });
const tester = new Agent({ name: 'Tester', role: 'QA Engineer' });

const graph = new ConversationGraph();
graph.addNode(coder);
graph.addNode(tester);
graph.addEdge(coder, tester, 'Gửi code để test');
graph.addEdge(tester, coder, 'Báo cáo lỗi nếu test fail');
```

## ⚠️ Lưu Ý & Gotchas

- Cần kiểm soát chặt chẽ số lượng tokens giao tiếp giữa các Agent để tránh vượt giới hạn Context Window. Luôn thiết lập điểm dừng (Max Iterations) để tránh vòng lặp suy luận vô tận giữa các Agent con.
