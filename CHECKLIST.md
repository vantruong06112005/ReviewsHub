# CHECKLIST — Trạng thái implementation

Cập nhật 2026-12-26. Tick chỉ có nghĩa đã triển khai và kiểm tra theo `TEST_RESULTS.md`.

## Phase 0 — Audit
- [x] Source ReviewHub 0.2 hiện có, không cần dựng lại.
- [x] Kiểm tra README, results, checklist, bundle và Git refs.
- [x] Kiểm tra môi trường Windows, Node/npm/Git; kiểm tra tìm ZIP.
- [x] Chạy API suite trên Node hệ thống 25.2.1 và Node đóng gói 24.24.0.
- [ ] Khôi phục refs bundle vào working repo (sandbox mount `.git` chỉ đọc).
- [x] Browser Windows mở trang thiết lập admin; console sạch và viewport 360px không tràn ngang.

## Module 01 — Authentication
- [x] Đăng ký, đăng nhập, đăng xuất cơ bản.
- [x] RBAC cơ bản, giới hạn đăng nhập trong process.
- [ ] Quên/khôi phục mật khẩu, đổi mật khẩu, quản lý phiên, 2FA, khóa/mở khóa, hồ sơ.

## Module 02 — Admin Dashboard
- [ ] KPI tài chính thực, biểu đồ thời gian, hàng chờ, health/config tổng thể.
- [x] Nhật ký cơ bản và thao tác backup.

## Module 03 — Business
- [x] Tạo chiến dịch khảo sát và cô lập dữ liệu doanh nghiệp.
- [x] Danh sách địa điểm và giới hạn theo gói cơ bản.
- [ ] Nhiều chi nhánh, ngân sách, nhân viên, tạm dừng/sửa chiến dịch, báo cáo.

## Module 04 — Worker
- [x] Nhận suất, giữ 15 phút, gửi phản hồi, lịch sử số dư cơ bản.
- [ ] Upload bằng chứng, điểm uy tín/cấp độ, khiếu nại, mã giới thiệu.

## Module 05 — Marketplace
- [x] Survey/web rating cơ bản, giới hạn suất, chống nhận trùng suất cuối.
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
- [x] START.cmd và INSTALL_E.cmd có sẵn; Node kèm theo.
- [x] RESTORE.cmd có sẵn; test restore trên database tạm PASS.
- [ ] INSTALL.cmd, STOP.cmd, RESTART.cmd, BACKUP.cmd, UPDATE.cmd, HEALTH_CHECK.cmd.
- [ ] Test cài sạch, cổng bận, browser tự mở và chạy dài ngày.

## Phát hành
- [ ] Docker Compose/VPS, test toàn diện độc lập, tag/release và GitHub sync.
- [ ] Không có commit trong working repo hiện tại; xem PROJECT_STATUS.md.
