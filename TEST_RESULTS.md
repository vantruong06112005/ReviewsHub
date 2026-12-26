# Test Results

## 2026-12-26 — Windows local audit

- `npm test` trên Node v25.2.1: PASS, 36 yêu cầu HTTP, có `PASS race`, `PASS restart+restore`, `PASS website rating widget`.
- `node.exe test.js` trên Node v24.24.0 đi kèm bản Windows: PASS 100 yêu cầu sau khi thêm lockout, Admin lock/unlock, đổi mật khẩu, revoke-all/revoke-session, sửa/pause/resume campaign và release held task. Test tạo database trong thư mục tạm riêng.
- Migration test: server khởi động từ schema cũ, tự thêm `users.locked`, session metadata và `jobs.status`; kiểm thử xác nhận session cũ vẫn được giữ và campaign cũ mặc định active.
- Browser Windows: trang thiết lập admin hiển thị; console không có error; ở viewport 360×800, document/body width đều 360px. Không tạo tài khoản; server và thư mục audit tạm đã dừng/xóa.
- Windows scripts: START/HEALTH_CHECK/RESTART/STOP/BACKUP PASS trên hai thư mục SQLite test trong TEMP, cổng 31979/31980. Backup khi server chạy bị từ chối. Listener giả chiếm cổng 31981 không bị dừng khi START từ chối khởi động.
- Sau khi sửa marker PID sang Windows FILETIME, chu trình start/health/restart/health/stop trên port 31983 PASS. Đây là lỗi định dạng ngày giờ theo locale khi đọc marker; đã sửa và retest.
- Empty state UI: tạo admin test trong SQLite TEMP, xác nhận dashboard hiển thị rõ chưa có chiến dịch và tab Maps hiển thị chưa có địa điểm; console không lỗi. Không tạo dữ liệu nghiệp vụ giả. Test account/database đã dừng/xóa.
- Empty state ở viewport 360×800: `innerWidth=360`, `documentElement.scrollWidth=345`; không tràn ngang.
- Admin UI khóa/mở khóa Business: nút xác nhận, trạng thái và nút đối ứng cập nhật đúng; test dùng SQLite TEMP và đã dọn account/database.
- Password UI: form đổi mật khẩu đưa về login, mật khẩu mới đăng nhập được; test SQLite TEMP đã dọn.
- Session UI: “Đăng xuất khỏi tất cả thiết bị” đưa về login; test account/database TEMP đã dọn.
- Per-session regression: tạo hai phiên cùng tài khoản, xem danh sách, thu hồi phiên khác rồi thu hồi phiên hiện tại; phiên bị thu hồi bị từ chối ở request kế tiếp.
- Campaign regression: Business chủ sở hữu pause/resume thành công; tài khoản khác không sửa được; Worker không thấy và API từ chối claim job paused.
- Campaign edit regression: chỉ sửa campaign paused chưa có participant; title/reward/capacity được cập nhật. API từ chối sửa từ tài khoản khác và từ chối sau khi worker đã nhận.
- Worker marketplace regression: campaign đủ suất ẩn khỏi Worker khác nhưng vẫn hiện với Worker đã claim để tiếp tục xử lý.
- Release regression: Worker khác không trả được held task; chủ task trả suất thành công, suất được nhận lại và giữ lại đúng trạng thái để nộp.
- Admin dashboard mới có số lượng tài khoản và CTA tạo Business khi chưa có doanh nghiệp; syntax check PASS. Chưa xác minh trực quan thay đổi này vì Chrome đang thu nhỏ.
- Lock account được lưu trong SQLite qua server restart; regression xác nhận user vẫn bị chặn cho tới khi Admin mở khóa.
- Các process và database test trên TEMP đã được dừng/xóa. Chưa test INSTALL.cmd cài sạch, UPDATE/rollback hoặc START auto-open browser end-to-end.
- Chạy lần đầu trong sandbox bị `EACCES` tới `127.0.0.1:31978`; lần chạy được cấp quyền localhost hoàn tất PASS.
- Kết quả Chromium 360px trong `results.txt` là báo cáo lịch sử Linux; browser smoke test Windows được ghi riêng ở trên.
- Không chạy test tải dài, lỗi đĩa, Ollama hoặc Telegram.
