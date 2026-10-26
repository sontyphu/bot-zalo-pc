# Bài 7 · Mở cho khách sử dụng

## Kết quả
Bạn quyết định ai được hỏi và tài liệu nào bot được gửi.

## Hướng dẫn người học
1. Sau khi câu trả lời dùng nguồn thật đã đạt, AI hỏi một lần: chỉ chủ, một số khách được chọn, hay mọi khách nhắn riêng.
2. Nếu cần bot gửi tài liệu, bạn chọn đúng ảnh/tệp/link được phép gửi. Đọc được một tệp trong kho không có nghĩa bot tự được gửi tệp đó.
3. Khách hiện dùng lệnh gửi theo danh mục đã duyệt. Yêu cầu gửi tài liệu bằng lời tự nhiên qua Codex hiện chỉ được chọn từ tài khoản chủ.

## Câu gửi AI hoặc câu thử
```text
Làm Bài 7. Giữ phạm vi thử tới khi tôi chọn rõ phạm vi dùng thật. Nếu tôi có tài liệu cần gửi, chuẩn bị danh mục cho tôi duyệt, giữ các mục đang có và kiểm gửi đúng một tài liệu mẫu.
```

## Dấu hiệu đạt
Đúng người được hỏi, đúng tài liệu được gửi; không vô tình mở toàn bộ kho riêng hoặc các nhóm.

## AI thực hiện
Chỉ chủ: audienceowner/customerIds=[]. Chọnlọc: audiencecustomers/listID đã xác minh. Mọi kháchriêng: chủ chọn rõ thì audiencecustomers và BỎ customerIds; mảngrỗng chặn mọi khách. Không thay owner hoặc mởnhóm theo lựa chọn này. Kho gửi thực bot/du-lieu/kho-gui/danh-muc.json, schemaVersion1/muc[]; mục có ma,ten,loai anh|file|link,nguon,phamVi:['rieng'],tuKhoa[],trangThai:'active' khi chủ duyệt. File nguồn tươngđối anh/... hoặc tai-lieu/..., linkhttpscôngkhai; không tự thêm approvedtrue. Tạo hoặc sửa đúng mục, chưa duyệt thì chưaactive. /gui mã thử; xác minh tài liệu thật nhậnđược. Trần nhận/gửi300000000byte, không suy mọi300MB đã thửZalo; upload thư viện vẫn dùngRAM. Không tạo kho gửi ở tai-nguyen-gui gốc rồi nhận đã hoạtđộng.
