# Security

- Localhost binding mặc định; không mở ra Internet.
- Session token ngẫu nhiên được lưu dạng SHA-256 trong SQLite; cookie HttpOnly, SameSite strict.
- Mật khẩu hiện hash Argon2id bằng API crypto của Node. Cần xác minh tương thích runtime mục tiêu và thêm kiểm thử chính sách mật khẩu.
- Sau 5 lần đăng nhập sai trong 60 giây, chỉ username đó bị chặn đến khi cửa sổ 60 giây trôi qua; đăng nhập đúng xóa lịch sử thất bại. Bộ đếm nằm trong RAM và reset khi server restart.
- Admin có thể khóa/mở khóa tài khoản Business/Worker. Khóa được lưu trong SQLite và thu hồi các session hiện tại; không thể tự khóa hoặc khóa tài khoản Admin.
- Người dùng đổi mật khẩu bằng cách xác minh mật khẩu hiện tại; mật khẩu mới hash Argon2id và mọi session bị thu hồi.
- Người dùng có thể xem phiên đăng nhập theo User-Agent và thời gian tạo/hết hạn, rồi thu hồi từng phiên hoặc tất cả phiên. Không lưu địa chỉ IP.
- Đăng ký có quota tối đa 25 request/phút trong process. Brute-force limiter chưa lưu qua restart và chưa chia theo IP/multi-process.
- API kiểm tra Origin/Content-Type cho request không phải GET. Cần rà soát CSRF, host validation, response headers và giới hạn payload.
- Chưa có quên mật khẩu/2FA. Không đưa bí mật hoặc database vào Git.
- Ollama local tùy chọn; Telegram chỉ gửi nếu biến môi trường được cấu hình.
