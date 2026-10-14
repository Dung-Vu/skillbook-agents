# Shadcn Project Path Configuration & Guide

Dự án này sử dụng cấu trúc thư mục dạng `src/` layout kết hợp với **Tailwind CSS v4**, **TypeScript** và **Shadcn UI**. 

## 1. Cấu hình Đường dẫn Mặc định (Default Paths)

Trong dự án này, các đường dẫn mặc định cho components và styles được định nghĩa tại file cấu hình `components.json` ở root:
- **Components Path**: `src/components` (components dùng chung được lưu tại `src/components/ui`)
- **Styles Path**: `src/app/globals.css` (Tailwind CSS imports)
- **Tailwind Config Path**: Tự động nhận diện cấu hình Tailwind v4 mới nhất qua CSS imports.

---

## 2. Tại sao thư mục `src/components/ui` lại quan trọng (Thay vì `/components/ui` ở Root)?

Nếu đường dẫn mặc định của components không phải là `/components/ui` ở thư mục gốc mà nằm trong `src/components/ui`, việc hiểu và tạo đúng thư mục này là cực kỳ quan trọng vì các lý do sau:

### a) Đồng bộ hóa với Shadcn CLI
Khi bạn chạy lệnh thêm component của shadcn:
```bash
npx shadcn@latest add [component-name]
```
CLI sẽ đọc file `components.json` để xác định vị trí tải code về. Nếu thư mục cấu hình trong `components.json` không tồn tại hoặc bị chỉ định sai lệch so với cấu trúc thực tế, CLI sẽ tự động tạo ra một thư mục mới ở root (ví dụ `/components/ui` ở root), dẫn đến việc trùng lặp components và phá hỏng cấu trúc tổ chức mã nguồn sạch sẽ của dự án.

### b) Đảm bảo độ chính xác của TypeScript Paths Mapping
Trong `tsconfig.json`, chúng ta cấu hình alias để viết code ngắn gọn:
```json
"paths": {
  "@/*": ["./src/*"]
}
```
Mọi import trong dự án đều dùng tiền tố `@/components/ui/display-cards`. Nếu components bị tải về thư mục `/components/ui` ở root ngoài `src/`, trình biên dịch TypeScript và Next.js sẽ không thể nhận diện được đường dẫn và báo lỗi biên dịch ngay lập tức (`Module not found`).

### c) Tách biệt Cấu hình Hệ thống và Mã nguồn Logic
Sử dụng `src/components/ui` giúp tách biệt hoàn toàn mã nguồn lập trình khỏi các file cấu hình nằm ở thư mục gốc (như `.gitignore`, `package.json`, `tsconfig.json`, `components.json`, `next.config.ts`). Điều này giữ cho dự án luôn gọn gàng và dễ bảo trì.

---

## 3. Cách Thiết lập Shadcn UI từ đầu (Nếu Cần Thiết)

Nếu bạn bắt đầu một dự án mới và muốn cấu hình đúng chuẩn giống dự án này, hãy chạy các bước sau:

1. **Khởi tạo cấu trúc dự án Next.js**:
   ```bash
   npx create-next-app@latest my-app --typescript --tailwind --src-dir --app
   ```
2. **Khởi chạy Shadcn CLI**:
   ```bash
   npx shadcn@latest init
   ```
   *Khi CLI hỏi cấu hình, hãy chọn:*
   - Dùng `src/` directory: **Yes**
   - Import alias cho components: **@/components**
   - Import alias cho utils: **@/lib/utils**
