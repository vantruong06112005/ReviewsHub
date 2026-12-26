# API hiện tại

Endpoint chung: `POST /api/:op`, JSON cùng origin `http://127.0.0.1:<PORT>`, session cookie HttpOnly `rh`.

Các operation trong source: `me`, `register`, `login`, `logout`, `list`, `backup`, `ai`, `create`, `claim`, `submit`, `approve`, `reject`, `withdraw`, `pay`, `deny`, `plan`, `place`, `remove`. Authorization được kiểm tra server side theo role. Đây là mô tả implementation hiện tại, không phải API contract ổn định; cần bổ sung schema/error contract và test cho từng thay đổi.
