# Database

SQLite file `data/hub.db` (đường dẫn đổi qua `RH_DATA`). Schema hiện có: `users`, `sessions`, `jobs`, `answers`, `ledger`, `places`, `logs`. Khóa UNIQUE trên `(job,worker)` và `ledger.ref` hỗ trợ chống tham gia/ghi thưởng trùng. Backup dùng `VACUUM INTO`; `restore.js` tạo bản `before-restore` trước khi thay thế.

Không commit database thật. Cần migration có phiên bản trước khi thay schema; hiện tại schema được tạo bằng `CREATE TABLE IF NOT EXISTS` khi khởi động.
