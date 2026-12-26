# CHECKLIST — Trạng thái implementation

Cập nhật 2026-12-26. Tick chỉ có nghĩa đã triển khai và kiểm tra theo `TEST_RESULTS.md`.

## Phase 0 — Audit
- [x] Source ReviewHub 0.2 hiện có, không cần dựng lại.
- [x] Kiểm tra README, results, checklist, bundle và Git refs.
- [x] Kiểm tra môi trường Windows, Node/npm/Git; kiểm tra tìm ZIP.
- [x] Chạy API suite trên Node hệ thống 25.2.1 và Node đóng gói 24.24.0.
- [x] Khôi phục và xác minh refs bundle dưới `refs/remotes/bundle/*` và các tag.
- [ ] Nối ancestry lịch sử bundle vào `main` (main hiện là root commit riêng; cần thống nhất hướng tích hợp trước khi tạo merge commit).
- [x] Browser Windows mở trang thiết lập admin; console sạch và viewport 360px không tràn ngang.

## Module 01 — Authentication
- [x] Đăng ký, đăng nhập, đăng xuất cơ bản.
- [x] RBAC cơ bản, khóa tạm username sau 5 lần đăng nhập sai/phút; tài khoản khác vẫn đăng nhập được.
- [x] Admin khóa/mở khóa Business/Worker; khóa thu hồi session, không thể tự khóa Admin.
- [x] Đổi mật khẩu sau khi xác minh mật khẩu hiện tại; mọi session cũ bị thu hồi.
- [x] Đăng xuất khỏi tất cả thiết bị; kiểm tra nhiều session cùng bị thu hồi.
- [x] Xem và thu hồi từng session theo User-Agent/thời gian; không lưu IP.
- [ ] Quên/khôi phục mật khẩu, 2FA, cập nhật hồ sơ cá nhân.

## Module 02 — Admin Dashboard
- [x] Tổng số tài khoản, doanh nghiệp, cộng tác viên và yêu cầu rút thử; hướng dẫn tạo Business khi hệ thống trống.
- [ ] KPI tài chính thực, biểu đồ thời gian, hàng chờ, health/config tổng thể.
- [x] Nhật ký cơ bản và thao tác backup.

## Module 03 — Business
- [x] Tạo chiến dịch khảo sát và cô lập dữ liệu doanh nghiệp.
- [x] Sửa nội dung/số lượt/thưởng khi campaign đã pause và chưa có người tham gia.
- [x] Tạm dừng/mở lại chiến dịch; worker không thể nhận chiến dịch đang dừng.
- [x] Danh sách địa điểm và giới hạn theo gói cơ bản.
- [ ] Nhiều chi nhánh, ngân sách, nhân viên, tạm dừng/sửa chiến dịch, báo cáo.

## Module 04 — Worker
- [x] Nhận suất, giữ 15 phút, trả suất đang giữ, gửi phản hồi, lịch sử số dư cơ bản.
- [ ] Upload bằng chứng, điểm uy tín/cấp độ, khiếu nại, mã giới thiệu.

## Module 05 — Marketplace
- [x] Survey/web rating cơ bản, giới hạn suất, chống nhận trùng suất cuối.
- [x] Worker chỉ thấy campaign còn suất hoặc campaign mình đã nhận; campaign đủ suất ẩn khỏi worker khác.
- [x] Tìm kiếm campaign theo tên và lọc loại campaign trong tập dữ liệu được phân quyền.
- [ ] Tìm kiếm/lọc, phân phối tự động, đóng chiến dịch, tranh chấp.

## Module 06 — Google Maps
- [x] Lưu URL Maps và tạo QR.
- [ ] Google Business Profile OAuth/API, số liệu đánh giá, phản hồi/AI.

## Module 07 — Website Review
- [x] Rating 1–5, đồng ý nội dung công khai, widget HTML cơ bản.
- [ ] Xác minh đơn hàng, upload ảnh/video, bình luận và trang doanh nghiệp.

## Module 08 — Wallet & Finance
- [x] Ledger mô phỏng, thưởng duyệt, rút thử, chặn vượt số dư.
- [ ] Ví doanh nghiệp/giữ tiền, đối soát, hoàn tiền, VietQR, xuất Excel.
- [x] Chế độ mặc định sandbox; chưa có thanh toán thật.

## Module 09 — AI Local
- [x] Tích hợp Ollama tùy chọn; API lỗi mềm nếu offline.
- [ ] Kiểm tra model/GPU thực tế, phân tích/phân loại/dịch/chatbot và settings.

## Module 10 — Automation
- [x] Thu hồi suất/session hết hạn trong process; backup theo lịch 24h.
- [ ] Scheduler bền vững, retry/queue, lịch sử và bật tắt từng job.

## Module 11 — Telegram
- [x] Thông báo cơ bản khi cấu hình biến môi trường.
- [ ] Health check, cấu hình an toàn từ UI, retry và các loại cảnh báo.

## Module 12 — Anti-Fraud
- [x] Chặn body trùng và tham gia trùng chiến dịch.
- [ ] Scoring, hạn mức ngày, hạn chế tài khoản, bằng chứng trùng và appeal.

## Module 13 — SaaS
- [x] Tên gói và giới hạn địa điểm cơ bản.
- [ ] Giá, gia hạn, trial, coupon, feature gate đầy đủ và white-label.

## Module 14 — System Settings
- [x] Backup/restore và log cơ bản.
- [ ] 2FA/settings, health check, quản lý phiên bản, update/rollback.

## Vận hành Windows
- [x] START.cmd chạy server nền; kiểm tra cổng và không dừng process khác.
- [x] STOP.cmd, RESTART.cmd, HEALTH_CHECK.cmd chạy với PID ownership marker; test lifecycle trên port tạm.
- [x] BACKUP.cmd tạo snapshot offline và xác nhận integrity; chặn khi server đang hoạt động.
- [x] Test cổng bận: START từ chối và process chiếm cổng vẫn chạy.
- [x] INSTALL.cmd gọi bộ cài hiện có; cài trực tiếp chưa chạy lại.
- [x] RESTORE.cmd có sẵn; test restore trên database tạm PASS.
- [ ] UPDATE.cmd thực hiện nâng cấp/rollback (hiện chủ động báo chưa hỗ trợ, không sửa file).
- [ ] Test cài sạch, browser tự mở từ START.cmd, lỗi đĩa và chạy dài ngày.

## Phát hành
- [ ] Docker Compose/VPS, test toàn diện độc lập, tag/release và GitHub sync.
- [ ] Nối ancestry bundle vào `main`; xem DECISIONS.md. Không tạo merge commit tự động.

## UI/UX
- [x] Hiển thị empty state tiếng Việt cho chiến dịch, địa điểm Maps và ví khi chưa có dữ liệu.
- [x] Không tạo dữ liệu mẫu giả; dashboard số liệu phản ánh dữ liệu hiện có.
- [x] Kiểm tra empty state ở viewport 360px, không tràn ngang.
- [x] Nút Admin khóa/mở khóa tài khoản đã xác nhận qua UI; test account được tạo trong TEMP.
- [ ] Dark/light mode, sidebar thu gọn, charts và bảng lọc/phân trang.
