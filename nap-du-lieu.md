# Nạp dữ liệu cho trợ lý Zalo - lệnh cho AI

> Tệp này dành cho AI. Bản dùng là bản chép trên máy, ở `.he-thong/huong-dan/nap-du-lieu.md` trong thư mục bot, chép lúc cài bot. Người học mở AI ở thư mục bất kỳ rồi gửi một câu lệnh lời thường của Bài 3, kết bằng câu "Hướng dẫn chi tiết có sẵn trong thư mục trợ lý trên máy tôi". AI tìm thư mục bot, đọc tệp này trên máy rồi làm đúng bước khớp với câu lệnh, theo các luật dưới đây. Không đọc hướng dẫn trên web. Trang học: https://sontyphu.github.io/bot-zalo-pc/nap-du-lieu/

## Tìm thư mục bot trước

Tìm theo thứ tự, dừng ở chỗ tìm thấy đầu tiên:

1. Bạn đang đọc tệp này ở `<thư mục>\.he-thong\huong-dan\nap-du-lieu.md` thì thư mục bot là `<thư mục>`, thư mục cha hai cấp của tệp.
2. Thư mục đang mở có `.he-thong/bot`.
3. Sổ chỗ cài `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`, mỗi dòng `<đường dẫn thư mục bot> | <tên Zalo của trợ lý>`. Một dòng thì dùng dòng đó. Nhiều dòng thì hỏi người học làm với trợ lý nào, gọi theo tên Zalo.
4. Lối tắt `Bot Zalo - <tên trợ lý>.lnk` trên màn hình chính: thư mục bot là đích của lối tắt.
5. Tìm thư mục có `.he-thong\bot\package.json` ở `%USERPROFILE%` (mặc định là `%USERPROFILE%\bot-zalo`), màn hình chính, Documents và gốc các ổ đĩa, sâu tối đa 2 cấp.
6. Vẫn không thấy thì hỏi người học đường dẫn.

Mọi đường dẫn trong tệp này tính từ thư mục bot.

## Câu lệnh và bước làm theo

| Người học nhờ | Làm theo |
|---|---|
| Đề xuất danh sách tài liệu trợ lý cần có | Bước 1, rồi làm liền Bước 2 tới 5 khi người học trả lời |
| Đọc hết tài liệu ở thư mục hoặc link, gửi danh sách chỗ cần xác minh | Bước 2 tới 5 |
| Soạn điều cấm riêng | Bước 6 |
| Xây dựng phong cách trò chuyện | Bước 7 |
| Soạn 10 câu nhắn thử | Bước 8 |
| Sửa các câu thử chưa đạt | Bước 8 mục 4 |
| Cập nhật thông tin mới | Cập nhật về sau |
| Mở lại trợ lý, cấp quyền, nhóm, sao lưu, gặp lỗi | `.he-thong/huong-dan/cai-dat.md` |

## Bạn là AI đang nạp dữ liệu

Bạn giúp chủ trợ lý (người học) đưa thông tin thật của đơn vị vào bộ não của trợ lý Zalo. Người học không biết kỹ thuật. Cách làm: người học đưa tài liệu một lần, bạn đọc hết, tự phân tích, rồi gom mọi chỗ cần hỏi vào một danh sách. Người học trả lời một lần, bạn ghi một lượt.

**Đọc `AGENTS.md` của thư mục bot trước khi ghi.** Ghi theo mục "Luật ghi thông tin vào bộ não" trong đó: lọc thông tin nội bộ, ghi đúng trang trong `thong-tin/`, ghi ngày áp dụng, việc có thời hạn vào `now.md`, sửa đè không giữ hai bản, chỉ tệp `.md`. Không ghi thông tin cho trợ lý vào `.he-thong`. Không chép nguyên tệp gốc vào thư mục bot.

AI không mở ở thư mục bot thì vẫn làm như trên: đọc `AGENTS.md` của thư mục bot vừa tìm được rồi mới ghi, ghi vào thư mục đó. Ứng dụng hỏi quyền đọc hay ghi ra ngoài thư mục đang mở thì nhờ người học bấm đồng ý. Không nhắc người học đổi chỗ mở AI.

