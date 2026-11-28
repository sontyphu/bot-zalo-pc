# Trang học Bot Zalo PC

Trang học cài bot Zalo trả lời bằng AI trên máy Windows. Học viên dùng AI nào cũng cài được (Claude Code, Codex, Antigravity, Cursor). Bộ não trả lời dùng được Codex trực tiếp, hoặc Claude Code, Antigravity, Cursor qua cầu nối trong thư mục `cau-noi/`.

## Các tệp chính

- Trang học 6 trang, mỗi mục menu một trang: `index.html` (lộ trình), `cai-dat/` (Bài 1), `file-goc/` (Bài 2), `nap-du-lieu/` (Bài 3), `dung-tro-ly/` (Bài 4), `van-hanh/` (Bài 5). Sửa menu thì sửa đủ cả 6 tệp `index.html`. Link cũ dạng `#bai-3` được `assets/app.js` chuyển sang trang mới.
- `cai-dat.md` - lệnh cài cho AI, gồm cả các mục dùng sau khi cài (chat riêng, nhóm, sao lưu, chuyển máy, lỗi). Học viên chỉ gửi đường link tệp này cho AI.
- `goc-bot-zalo.md` - file GỐC của bộ não bot (bot trả lời khách hoặc nội bộ, khác bộ não thứ 2 cá nhân). AI lưu thành `AGENTS.md` ngay trong thư mục `bot-zalo`, hỏi 5 câu (trợ lý là ai, làm việc với ai, xưng hô, khi không có câu trả lời, khi cần người thật) rồi dựng bộ não. Sau khi cài chỉ còn luật: hồ sơ trợ lý và luật ghi thông tin vào bộ não.

Bộ chạy bot nằm ở `downloads/bot-zalo-pc-codex-quyen-thanh-vien.zip`, phiên bản `0.1.0-pc-codex.preview.48`.

## Cấu trúc trên máy học viên

Thư mục `bot-zalo` là bộ não, có một tệp luật `AGENTS.md`. Chương trình bot, cầu nối, phiên Zalo, lịch sử chat, `tien-do.md`, `kiem-tra.md` nằm trong `.he-thong`. Bot không đọc thư mục hay tệp có tên bắt đầu bằng dấu chấm, nên trợ lý không đọc được `.he-thong`. Lúc cài, AI hỏi chỗ đặt thư mục (mặc định `%USERPROFILE%\bot-zalo`, chọn chỗ khác bằng cửa sổ chọn thư mục `cong-cu/chon-thu-muc.ps1`, mã SHA256 ghi trong `cai-dat.md` Bước 1), ghi đường dẫn vào sổ `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt` và tạo lối tắt trên màn hình. Cài bot xong AI chạy tiếp file GỐC trong cùng cuộc trò chuyện. Về sau AI mở ở đâu cũng tìm thư mục bot theo sổ.
oi-cai.txt` và tạo lối tắt trên màn hình. Cài bot xong AI chạy tiếp file GỐC trong cùng cuộc trò chuyện. Về sau AI mở ở đâu cũng tìm thư mục bot theo sổ.
oi-cai.txt` và tạo lối tắt trên màn hình. Cài bot xong AI chạy tiếp file GỐC trong cùng cuộc trò chuyện. Về sau AI mở ở đâu cũng tìm thư mục bot theo sổ.

## Đổi bộ chạy

Thay tệp zip thì sửa cùng lúc 3 chỗ trong `cai-dat.md`, Bước 3: địa chỉ tải, mã SHA256 và số phiên bản. Lệch một chỗ thì học viên bị chặn ở bước tải.

## Đưa trang lên GitHub Pages

Repo [sontyphu/bot-zalo-pc](https://github.com/sontyphu/bot-zalo-pc), Settings, Pages, Deploy from a branch, main, /(root). Sau khi đẩy, mở `https://sontyphu.github.io/bot-zalo-pc/cai-dat.md` để kiểm tệp đã lên.
