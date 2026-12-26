# Bugs và hạn chế đã biết

- UPDATE.cmd chưa triển khai; hiện từ chối thay đổi file. Cài sạch và browser auto-open qua START.cmd chưa được kiểm chứng.
- Dashboard chưa có biểu đồ, dark/light mode, sidebar thu gọn, bảng tìm kiếm/lọc/phân trang hoặc thống kê đầy đủ theo kỳ.
- Brute-force lockout riêng theo username reset khi restart; tài khoản admin không thể khóa và chưa có 2FA/recovery.
- Chưa có quên mật khẩu/khôi phục, 2FA, upload bằng chứng, scheduler bền vững hoặc dispute workflow.
- Cài sạch Windows và browser auto-open qua START.cmd chưa được nghiệm thu.
- `sqlite3`, Ollama, GitHub CLI không có trong PATH.
