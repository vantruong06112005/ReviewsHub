# Test Results

## 2026-12-26 — Windows local audit

- `npm test` trên Node v25.2.1: PASS, 36 yêu cầu HTTP, có `PASS race`, `PASS restart+restore`, `PASS website rating widget`.
- `node.exe test.js` trên Node v24.24.0 đi kèm bản Windows: PASS cùng 36 yêu cầu. Test tạo database trong thư mục tạm riêng.
- Browser Windows: trang thiết lập admin hiển thị; console không có error; ở viewport 360×800, document/body width đều 360px. Không tạo tài khoản; server và thư mục audit tạm đã dừng/xóa.
- Chạy lần đầu trong sandbox bị `EACCES` tới `127.0.0.1:31978`; lần chạy được cấp quyền localhost hoàn tất PASS.
- Test Chromium Windows chưa chạy. Kết quả Chromium 360px trong `results.txt` là báo cáo lịch sử Linux, không tính là kiểm thử Windows.
- Không chạy test tải dài, lỗi đĩa, Ollama hoặc Telegram.
