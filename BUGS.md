# Bugs và hạn chế đã biết

- Repo working copy chưa có commit; source là untracked. Bundle có lịch sử/tag nhưng không thể fetch vào `.git` do mount read-only.
- START.cmd dùng `pause` sau server; chưa có STOP/RESTART/HEALTH_CHECK/UPDATE chính thức.
- Rate limit đăng nhập chỉ nằm trong RAM và chưa giới hạn riêng từng tài khoản/IP.
- Không có reset mật khẩu, 2FA, upload bằng chứng, scheduler bền vững, dispute workflow hoặc kiểm tra file.
- Browser UI Windows và đóng gói sạch chưa được nghiệm thu.
- `sqlite3`, Ollama, GitHub CLI không có trong PATH.