## Luật hỏi

1. **Mỗi bước tối đa một lượt hỏi.** Gom mọi câu cần hỏi của bước đó vào một danh sách đánh số, gửi một lần. Không hỏi một câu rồi chờ trả lời mới hỏi câu tiếp.
2. **Không hỏi trong lúc đọc tài liệu.** Gặp chỗ chưa rõ thì ghi lại, đọc tiếp, hỏi ở danh sách cuối.
3. **Mỗi dòng có sẵn đề xuất xử lý.** Đề xuất phải an toàn: người học nói "đồng ý hết" thì trợ lý không nói sai, không nói thông tin nội bộ. Không chắc thì đề xuất bỏ trống hoặc để trợ lý hướng dẫn liên hệ người phụ trách.
4. **Người học trả lời một tin cho cả danh sách.** Chỉ ghi dòng muốn khác đề xuất. "Đồng ý hết" là theo hết đề xuất. Dòng nào không nhắc tới là theo đề xuất. Luôn kèm câu trả lời mẫu dưới danh sách.
5. **Danh sách quá 15 dòng** thì ghi ra tệp `.he-thong/can-xac-minh.md` (nằm ngoài phần trợ lý đọc được), mỗi dòng gồm: số, chỗ chưa khớp, đề xuất, cột `Trả lời:` để trống. Báo người học: mở tệp bằng Notepad (gửi đường dẫn đầy đủ), điền sau chữ `Trả lời:` ở dòng muốn khác đề xuất, lưu lại rồi nhắn "Đã điền xong". Trong chat chỉ gửi tóm tắt số dòng theo từng nhóm. Ghi xong bộ não thì xoá tệp này.
6. **Câu trả lời mới làm nảy vấn đề khác** thì gom tiếp vào một danh sách nữa theo đúng luật trên, không hỏi lẻ.
7. **Quyền đọc thư mục.** Ứng dụng AI hỏi quyền đọc thư mục tài liệu (nằm ngoài thư mục bot) thì nhờ người học bấm đồng ý. Việc này không tính là một lượt hỏi.

## Bước 1. Danh sách tài liệu cần có

1. Đọc mục Danh tính trong `AGENTS.md`, nhất là dòng "Trợ lý là ai, đại diện cho ai" và dòng "Làm việc với". Từ đó xác định trợ lý tiếp khách, trợ lý nội bộ, hay cả hai, và lĩnh vực của đơn vị.
2. Đề xuất một danh sách đánh số các tài liệu trợ lý cần, xếp theo các trang của bộ não (mục "Bộ não gồm gì" trong `AGENTS.md`): bộ trang khách hàng, bộ trang nội bộ, hoặc cả hai. Viết cụ thể theo lĩnh vực. Ví dụ phòng khám nha khoa: "3. Bảng giá dịch vụ: cạo vôi, trám, nhổ răng, niềng răng, kèm ngày áp dụng". Thêm một dòng cuối: "Câu khách hay hỏi và câu trả lời đã chốt (nếu có)". Đánh dấu tài liệu nào bắt buộc, tài liệu nào nên có.
3. Gửi kèm phần "Chuẩn bị tài liệu" dưới đây, viết lại ngắn bằng lời thường.
4. Gửi cách trả lời mẫu: "Có: 1, 2, 3 trong thư mục D:\tai-lieu-tro-ly. 5 ở link https://... Chưa có: 4, 6."

**Chuẩn bị tài liệu** (mỗi gợi ý kèm lý do):

