# Security

- Localhost binding mặc định; không mở ra Internet.
- Session token ngẫu nhiên được lưu dạng SHA-256 trong SQLite; cookie HttpOnly, SameSite strict.
- Mật khẩu hiện hash Argon2id bằng API crypto của Node. Cần xác minh tương thích runtime mục tiêu và thêm kiểm thử chính sách mật khẩu.
- Có giới hạn đăng nhập trong bộ nhớ tiến trình; reset khi restart và dùng chung giữa các tiến trình chưa được hỗ trợ.
- API kiểm tra Origin/Content-Type cho request không phải GET. Cần rà soát CSRF, host validation, response headers và giới hạn payload.
- Không có quên mật khẩu/2FA. Không đưa bí mật hoặc database vào Git.
- Ollama local tùy chọn; Telegram chỉ gửi nếu biến môi trường được cấu hình.
