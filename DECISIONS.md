# Decisions

## D-001 Giữ nguyên kiến trúc hiện tại

Ngày 2026-12-26: tiếp tục Node.js + Express + SQLite + frontend tĩnh cho audit và ổn định local. Chưa có đề xuất đổi framework/database.

## D-002 Localhost và sandbox mặc định

Ứng dụng tiếp tục bind localhost; wallet/withdrawal mô phỏng. Chưa bật thanh toán thật hoặc truy cập công khai.

## D-003 Git history

Bundle history được nạp vào refs `bundle/*` và tags, không checkout nhánh để tránh ghi đè source. `main` hiện là root commit riêng `7fc69af`, không phải descendant của bundle `b64f2de`. Không tự tạo merge commit; chủ repo quyết định cách nối hai lịch sử.
