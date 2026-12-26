# Decisions

## D-001 Giữ nguyên kiến trúc hiện tại

Ngày 2026-12-26: tiếp tục Node.js + Express + SQLite + frontend tĩnh cho audit và ổn định local. Chưa có đề xuất đổi framework/database.

## D-002 Localhost và sandbox mặc định

Ứng dụng tiếp tục bind localhost; wallet/withdrawal mô phỏng. Chưa bật thanh toán thật hoặc truy cập công khai.

## D-003 Git history

Bundle có refs cũ nhưng `.git` đang được mount chỉ đọc. Không tạo repo mới hoặc ghi đè history trong lượt audit.
