# Bài 2 · Chuẩn bị bot trên máy

## Kết quả
AI cài phần cần thiết và chuẩn bị kho thử. Bạn chưa phải mở Zalo.

## Hướng dẫn người học
1. Gửi câu bên dưới. AI tự kiểm công cụ trên máy và cài phần còn thiếu trong thư mục đã chọn.
2. Nếu cần đăng nhập ChatGPT, bạn đăng nhập trên máy theo hướng dẫn. Không gửi mật khẩu hoặc mã xác nhận vào chat.
3. Khi AI báo phần chuẩn bị đã xong, sang Bài 3. Kiểm cài đặt đạt chưa có nghĩa bot đã trả lời Zalo.

## Câu gửi AI hoặc câu thử
```text
Làm Bài 2 theo bộ học bot Zalo PC. Đọc hồ sơ và tiến độ, lấy đúng bộ chạy được chỉ định, chuẩn bị cấu hình Codex chính và kho thử. Tự kiểm phần cục bộ; chưa chạy bot hoặc đăng nhập Zalo. Báo ngắn điều tôi cần làm nếu còn thiếu.
```

## Dấu hiệu đạt
AI báo phần chuẩn bị trên máy đã kiểm xong; chưa có tài khoản quản lý được xác định và chưa có tin trả lời qua Zalo.

## AI thực hiện
Đọc bo-hoc.json của bộ được giao. Tải đúng downloads/bot-zalo-pc-preview39.zip, đối chiếu SHA256 từ metadata và từng file release-manifest.json. Kiểm path zip không thoát root, không link, giải vào bot/ trống; không lấy latest hoặc sửa manifest. Giữ lockfile, npm ci --omit=dev --ignore-scripts --no-audit --no-fund, không npm install tùy phiên bản. Node phải đáp ứng engines package.json >=22.16.0. Chạy node core/nang-cao/bot.mjs init và verify.mjs; không nhập API key. config-nang-cao.json: tên/mô tả theo hồ sơ, quản lý tên Anh/Chị, choPhepTraPhi=false, giữ ID mẫu NHAP- nếu chưa có. docDauVao.toiDaFileByte giữ5242880, trường cũ tối đa10MiB; không đặt300000000 vào trường đó. Codex chính có trần300000000 byte riêng cho nguồn Zalo. codex-project.json: schemaVersion1/enabledtrue/primarytrue/backendbo-doc/modelgpt-6-luna/timeout180/workspace tuyệt đối kho riêng/audienceowner/customerIds=[]; ownerId chưa nhập giữ mẫu. Tìm codex.exe hiện có, login status phải ChatGPT, không in tệp xác thực; không đổi model chung. Thiếu công cụ hướng dẫn cài chính thức, không dùng proxy/API. Copy templates/kho-thu từ bộ học vào kho trống, giữ nguyên mẫu7luật đã được chủ chọn; không chép tài liệu cá nhân của tác giả. Bản hướng dẫn API/lịch sử trong gói không thay quy trình Codex chính. Check nền đạt không chứng minh owner/model/Zalo đã đạt; ghi mức đã kiểm đúng.