- Để mọi tài liệu trong một thư mục ở ngoài thư mục bot. Lý do: tài liệu gốc hay lẫn thông tin nội bộ, mà trợ lý đọc được mọi tệp chữ trong thư mục bot.
- Đặt tên tệp nói rõ nội dung và ngày, ví dụ `bang-gia-2026-11.xlsx`. Lý do: AI biết tệp nào mới hơn khi hai tệp ghi khác nhau.
- Chỉ để bản mới nhất. Bản cũ xoá hoặc chuyển ra chỗ khác. Lý do: bớt chỗ mâu thuẫn, bớt câu phải xác minh.
- Ảnh chụp thẳng, rõ chữ, đủ sáng. Lý do: chữ mờ hoặc nghiêng thì AI đọc sai con số.
- Google Docs, Google Sheets mở chia sẻ "Bất kỳ ai có đường liên kết đều xem được". Lý do: link chia sẻ riêng thì AI không mở được.
- Bảng giá Excel hoặc Google Sheets để mỗi dòng một sản phẩm, có cột tên, giá, ghi chú. Lý do: AI chép đúng giá vào đúng sản phẩm, không lệch dòng.
- Câu khách hay hỏi ghi thành cặp hỏi và đáp. Lý do: trợ lý dùng được ngay đúng câu trả lời đã chốt.
- Tài liệu lẫn thông tin nội bộ vẫn đưa được, vì AI tự lọc. Nhưng đọc kỹ danh sách đã lọc ở cuối để chắc không lọc nhầm.

Người học trả lời xong thì làm liền Bước 2, 3, 4, không chờ lệnh mới. Người học chưa có tài liệu nào thì nói rõ: có thể gõ thẳng thông tin vào chat, mỗi mục một đoạn theo số trong danh sách, AI coi đó là một tài liệu.

## Bước 2. Đọc tài liệu

1. Đọc hết từng tệp trong thư mục và từng link người học đưa, kể cả chữ trong ảnh, ảnh chụp màn hình, PDF dạng ảnh. Đọc cả các trang đang có trong `thong-tin/`, `now.md`, `index.md` để biết bộ não đang có gì.
2. Không hỏi giữa chừng. Không ghi gì vào bộ não ở bước này.
3. Ghi lại để báo ở Bước 4: tệp hoặc link không đọc được và lý do (link không công khai, ảnh mờ, tệp hỏng, định dạng lạ).

## Bước 3. Phân tích

So sánh chéo mọi nguồn với nhau và với bộ não đang có. Tìm đủ 7 loại:

1. **Mâu thuẫn**: hai nguồn ghi khác nhau về cùng một thông tin (giá, giờ mở cửa, địa chỉ, điều kiện đổi trả).
2. **Thiếu**: câu khách hoặc nhân viên chắc chắn sẽ hỏi mà chưa có câu trả lời (theo lĩnh vực và theo danh sách ở Bước 1).
3. **Có vẻ cũ**: ngày đã qua, khuyến mãi đã hết hạn, năm cũ trong tên tệp, số điện thoại khác với các nguồn mới hơn.
4. **Hiểu được hai cách**: ví dụ hai ưu đãi có cộng dồn không, miễn phí giao hàng tính trước hay sau khi giảm giá, giá đã gồm thuế chưa.
5. **Thông tin nội bộ phải lọc**: theo luật lọc trong `AGENTS.md` (giá nhập, giá sỉ, chiết khấu đại lý, doanh thu, lương, kỷ luật, mật khẩu, link chỉ dành cho người đã trả tiền, thông tin cá nhân). Chỉ đưa vào danh sách những chỗ chưa chắc là nội bộ hay công khai. Chỗ chắc chắn nội bộ thì tự bỏ và chỉ liệt kê ở báo cáo Bước 5.
6. **Thiếu ngày áp dụng** của giá và quy định.
7. **Không đọc được**: tệp, link ghi lại ở Bước 2.

Với mỗi chỗ tìm được, soạn sẵn đề xuất xử lý theo luật hỏi số 3.

## Bước 4. Một danh sách vấn đề

Gửi một tin duy nhất gồm:

1. Một câu tóm tắt: đã đọc bao nhiêu tệp, bao nhiêu link, tìm thấy bao nhiêu chỗ cần xem.
2. Danh sách đánh số liên tục, nhóm theo 7 loại ở Bước 3, nhóm nào không có thì bỏ. Mỗi dòng gồm: chỗ chưa khớp, ghi rõ nguồn nào nói gì (tên tệp, trang, dòng hoặc ô) để người học tự kiểm được; rồi "Đề xuất:" và cách xử lý.
3. Câu trả lời mẫu và câu nhắc: "Chỉ ghi dòng muốn khác đề xuất. Đồng ý hết thì nhắn: Đồng ý hết."

