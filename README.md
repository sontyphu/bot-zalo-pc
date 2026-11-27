# Trang học Bot Zalo PC

Trang học cài bot Zalo trả lời bằng AI trên máy Windows. Học viên dùng AI nào cũng cài được (Claude Code, Codex, Antigravity, Cursor). Bộ não trả lời dùng được Codex trực tiếp, hoặc Claude Code, Antigravity, Cursor qua cầu nối trong thư mục `cau-noi/`.

## Ba tệp chính

- `index.html` - trang học 5 bài: cài đặt trong một câu lệnh, cài trợ lý bằng file GỐC, nạp dữ liệu cho trợ lý, dùng trợ lý trong chat riêng và nhóm, lưu ý khi vận hành.
- `cai-dat.md` - lệnh cài cho AI, gồm cả các mục dùng sau khi cài (chat riêng, nhóm, sao lưu, chuyển máy, lỗi). Học viên chỉ gửi đường link tệp này cho AI.
- `goc-bot-zalo.md` - file GỐC của bộ não bot (bot trả lời khách hoặc nội bộ, khác bộ não thứ 2 cá nhân). AI hỏi 5 câu (trợ lý là ai, làm việc với ai, xưng hô, khi không có câu trả lời, khi cần người thật) rồi dựng `bot-zalo/bo-nao`. Phần nạp dữ liệu và 10 câu thử nằm ngay trong file, chạy ở Bài 3.

Bộ chạy bot nằm ở `downloads/bot-zalo-pc-codex-quyen-thanh-vien.zip`, phiên bản `0.1.0-pc-codex.preview.48`.

## Đổi bộ chạy

Thay tệp zip thì sửa cùng lúc 3 chỗ trong `cai-dat.md`, Bước 3: địa chỉ tải, mã SHA256 và số phiên bản. Lệch một chỗ thì học viên bị chặn ở bước tải.

## Đưa trang lên GitHub Pages

Repo [unicorereal/bot-zalo-pc](https://github.com/unicorereal/bot-zalo-pc), Settings, Pages, Deploy from a branch, main, /(root). Sau khi đẩy, mở `https://unicorereal.github.io/bot-zalo-pc/cai-dat.md` để kiểm tệp đã lên.
