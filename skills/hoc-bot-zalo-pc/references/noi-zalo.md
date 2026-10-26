# Bài 3 · Nối tài khoản Zalo

## Kết quả
Chọn đúng tài khoản cho bot và xác định ai được quản lý.

## Hướng dẫn người học
1. AI hỏi bạn dùng tài khoản Zalo nào, rồi kiểm có bot khác đang dùng tài khoản đó không. Có bot khác thì chưa mở bản mới.
2. Khi bạn sẵn sàng, AI mở đúng bản bot vừa cài. Bạn quét QR gốc trên máy bằng tài khoản đã chọn.
3. Dùng một tài khoản Zalo khác để quản lý bot. AI hướng dẫn bạn gửi câu lấy mã; mã chỉ hiện trên máy để AI điền, bạn không phải tự sửa cấu hình.

## Câu gửi AI hoặc câu thử
```text
Tiếp tục Bài 3 theo tiến độ. Hỏi tôi chọn tài khoản Zalo và kiểm không chạy trùng trước khi mở bản mới. Hướng dẫn tôi đăng nhập rồi xác định tài khoản quản lý. Không chuyển phiên từ bot khác, chưa bật cùng Windows.
```

## Dấu hiệu đạt
Đúng một bản bot kết nối, tài khoản quản lý được xác định. Mở lại bằng phiên đã lưu không phải quét QR lần hai nếu phiên còn dùng được.

## AI thực hiện
Kiểm Node process theo đường dẫn bộ cài, không dừng mọi node.exe. Hỏi chủ trước dừng bộ khác hoặc bật lần đầu. Start đúng bot/core/nang-cao/bot.mjs với cwd bot. Người học tự quét QR gốc; không tạo QR từ code nội bộ hoặc copy phiên. Quản lý phải là nick khác nick bot, nhắn riêng /id; host in ID cục bộ. Đối chiếu đúng sự kiện, lưu ID vào config-nang-cao.json quanLy[].id và codex-project.json ownerId. Không đưa ID thật vào hướng dẫn công khai. Dừng đúng bản mới rồi mở start-tu-dong dùng phiên lưu (lệnh không đăng ký startup), không QR mới khi phiên dùng được. Chưa có mã hoặc chưa xác minh thì không báo quản lý đã được cấp quyền. Không bật cùng Windows ở bài này.
