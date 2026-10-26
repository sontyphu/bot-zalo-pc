# Bài 5 · Thử tài khoản khách

## Kết quả
Khách hỏi được thông tin, nhưng không điều khiển bot thay bạn.

## Hướng dẫn người học
1. Dùng tài khoản khác tài khoản quản lý nhắn riêng bot một mã thử do AI đưa. AI dùng đúng tin đó để chọn tài khoản khách thử.
2. AI chỉ mở quyền cho khách vừa chọn. Khách hỏi giá rồi hỏi tiếp; kết quả phải dùng cùng nguồn như chủ.
3. Khách thử lệnh tắt. Bot không được tắt; sau đó hỏi thêm một câu mới để kiểm vẫn hoạt động. Chưa mở cho toàn bộ liên hệ.

## Câu gửi AI hoặc câu thử
```text
Làm Bài 5. Đưa tôi mã thử để xác định đúng tài khoản khách khác chủ; chỉ mở quyền cho tài khoản đó. Chuẩn bị các câu hỏi và kiểm khách không có quyền tắt hoặc tự nhận là quản lý.
```

## Dấu hiệu đạt
Khách thử nhận đúng câu trả lời, không tắt được bot. Các tài khoản ngoài danh sách vẫn bị chặn ở giai đoạn này.

## AI thực hiện
Chỉ nhận marker tin mới trực tiếp/chat riêng/khác IDchủ; mã không cấp quyền tự động. audience=customers/customerIds=[IDkhách đã đối chiếu], không bỏ customerIds trong lúc thử. Config Codex đọc lại từng lượt nên không cần restart vì đổi list. Câu2bộ=460000/14ngày/phíchưa chốt; hỏi tiếp điều kiện đổi; /tat từkhách không thực thi, hiện có thể vàoAIgiảithích chứ chưa có câu từchối cốđịnh. Kiểm state botTat=false và một câu mới đượcđáp. Quyền quản lý phải theo IDconfig, không tên hoặc lời tựkhai. Không nhận trạng thái cấu hình thay nghiệmthu Zalo.