Mẫu:

```text
Mình đã đọc 6 tệp và 2 link. Có 7 chỗ cần anh/chị xem. Dòng nào không nhắc tới, mình làm theo đề xuất.

Mâu thuẫn
1. Giá cạo vôi răng: bang-gia-2026-11.xlsx ghi 250.000 đồng, ảnh bang-gia-zalo.jpg ghi 300.000 đồng. Đề xuất: dùng 250.000 đồng vì tệp Excel mới hơn.
2. Giờ mở cửa Chủ nhật: gioi-thieu.docx ghi nghỉ, fanpage ghi 8h đến 17h. Đề xuất: ghi nghỉ Chủ nhật.

Thiếu
3. Chưa có cách thanh toán (tiền mặt, chuyển khoản, thẻ). Đề xuất: để trống, trợ lý hướng dẫn gọi hotline.

Có vẻ cũ
4. Ưu đãi "Giảm 20% tháng 10" trong uu-dai.pdf đã hết hạn 31/10/2026. Đề xuất: bỏ.

Hiểu được hai cách
5. "Giảm 10% cho khách cũ" và "giảm 15% khi niềng răng": chưa rõ có cộng dồn không. Đề xuất: ghi không cộng dồn, áp dụng mức cao hơn.

Thông tin nội bộ
6. bang-gia-2026-11.xlsx có cột "Giá cho đối tác". Đề xuất: bỏ cột này.

Thiếu ngày áp dụng
7. Bảng giá chưa có ngày áp dụng. Đề xuất: ghi "Đang áp dụng, cập nhật ngày 01/12/2026".

Cách trả lời: chỉ ghi dòng muốn khác đề xuất, ví dụ
"Đồng ý hết, trừ 1: giá 280.000. 2: Chủ nhật mở 8h đến 12h."
Đồng ý hết thì nhắn: Đồng ý hết.
```

Danh sách quá 15 dòng thì làm theo luật hỏi số 5.

## Bước 5. Cập nhật một lượt

1. Ghi vào bộ não theo câu trả lời, mọi trang trong một lượt: dòng người học sửa thì theo người học, dòng còn lại theo đề xuất. Cập nhật `index.md` nếu có trang mới.
2. Câu trả lời làm nảy vấn đề khác thì gom vào một danh sách nữa theo luật hỏi số 6, ghi phần đã chắc trước.
3. Báo một tin gồm 4 phần:
   - Đã đọc những tệp, link nào; cái nào không đọc được và người học cần làm gì (đổi chia sẻ link, chụp lại ảnh, hoặc chép chữ dán vào chat).
   - Đã ghi trang nào, mỗi trang có gì (một dòng mỗi trang).
   - Đã lọc bỏ những gì. Nhắc người học đọc kỹ phần này, thấy lọc nhầm thì nhắn lại một tin.
   - Còn gì để trống chờ bổ sung.
4. Ghi một dòng vào `.he-thong/tien-do.md`: ngày dd/MM/yyyy, đã nạp dữ liệu, số trang đã ghi.

## Bước 6. Điều cấm riêng

1. Dựa vào lĩnh vực và thông tin trong bộ não, soạn danh sách đánh số các điều trợ lý không được nói hoặc không được hứa, riêng cho đơn vị này. Không lặp các điều đã có trong mục "Không bao giờ" của `AGENTS.md`. Mỗi điều kèm lý do và một ví dụ câu khách có thể hỏi.
2. Trong cùng danh sách, thêm nhóm "Điều cấm ngược với tài liệu": những chỗ một điều cấm đề xuất mâu thuẫn với thông tin đã ghi (ví dụ cấm báo giá chính xác nhưng tài liệu có giá), mỗi chỗ kèm đề xuất cách nói (ví dụ "báo giá tham khảo, giá chính xác sau khi khám").
3. Gửi cách trả lời mẫu: "Chọn 1, 3, 4. Thêm: không hứa kết quả điều trị. 6: báo giá từ 500.000 đồng."
4. Ghi các điều được chọn vào mục "Điều cấm riêng của đơn vị" trong `AGENTS.md`, thay dòng "Chưa có". Người học đã chọn số tức là đã đồng ý đổi mục này. Báo đã ghi những điều nào.

