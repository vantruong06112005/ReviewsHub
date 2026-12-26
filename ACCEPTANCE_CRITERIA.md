# Acceptance Criteria

- Chạy `START.cmd` trên Windows mở ứng dụng tại `127.0.0.1` mà không cần lệnh thủ công.
- Đăng ký/đăng nhập và mọi API kiểm tra quyền ở server; dữ liệu business được cách ly.
- Admin khóa/mở tài khoản Business/Worker; khóa thu hồi session. User xác minh mật khẩu cũ để đổi mật khẩu và có thể revoke mọi session.
- Người dùng xem được session theo User-Agent/thời gian và thu hồi từng session; Admin dashboard hiển thị số lượng tài khoản/doanh nghiệp/cộng tác viên thật và hướng dẫn khởi tạo Business khi trống.
- Nhận suất cuối đồng thời chỉ một người thành công; hết hạn trả suất; duyệt lặp không cộng thưởng lần hai.
- Wallet sandbox không gửi tiền thật; rút vượt số dư bị từ chối.
- Backup có thể phục hồi SQLite và khởi động lại không mất dữ liệu đã backup.
- AI/Telegram offline không làm dừng luồng khảo sát chính.
- Review công khai yêu cầu đồng ý; nhiệm vụ thưởng không yêu cầu đăng Google review.
- UI tiếng Việt hoạt động trên desktop/mobile; các trạng thái lỗi/loading/empty rõ ràng.
- Mọi mục checklist chỉ được tick sau khi có kiểm thử và kết quả ghi tại TEST_RESULTS.md.
