# Architecture

Ứng dụng hiện tại là một Node.js process dùng Express 5, SQLite đồng bộ qua `node:sqlite`, frontend HTML/CSS/JavaScript tĩnh trong `public/`, cùng thư viện `qrcode`. Mặc định bind `127.0.0.1:3000`; `RH_DATA` chỉ định thư mục dữ liệu và `PORT` đổi cổng.

API hiện gom thao tác ở `POST /api/:op`; server kiểm tra origin, session và role trước truy vấn. SQLite là nguồn dữ liệu chính. Không đổi framework hoặc database trong phase audit. Rủi ro và hướng nâng cấp phải được ghi DECISIONS.md trước khi thay đổi lớn.
