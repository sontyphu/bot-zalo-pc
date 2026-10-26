# Bài 1 · Tạo bộ riêng của bạn

## Kết quả
AI chỉ hỏi 3 câu dễ trả lời rồi tạo nơi lưu bot và tiến độ.

## Hướng dẫn người học
1. Gửi câu bên dưới vào AI đang mở thư mục chứa file khởi tạo. Trả lời từng câu về cách xưng hô, việc bot hỗ trợ và tên bot.
2. AI đề xuất nơi tạo thư mục. Bạn xác nhận vị trí; chưa cần chọn tính năng hay chuẩn bị toàn bộ bảng giá.
3. Nếu đã làm bài này, mở Tiếp tục để AI đọc tiến độ, không tạo thêm một bộ lồng vào bộ cũ.

## Câu gửi AI hoặc câu thử
```text
Đọc KHOI-TAO-BOT-ZALO-PC.md. Hỏi lần lượt 3 câu, tạo thư mục và lưu tiến độ sau khi tôi xác nhận. Chưa cài bộ chạy hoặc đăng nhập Zalo.
```

## Dấu hiệu đạt
Có thư mục bot, kho-du-lieu và quan-ly-cai-dat. AI ghi bước hiện tại; chưa hỏi dồn về đăng nhập hay phạm vi khách.

## AI thực hiện
Đọc file riêng và nhận diện hồ sơ hiện có trước. Ba câu giữ nguyên trong bootstrap, không viết bộ khảo sát mới. Tạo root được chủ xác nhận, bot/, kho-du-lieu/{noi-dung,chinh-sach,du-lieu-thu}, quan-ly-cai-dat/{ho-so-cai-dat.json,tien-do.md,ban-giao.md}. Trường chưa biết ghi chưa xác định, không bịa ID hoặc dữ liệu. Chưa chạy bot. Không ghi đè tệp có nội dung. Tạo .gitignore ở bộ học viên để bỏ qua bot/.env, bot/config-nang-cao.json, bot/codex-project.json, bot/du-lieu, bot/node_modules, kho-du-lieu và quan-ly-cai-dat; không tự init/push Git.
