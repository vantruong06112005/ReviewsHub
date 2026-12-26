# ReviewHub 0.2 • Windows x64
## Chạy lần đầu
1. Giải nén trọn gói vào thư mục riêng, ví dụ Downloads\ReviewHub-02. Chạy INSTALL.cmd để cài vào E:\ReviewHub\local-0.2. Không giải nén vào chính thư mục đích. Có thể chạy trực tiếp START.cmd tại thư mục vừa giải nén.
2. START.cmd kiểm tra cổng 3000 và chạy server nền tại http://127.0.0.1:3000. Nếu cổng bận, script báo lỗi và không dừng ứng dụng khác. Dùng HEALTH_CHECK.cmd để kiểm tra trạng thái.
3. Tạo ngay tài khoản đầu tiên trên máy riêng. Tài khoản đầu tiên là quản trị viên. Tên gồm chữ Latin, số, dấu chấm, gạch dưới hoặc gạch ngang. Dùng mật khẩu riêng ít nhất 10 ký tự. Chưa có chức năng quên mật khẩu.
4. Đăng xuất → Đăng ký tài khoản → Doanh nghiệp → tạo khảo sát. Đăng xuất và đăng ký Cộng tác viên → nhận việc → gửi phản hồi trong 15 phút. Đăng nhập quản trị để duyệt. Bấm Làm mới để đồng bộ khi dùng nhiều hồ sơ trình duyệt.
5. Dùng STOP.cmd để dừng, RESTART.cmd để khởi động lại. BACKUP.cmd tạo snapshot khi server đã dừng. RESTORE.cmd yêu cầu server dừng. Lần sau chạy START.cmd trong thư mục đã cài. Tệp ReviewHub.html là bản thử nghiệm cũ độc lập, dữ liệu cũ không tự chuyển.

## Vận hành
- Chỉ dùng dữ liệu thử. Không mở cổng ra Internet. Số tiền, yêu cầu rút và gói dịch vụ đều mô phỏng. Một tài khoản chỉ tham gia một lần cho mỗi chiến dịch, kể cả sau khi bị từ chối. Nếu bỏ quá hạn trước khi gửi thì có thể nhận lại.
- Góp ý website có thể xuất thành HTML tĩnh khi người viết chọn đồng ý và quản trị duyệt. Kiểm tra quyền và nội dung trước khi tự đưa lên website. Chưa xác minh đơn hàng. QR chỉ mã hóa đường dẫn Google Maps do doanh nghiệp nhập.
- Tóm tắt tùy chọn cần Ollama trên 127.0.0.1:11434 với qwen3:4b hoặc biến RH_MODEL. Chỉ gửi tối đa 30 phản hồi được duyệt, cắt ở 8.000 ký tự. Không cần AI để chạy khảo sát.
- Telegram mặc định tắt. Khi tự đặt RH_BOT và RH_CHAT trong môi trường tiến trình, máy chủ gửi thông báo chung lúc nộp bài hoặc yêu cầu rút thử. Không lưu token vào mã. Chưa có hàng đợi gửi lại.
- Sao lưu trong data khi khởi động lại, sau mỗi 24 giờ chạy hoặc Quản trị → Nhật ký → Sao lưu SQLite. Tự quản dung lượng. Giữ một bản sao riêng an toàn, tệp chứa thông tin đăng nhập đã băm, phiên và nội dung. Báo cáo JSON không thay thế sao lưu.
- Dừng máy chủ trước khi chạy RESTORE.cmd. Nhập tên snapshot-...db, xác nhận thay thế. Mã phục hồi kiểm tra SQLite, giữ before-restore-...db và xóa phiên trong bản phục hồi. Đăng nhập lại và kiểm tra số dư. Dữ liệu sau thời điểm sao lưu không xuất hiện trong bản khôi phục.
- Để quay lại 0.1, dừng 0.2 và mở bản HTML cũ tại đường dẫn và hồ sơ trình duyệt cũ. Để lấy mã nguồn chạy git clone ReviewHub.bundle recovered rồi git -C recovered switch --detach v0.2-local. Không đưa data lên GitHub.

## Kiểm thử
Dùng Node 24.22.3 trên Linux, npm ci rồi npm test. Kiểm thử giao diện bằng python browser.py với Playwright và /usr/bin/chromium. Chi tiết trong results.txt. Gói Windows có Node.js 24.24.0 x64 từ nodejs.org, SHA256 của node.exe là 48d1892809ac34d21aed7b21b3fbf6d6a4273b34a6637215e02f2d8fcefcb38e. Cảnh báo thử nghiệm node:sqlite có thể xuất hiện.