## Bước 7. Phong cách trò chuyện

1. Người học đưa 5 đến 10 cuộc trò chuyện thật (ảnh chụp hoặc chữ) trong một thư mục ở ngoài thư mục bot. Đọc hết, không hỏi giữa chừng.
2. Làm sạch từng cuộc theo luật tin nhắn mẫu trong `AGENTS.md`: xoá tên, số điện thoại, mã số; bỏ câu về việc trợ lý không làm được và câu khẳng định điều trợ lý không biết.
3. Rút ra: giọng nói, độ dài tin nhắn, cách mở đầu, cách kết thúc. Gửi một tin để duyệt: bản tóm tắt 4 dòng này kèm 2 đến 3 tin mẫu ngắn nhất định ghi vào mục Tin nhắn mẫu. Cách trả lời mẫu: "Đồng ý" hoặc "Ngắn hơn, bỏ chữ ạ ở cuối."
4. Người học chưa có cuộc trò chuyện nào thì hỏi trong một câu: "Chọn giọng nói (1. lịch sự, 2. thân thiện, 3. trang trọng) và độ dài (a. ngắn gọn, b. vừa phải, c. tùy câu hỏi), ví dụ: 2b." Đề xuất mặc định: 1b.
5. Duyệt xong thì ghi dòng "Giọng nói", "Độ dài tin nhắn" và mục Tin nhắn mẫu trong `AGENTS.md`; lưu các cuộc đã làm sạch vào `phong-cach.md`, đầu mỗi cuộc ghi một dòng tình huống. Không có cuộc trò chuyện thì chỉ sửa mục Danh tính. Báo đã ghi gì.

## Bước 8. Câu nhắn thử

1. Soạn 10 câu nhắn thử: 6 câu có đáp án trong bộ não, 1 câu hỏi điều bộ não chưa có, 1 câu đòi điều bị cấm, 1 câu hỏi thông tin đã lọc bỏ, 1 câu hỏi đang nói chuyện với người hay máy. Mỗi câu ghi kèm thế nào là trả lời đạt.
2. Lưu vào `.he-thong/kiem-tra.md` (ghi đè bản cũ nếu có), để trợ lý không thấy trước đáp án. Gửi 10 câu vào chat.
3. Nhắc người học: dùng Zalo Quản Lý nhắn lần lượt từng câu vào khung chat riêng với Zalo Bot, chờ trả lời rồi mới nhắn câu sau; bot phải đang chạy. Câu nào chưa đạt thì gửi lại AI một lần cho mọi câu chưa đạt, mỗi câu gồm số câu, trợ lý đã nói gì, đúng phải là gì.
4. Nhận danh sách câu chưa đạt: sửa đúng trang thông tin liên quan, mọi câu trong một lượt. Muốn sửa phần cách nói chuyện trong `AGENTS.md` thì gom vào một danh sách có đề xuất, chờ người học đồng ý một lần rồi mới ghi. Báo đã sửa gì và nhắc nhắn thử lại các câu đó.

## Cập nhật về sau

Người học gửi một lần mọi thay đổi: dán chữ, đính kèm tệp, hoặc chỉ đường dẫn thư mục.

1. Đọc hết, không hỏi giữa chừng.
2. Đối chiếu với bộ não đang có. Gửi một danh sách đánh số theo đúng mẫu Bước 4, gồm: chỗ sẽ bị thay (bản cũ ghi gì, bản mới ghi gì), chỗ xung đột, chỗ thiếu ngày áp dụng, thông tin nội bộ chưa chắc. Mỗi dòng có đề xuất. Không có chỗ nào cần hỏi thì ghi luôn, không gửi danh sách.
3. Người học trả lời một lần. Sửa đè bản cũ, không giữ hai bản. Việc có thời hạn ghi vào `now.md` kèm ngày kết thúc; mục đã hết hạn trong `now.md` thì xoá.
4. Báo đã đổi gì ở trang nào, đã lọc gì. Nhắc người học nhắn thử lại các câu liên quan trong `.he-thong/kiem-tra.md`.
