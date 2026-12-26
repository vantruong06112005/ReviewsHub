# Backup và Restore

Server tạo snapshot SQLite lúc khởi động, mỗi 24 giờ và qua thao tác admin backup. Snapshot lưu trong `RH_DATA`. `RESTORE.cmd` yêu cầu dừng server và xác nhận; `restore.js` kiểm tra database và tạo bản `before-restore`.

Chỉ restore snapshot đã kiểm tra, giữ một bản sao ngoài thư mục data. Restore làm mất giao dịch phát sinh sau thời điểm backup. Bộ test xác nhận restore và login lại trên database test tạm.
