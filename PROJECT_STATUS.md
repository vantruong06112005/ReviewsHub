# Trạng thái ReviewHub

Ngày audit: 2026-12-26. Phiên bản source: 0.2.0 (`v0.2-local` trong bundle).

## Hiện trạng

- Có source Node.js/Express, SQLite qua `node:sqlite`, frontend tĩnh, QR bằng `qrcode` và bộ test API.
- `node.exe test.js` trên Node 24.24.0 chạy thành công: 100 API requests và PASS legacy schema migration, gồm lockout, Admin lock/unlock có persistence, đổi mật khẩu/revoke-all và revoke từng session, sửa/pause/resume campaign, ẩn campaign đủ suất, trả suất có kiểm tra chủ sở hữu, concurrency cuối suất, backup/restore/restart. Marketplace thêm tìm kiếm/lọc phía client trên tập dữ liệu đã phân quyền.
- Windows lifecycle scripts mới: START/STOP/RESTART/HEALTH_CHECK/BACKUP đã chạy trên thư mục dữ liệu tạm; test cổng bận xác nhận script không dừng process khác. `UPDATE.cmd` hiện chỉ báo chưa hỗ trợ cập nhật.
- UI hiển thị trạng thái trống bằng tiếng Việt cho campaign/Maps/wallet; không thêm dữ liệu giả. Browser smoke test và API regression đã chạy sau thay đổi.
- Admin dashboard hiển thị số tài khoản/doanh nghiệp/cộng tác viên và yêu cầu rút thử; có hướng dẫn tạo Business khi hệ thống chưa có doanh nghiệp. Báo cáo lợi nhuận, công nợ, biểu đồ và cấu hình hệ thống chưa có.
- Business có thể tạm dừng/mở lại campaign; regression xác nhận worker không nhìn thấy và không claim được job paused, quyền sở hữu được kiểm tra ở server.
- Business chỉ sửa được campaign paused chưa có người tham gia; regression xác nhận dữ liệu sửa, quyền sở hữu và từ chối sửa sau khi worker đã claim.
- Brute-force lockout nằm trong RAM và reset khi restart; Admin lock/unlock được lưu trong SQLite. Quên mật khẩu và 2FA còn thiếu. Danh sách/thu hồi session theo User-Agent và thời gian đã triển khai, API regression PASS.
- Đã mở app trên trình duyệt trong lượt audit Windows: trang thiết lập admin tải được, không thấy console error, viewport 360px không tràn ngang. Chưa tạo tài khoản/ghi dữ liệu trong smoke check.
- Node.js 25.2.1, npm 11.6.2, Git 2.46.0. `sqlite3`, Ollama và `gh` không có trong PATH. SQLite được nhúng qua Node.
- `ReviewHub.bundle` đã được xác minh và nạp vào refs `bundle/main`, `bundle/release/local-02` cùng tags `baseline`, `v0.1-preview`, `v0.2-local`.
- Working `main` và `origin/main` hiện ở `7fc69af` (`reviews hub`), một root commit không có parent; lịch sử bundle kết thúc ở `b64f2de` và chưa được nối ancestry vào `main`.
- GitHub remote là `https://github.com/vantruong06112005/ReviewsHub.git`; người dùng xác nhận đã push `main`. Working tree sạch tại thời điểm kiểm tra trước cập nhật tài liệu này.
- Không tìm thấy ZIP trong Downloads; bundle có sẵn trong thư mục dự án.

## Ranh giới môi trường

Fetch vào `main` đang checkout bị Git từ chối. Các refs bundle được khôi phục an toàn trong namespace `refs/remotes/bundle/*` và tags, không checkout hoặc sửa source. Người dùng tự commit/push `7fc69af`; agent không tạo commit hay push. Test cần localhost; lần đầu bị sandbox chặn, lần chạy được cấp quyền đã PASS.

## Còn thiếu

Chưa triển khai các module SaaS đầy đủ. Các tính năng lớn như 2FA, khôi phục mật khẩu, nhiều chi nhánh, upload file, tự động hóa bền vững, Google Business Profile OAuth, thanh toán thật, anti-fraud nâng cao và cập nhật/rollback chưa có. Không được xem là hoàn tất dựa trên checklist cũ.
