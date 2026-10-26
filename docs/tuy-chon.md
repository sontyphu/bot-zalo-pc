# Các phần dùng khi cần

## Kết quả
Ảnh, tệp, tiếng, video, nhóm, nhắc việc và tự mở cùng máy làm sau khi nhắn chữ đã ổn.

## Hướng dẫn người học
1. Nói AI bạn muốn dùng phần nào. AI kiểm công cụ và cho thử một dữ liệu mẫu; chưa cài đủ thì nói rõ phần còn thiếu.
2. Video được đọc theo hình mẫu và lời nhận dạng, không phải mọi khung hình; âm thanh có thể nhận sai. Tệp tối đa 300 MB không có nghĩa mọi định dạng đều đọc được.
3. Tự mở cùng Windows chỉ bật khi bạn chọn, sau khi bot đăng nhập và hỏi đáp đã ổn. Máy tắt hoặc ngủ thì bot vẫn không chạy.

## Câu gửi AI hoặc câu thử
```text
Đọc tiến độ, tôi muốn dùng thêm: [ghi phần cần dùng]. Kiểm bộ hiện có hỗ trợ gì, chuẩn bị phần cần thiết và đưa tôi đúng một bài thử cụ thể. Chưa đổi quyền hoặc bật cùng Windows nếu tôi chưa chọn.
```

## Dấu hiệu đạt
Chỉ phần đã thử mới được ghi đạt. Các phần chưa dùng không làm bạn phải cài lại toàn bộ bot.

## AI thực hiện
Ảnh/Office/PDF/link: đọc source module và công cụ cóthật; cầnPython/FFmpeg/Whisper/PyMuPDF thì kiểm tại máy, không tự tải môhình lớn mà chưa báo chủ dunglượng. Voice hiện60s; video phânđoạn60s vàhìnhmẫu, ngân sách20phútxửlý không làhứamọi video20phút; coverage/ASRcòn lỗi. Nhóm phải@đúngID, quyền/chat táchriêng; ca thànhviênthứba trênbộ39chưa nghiệmthu lại, không mởnhóm vì đã mởmọikháchriêng. Nhắc quản lý theo luồng xácnhận đã có; /xacnhannhac, /lich, /huynhac số xacnhan. Startup dùng node core/nang-cao/bot.mjs tu-khoi-dong xem, bat|tat --xac-nhan sau chủ chọn; chỉ đúngshortcut của bộ, không đụngstartup khác hoặc24-7. Không phát triển tínhnăngmới trong bài cài.
