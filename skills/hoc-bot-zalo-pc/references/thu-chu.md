# Bài 4 · Hỏi thử bằng tài khoản chủ

## Kết quả
Kiểm bot đọc đúng kho mới và nhớ câu đang hỏi.

## Hướng dẫn người học
1. Trong chat riêng từ tài khoản quản lý, gửi lần lượt hai câu dưới, đợi bot trả lời từng câu.
2. Ba bộ DEMO-01 cần ra 690.000 đồng, bảo hành 14 ngày; phí giao hàng chưa chốt. Câu tiếp theo phải nói đổi trong 7 ngày nếu lỗi nhà sản xuất, cần ảnh lỗi và mã đơn.
3. Chép phản hồi cho AI kiểm. Sai thì AI xem nguồn và đường xử lý trước, không bắt bạn gửi lặp cùng câu để đoán.

## Câu gửi AI hoặc câu thử
```text
Theo kho giả DEMO-01, mua 3 bộ thì tiền hàng, bảo hành và phí giao hàng thế nào?

Còn điều kiện đổi của sản phẩm vừa hỏi?
```

## Dấu hiệu đạt
Đúng giá hiện hành, chính sách và phần chưa có dữ liệu. Bot nói rõ đây là dữ liệu thử; không dùng giá cũ190.000.

## AI thực hiện
Kiểm nhận→Codex→gửi bằng bản ghi riêng đúng chat, không in chat/ID người khác. Câu hỏi thứ hai gửi sau câu đầu, không gộp cùng tin. Đúng690000/14ngày/phíchưa chốt; đổi7ngày từ nhận/lỗiNSX/ảnhlỗi/mãđơn/khôngđổi vì màu/chưa hoàn tiền. Nếu chỉ check nền mà chưa có tin thì ghi chưa đạt. Khi lỗi exe/model/login chẩn đoán đúng chặng, không dùng API hoặc quét lại QR để chữa model.
