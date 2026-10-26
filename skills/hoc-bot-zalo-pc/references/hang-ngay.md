# Bài 8 · Dùng hằng ngày

## Kết quả
Biết cách mở lại bot, cập nhật thông tin và giữ bản dự phòng.

## Hướng dẫn người học
1. Mở tệp CHAY-NANG-CAO.bat trong thư mục bot của bạn. Giữ cửa sổ đó khi sử dụng. Bot đang mở thì không mở thêm lần nữa.
2. Muốn dừng chương trình, bấm Ctrl+C tại đúng cửa sổ bot. Lệnh /tat trong Zalo chỉ tắt trả lời, không đóng chương trình.
3. Khi đổi bảng giá, nhờ AI sửa đúng nguồn và kiểm một câu mới. Đổi chat AI thì dùng Tiếp tục, không cài lại.
4. Khi cần dự phòng, nhờ AI kiểm đủ kho riêng, cấu hình và tiến độ. Công cụ sao lưu cũ chưa tự gom đủ bố cục mới; chỉ báo hoàn thành sau khi đối chiếu.

## Câu gửi AI hoặc câu thử
```text
Đọc tiến độ và làm phần vận hành tôi đang cần: mở/dừng, cập nhật nguồn hoặc chuẩn bị bản dự phòng. Giữ đúng bộ cài và dữ liệu hiện có. Nếu dự phòng, kiểm đủ kho Codex riêng, cấu hình và tiến độ; không chuyển phiên đăng nhập hoặc đưa dữ liệu lên mạng.
```

## Dấu hiệu đạt
Bạn mở lại được đúng một bản, biết dừng và tiếp tục. Phần dự phòng chỉ được ghi đạt khi đã kiểm đủ nội dung và cách khôi phục.

## AI thực hiện
CHAY-NANG-CAO.bat chạy start có thể dùngphiên đãlưu, thiếuphiên họcviênphải đăngnhập; không autoquétQR thay chủ. Start-tu-dong khôngQR và không đăngkýtựmởWindows. DừngCtrlC, xemPID/fullpath trước khi tựdừng. Lệnh sao-luu <file.wpc> yêu cầuTTY/mậtkhẩu tối thiểu12ký tự chủ nhập trực tiếp, không nhận qua chat/argv; gói64MiB gồm nhánhcũ trongbot, KHÔNG codex-project.json/kho-du-lieu ngoài bot/quan-ly-cai-dat. Cần sao riêng cácphần đó vào nơi cục bộ chủ chọn ngoài nguồn, đốichiếu danh mục/tệp; không đưa cookie/DPAPI/đăngnhậpCodex. Khôi phục phải xemtrước, chủ chọn rõ áp dụng, giữbảntrước, kiểmđường dẫn/exe trênmáyđích. Không nói backupđủ từ lệnhcũđạt. Mấtmáy/hếtphiên cóthểcần đăngnhập riêng, không sao phiên đểné. Nghiệmthu khôi phục bốcụcmới cònchưađạt, ghi phầnthiếu.
