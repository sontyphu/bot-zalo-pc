# Trang học Bot Zalo PC

Trang học cài bot Zalo trả lời bằng AI trên máy Windows. Học viên cài bằng Claude Code hoặc Codex. AI trả lời tin nhắn là Codex hoặc Claude Code, gọi qua cầu nối trong thư mục `cau-noi/`. Gemini (Antigravity) và Cursor không dùng được, vì cầu nối không chuyển được ảnh sang hai AI này.

Tên gọi trên trang: Zalo Quản Lý (Zalo của chủ, ra lệnh cho bot), Zalo Bot (tài khoản Zalo làm trợ lý), trợ lý, bộ não.

## Các tệp chính

- Trang học 6 trang, mỗi mục menu một trang: `index.html` (Khái niệm), `cai-dat/` (Bài 1 · Cài đặt), `file-goc/` (Bài 2 · Cài đặt bộ não cho bot), `nap-du-lieu/` (Bài 3), `dung-tro-ly/` (Bài 4), `van-hanh/` (Bài 5). Sửa menu thì sửa đủ cả 6 tệp `index.html`. Link cũ dạng `#bai-3` được `assets/app.js` chuyển sang trang mới.
- `cai-dat.md` - lệnh cài cho AI ở Bài 1 (cài bot, nối Zalo Bot, đăng ký Zalo Quản Lý bằng `/id`), gồm cả các mục dùng sau khi cài (chat riêng, nhóm, sao lưu, chuyển máy, lỗi). Học viên chỉ gửi đường link tệp này cho AI.
- `thu-that.md` - danh sách thử trợ lý trên Zalo thật và máy Windows mới trước khi coi một bản sửa là xong. Bổ sung dòng mới mỗi lần sửa bot hoặc gặp tình huống mới.
- `goc-bot-zalo.md` - file GỐC của bộ não bot (bot trả lời khách hoặc nội bộ, khác bộ não thứ 2 cá nhân), dùng ở Bài 2. Học viên gửi câu lệnh riêng của Bài 2 cho AI. AI lưu file thành `AGENTS.md` ngay trong thư mục `bot-zalo`, hỏi 5 câu (trợ lý là ai, làm việc với ai, xưng hô, khi không có câu trả lời, khi cần người thật) rồi dựng bộ não. Sau khi cài chỉ còn luật: hồ sơ trợ lý và luật ghi thông tin vào bộ não.

Bộ chạy bot nằm ở `downloads/bot-zalo-pc-codex-48-6.zip`, phiên bản `0.1.0-pc-codex.preview.48.6`.

## Cấu trúc trên máy học viên

Thư mục `bot-zalo` là bộ não, có một tệp luật `AGENTS.md`. Chương trình bot, cầu nối, phiên Zalo, lịch sử chat, `tien-do.md`, `kiem-tra.md` nằm trong `.he-thong`. Bot không đọc thư mục hay tệp có tên bắt đầu bằng dấu chấm, nên trợ lý không đọc được `.he-thong`. Lúc cài, AI hỏi chỗ đặt thư mục (mặc định `%USERPROFILE%\bot-zalo`, chọn chỗ khác bằng cửa sổ chọn thư mục `cong-cu/chon-thu-muc.ps1`, mã SHA256 ghi trong `cai-dat.md` Bước 1), ghi đường dẫn vào sổ `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt` và tạo lối tắt trên màn hình. Cài bot xong là hết Bài 1: trợ lý chưa trả lời tin nhắn vì chưa có bộ não. Bộ não cài ở Bài 2 bằng câu lệnh riêng `Đọc https://sontyphu.github.io/bot-zalo-pc/goc-bot-zalo.md rồi cài bộ não cho trợ lý Zalo của tôi.` Về sau AI mở ở đâu cũng tìm thư mục bot theo sổ.

## Đổi bộ chạy

Thay tệp zip thì sửa cùng lúc 3 chỗ trong `cai-dat.md`, Bước 3: địa chỉ tải, mã SHA256 và số phiên bản. Lệch một chỗ thì học viên bị chặn ở bước tải. Mỗi bản dùng một tên zip mới, để máy chủ không trả tệp cũ lệch mã.

Phần đọc ảnh và tệp: `cong-cu/cai-bo-doc.ps1` đặt Python riêng vào `.he-thong/python`, bot dùng bản này trước. Đổi phiên bản gói thì sửa địa chỉ, mã SHA256 và `$phienBan` trong tệp đó, rồi sửa mã SHA256 của chính tệp đó trong `cai-dat.md` Bước 4. Sửa `cau-noi/cau-noi.mjs` thì sửa mã ở Bước 5.

## Đưa trang lên GitHub Pages

Repo [sontyphu/bot-zalo-pc](https://github.com/sontyphu/bot-zalo-pc), Settings, Pages, Deploy from a branch, main, /(root). Sau khi đẩy, mở `https://sontyphu.github.io/bot-zalo-pc/cai-dat.md` để kiểm tệp đã lên.
