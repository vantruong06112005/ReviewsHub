# Trạng thái ReviewHub

Ngày audit: 2026-12-26. Phiên bản source: 0.2.0 (`v0.2-local` trong bundle).

## Hiện trạng

- Có source Node.js/Express, SQLite qua `node:sqlite`, frontend tĩnh, QR bằng `qrcode` và bộ test API.
- `npm test` chạy trên Windows thành công sau khi được cấp quyền localhost: 36 API assertions, concurrency cuối suất, backup/restore/restart đều PASS.
- Đã mở app trên trình duyệt trong lượt audit Windows: trang thiết lập admin tải được, không thấy console error, viewport 360px không tràn ngang. Chưa tạo tài khoản/ghi dữ liệu trong smoke check.
- Node.js 25.2.1, npm 11.6.2, Git 2.46.0. `sqlite3`, Ollama và `gh` không có trong PATH. SQLite được nhúng qua Node.
- `ReviewHub.bundle` có refs `main`, `release/local-02`, các tags `baseline`, `v0.1-preview`, `v0.2-local`. Git working copy hiện không có commit và file source đang untracked.
- GitHub remote là `https://github.com/vantruong06112005/ReviewsHub.git`; chưa xác minh đăng nhập/đồng bộ.
- Không tìm thấy ZIP trong Downloads; bundle có sẵn trong thư mục dự án.

## Ranh giới môi trường

Sandbox cho phép đọc nhưng mount `E:\ReviewHub\.git` chỉ đọc; fetch vào `.git/FETCH_HEAD` bị từ chối. Không thay đổi history hoặc tạo commit trong lượt này. Test cần localhost; lần đầu bị sandbox chặn, lần chạy được cấp quyền đã PASS.

## Còn thiếu

Chưa triển khai các module SaaS đầy đủ. Các tính năng lớn như 2FA, khôi phục mật khẩu, nhiều chi nhánh, upload file, tự động hóa bền vững, Google Business Profile OAuth, thanh toán thật, anti-fraud nâng cao và quản trị cập nhật chưa có. Không được xem là hoàn tất dựa trên checklist cũ.
