# Test Plan

1. `npm test`: API/auth/RBAC, rate-limit theo username, account lock/unlock, password change/session revoke, cách ly business, cạnh tranh nhận suất, duyệt/ledger, rút tiền, QR, backup/restore/restart.
2. Browser: các vai trò, luồng gửi/duyệt, viewport desktop/tablet/mobile, reload và trạng thái lỗi.
3. Regression/security: session, rate-limit, input validation, quyền sở hữu, backup an toàn, dịch vụ AI offline.
4. Vận hành: START/STOP/RESTART, cổng bận, dữ liệu giữ nguyên, backup/restore trên bản sao.
5. Tải/chaos và tích hợp bên ngoài chỉ thực hiện khi có test harness phù hợp.

Không ghi PASS cho ca chưa chạy. Dữ liệu test phải tách khỏi `data/` của người dùng.
