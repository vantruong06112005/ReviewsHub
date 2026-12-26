# UI/UX

Frontend hiện dùng HTML/CSS/JavaScript thuần trong `public/`, giao diện tiếng Việt. Audit Windows xác nhận trang thiết lập admin và empty state cho campaign/Google Maps; viewport 360×800 không tràn ngang và console sạch. Ứng dụng không tự sinh dữ liệu mẫu. `results.txt` ghi nhận Chromium Linux ở 360px cho admin/business/worker. Các yêu cầu dark/light, sidebar thu gọn, biểu đồ, lọc/phân trang và đầy đủ state chưa được nghiệm thu.

Admin dashboard có tổng số tài khoản, doanh nghiệp, cộng tác viên và yêu cầu rút thử đang chờ; khi chưa có doanh nghiệp, hiển thị lời giải thích và CTA tạo tài khoản Business. Hồ sơ người dùng hiển thị session và cho thu hồi từng session; cần kiểm tra trực tiếp giao diện browser cho các bổ sung này.

Business có nút pause/resume và form sửa title/số lượt/thưởng khi campaign paused, chưa có participant. Nút chỉnh sửa ẩn khi campaign có hoạt động; API cũng kiểm tra điều kiện này.
Worker marketplace ẩn campaign đã đầy với worker chưa tham gia; worker đã nhận vẫn thấy nhiệm vụ của họ.
Worker có thể trả suất đang giữ qua nút xác nhận; API giới hạn thao tác theo chủ lượt đang giữ.
Marketplace có tìm kiếm theo tên và lọc loại khảo sát/website trên danh sách đã được server giới hạn theo tài khoản.
