# Handover

Trạng thái tại 2026-12-26: source 0.2.0 hiện có; `npm test` trên Windows PASS (36 API assertions). Đọc PROJECT_STATUS.md và TEST_RESULTS.md trước khi tiếp tục.

Blocker: `.git` mount chỉ đọc nên bundle chưa được fetch vào working repo; source đang untracked. Không tạo commit hoặc repo mới để né policy. Test localhost yêu cầu quyền thực thi vượt sandbox và đã được cấp cho lần test vừa rồi.

Tiếp theo: xác nhận UI Windows, hoàn thiện bộ script vận hành không phá dữ liệu, sau đó sửa theo từng module. Ollama/gh/sqlite3 CLI không có trong PATH; SQLite runtime vẫn có qua `node:sqlite`.
