# Database

SQLite file `data/hub.db` (đường dẫn đổi qua `RH_DATA`). Schema hiện có: `users`, `sessions`, `jobs`, `answers`, `ledger`, `places`, `logs`. `users.locked` là migration bổ sung idempotent; Admin lock/unlock tài khoản Business/Worker và khóa sẽ thu hồi session. Bảng `sessions` có `sid` opaco, `created`, `agent` để người dùng quản lý phiên riêng; các cột được bổ sung idempotent và phiên cũ được gán `sid` khi nâng cấp. Bảng `jobs.status` được migrate mặc định `active`; Business chủ sở hữu có thể chuyển giữa `active`/`paused`, trạng thái paused chặn claim mới. Khóa UNIQUE trên `(job,worker)` và `ledger.ref` hỗ trợ chống tham gia/ghi thưởng trùng. Backup dùng `VACUUM INTO`; `restore.js` tạo bản `before-restore` trước khi thay thế.

Không commit database thật. Cần migration có phiên bản trước khi thay schema; hiện tại schema được tạo bằng `CREATE TABLE IF NOT EXISTS` khi khởi động.
