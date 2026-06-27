<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Custom Agent Guidelines

## 🧠 Sequential Thinking (Bắt Buộc)
- **Luôn luôn** sử dụng công cụ `sequentialthinking` cho mọi tin nhắn/yêu cầu từ người dùng trước khi thực hiện hành động hoặc trả lời.
- Sử dụng các bước suy nghĩ để phân tích, lập kế hoạch, phản biện, tự sửa sai (revision) và kiểm tra lại giải pháp.

## 📦 Package Manager & Commands
- Dự án sử dụng **pnpm** làm trình quản lý gói (`pnpm@11.5.1`). Không sử dụng `npm`, `yarn`, hay `bun`.
- Luôn chạy các lệnh thông qua `pnpm` (ví dụ: `pnpm install`, `pnpm run dev`, `pnpm test:e2e`).

## 🛠️ Verification & Testing
- Khi chỉnh sửa hoặc tạo mới các "skills" (kỹ năng của agent), luôn chạy lệnh xác thực:
  ```bash
  pnpm run validate:skills
  ```
- Trước khi hoàn tất bất kỳ thay đổi mã nguồn nào, hãy chạy kiểm thử E2E (Playwright) và Lint để đảm bảo tính toàn vẹn của dự án:
  ```bash
  pnpm run lint
  pnpm test:e2e
  ```

## 💻 Code Style & Standards
- **TypeScript**: Giữ code type-safe tuyệt đối, cấu hình `tsconfig.json` nghiêm ngặt. Tránh sử dụng kiểu dữ liệu `any`.
- **Styling**: Sử dụng các tính năng mới của TailwindCSS v4 và PostCSS v4 được cấu hình trong dự án.
- **Bảo toàn Documentation**: Giữ nguyên tất cả các bình luận (comments), tài liệu (docstrings) hiện tại không liên quan đến thay đổi code, trừ khi có yêu cầu cụ thể từ người dùng.
