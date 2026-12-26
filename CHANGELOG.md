# Changelog

## Chưa phát hành

- Bổ sung START/STOP/RESTART/HEALTH_CHECK/BACKUP wrappers; PID ownership và check cổng để không dừng ứng dụng khác.
- Thêm offline backup với SQLite integrity check; UPDATE.cmd từ chối an toàn khi chưa có gói nâng cấp đã xác minh.
- Bổ sung empty state cho chiến dịch, Google Maps và ví; không sinh dữ liệu mẫu.
- Thêm quản lý session theo thiết bị (User-Agent/thời gian), thu hồi từng session và tổng quan tài khoản/doanh nghiệp/CTV trên Admin dashboard.
- Business có thể tạm dừng/mở lại chiến dịch; paused jobs bị ẩn khỏi worker và server từ chối claim.
- Business có thể sửa nội dung/số lượt/thưởng sau khi pause nếu chưa có worker tham gia; server từ chối sửa campaign đã có hoạt động.
- Worker marketplace ẩn campaign đủ suất với người chưa tham gia và vẫn giữ nhiệm vụ đã nhận để worker tiếp tục xử lý.
- Worker có thể trả lượt đang giữ chưa gửi; chỉ chính người giữ lượt được trả để mở lại suất.
- Marketplace có tìm kiếm theo tên và lọc survey/web.
- Sửa nhận diện thời điểm process trong PID marker để chạy ổn định theo locale Windows.
- Giới hạn 5 lần đăng nhập sai/phút theo username thay vì chặn chung toàn app; thêm regression tests.
- Thêm trạng thái khóa tài khoản lưu SQLite; Admin khóa/mở Business/Worker và thu hồi session khi khóa.
- Thêm đổi mật khẩu có xác minh mật khẩu cũ, Argon2id hash và thu hồi mọi session; UI đưa user về màn hình đăng nhập.
- Thêm đăng xuất khỏi tất cả thiết bị từ Hồ sơ.

## 0.2.0 — baseline hiện có

Node/Express/SQLite local, đăng ký/đăng nhập và role, campaign/claim/submit/approve, ledger mô phỏng, QR Maps, website rating/widget, Ollama tùy chọn, Telegram tùy chọn, backup/restore.

## Audit 2026-12-26

Thêm tài liệu quản lý dự án và ghi nhận kiểm thử Windows/local.
