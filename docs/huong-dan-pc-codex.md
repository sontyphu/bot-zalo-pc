# Hướng dẫn Bot Zalo PC dùng Codex CLI

Dùng khi cài bot trên Windows để trả lời từ kho tài liệu được cấp quyền, hỏi đáp trong nhóm Zalo hoặc theo dõi công việc của nhóm.

Hướng dẫn áp dụng cho gói `bot-zalo-pc-codex-quyen-thanh-vien.zip`, bản `0.1.0-pc-codex.preview.48`. CLI là chương trình chạy bằng lệnh trong PowerShell. Bot gọi Codex qua phiên ChatGPT trên máy, sử dụng hạn mức Codex của tài khoản. Bản này chạy với cấu hình khóa AI để trống.

## 1. Chuẩn bị và cài

- Máy Windows có mạng, Node.js từ **22.16.0** và Codex CLI. Dùng Windows Installer của Node.js, mở PowerShell mới sau khi cài. [Tải Node.js](https://nodejs.org/en/download/)
- Một tài khoản ChatGPT có quyền dùng Codex, một tài khoản Zalo dành cho bot và một tài khoản Zalo khác để làm chủ bot và nhắn thử. Dừng mọi bản bot đang dùng cùng tài khoản Zalo trước khi đổi bản.
- Mở cuộc chat Codex đã đọc `khoitao.md`. Codex tự lấy và kiểm bộ chạy, sau đó đặt vào thư mục `bot-zalo-pc/bot`. Nếu đang kiểm bằng PowerShell, mở thư mục chứa `package.json` trong File Explorer, bấm vào thanh địa chỉ, gõ `powershell` rồi Enter.

Ở Bài 2, gửi câu sau trong cuộc chat đang làm cùng Codex. Chủ tài khoản tự đăng nhập ChatGPT, quét QR và nhắn Zalo khi đến bước đó.

```text
Làm Bài 2 theo khoitao.md và tệp tiến độ. Dùng bộ chạy Codex đã chuẩn bị để cài và thử kết nối Zalo.
```

Các lệnh Codex chạy trong PowerShell tại thư mục bot. Nếu kiểm bản kê thất bại, Codex đối chiếu lại nguồn trong `khoitao.md` trước khi tiếp tục.

```powershell
node --version
node verify.mjs
npm.cmd ci --omit=dev --ignore-scripts --no-audit --no-fund
npm.cmd run init
npm.cmd run check
```

`verify.mjs` đối chiếu các tệp với bản kê trong gói. `npm ci` cài theo phiên bản thư viện đã chốt. Chạy lại `init` giữ cấu hình đã có. `check` kiểm cấu hình mà chưa gọi AI.

Nếu chưa có Codex CLI, cài theo hướng dẫn chính thức. Để có đường dẫn tệp thực thi cho cấu hình bot, có thể tải bản Windows phù hợp với máy từ trang phát hành Codex, giải nén vào thư mục riêng và lấy đường dẫn đầy đủ của tệp `.exe` đã giải nén. Nếu dùng bản cài đã có, `Get-Command codex.exe` cho biết đường dẫn khi tệp nằm trong PATH, tức danh sách thư mục Windows tìm lệnh. [Hướng dẫn Codex CLI](https://developers.openai.com/codex/cli/) · [Bản phát hành Codex](https://github.com/openai/codex/releases)

```powershell
codex --version
codex login
codex login status
```

Chạy `codex login` khi chưa đăng nhập. Chọn đăng nhập bằng ChatGPT và kiểm dòng `Logged in using ChatGPT`. Nếu PowerShell chưa nhận lệnh `codex`, dùng đường dẫn thực tế. Đổi đường dẫn mẫu trong hai lệnh sau cho khớp máy.

```powershell
& 'C:/Cong-Cu/Codex/codex.exe' login
& 'C:/Cong-Cu/Codex/codex.exe' login status
```

## 2. Thử kết nối Zalo và lưu phiên

```powershell
npm.cmd run ket-noi
```

1. Khi cần đăng nhập, mở ảnh QR theo địa chỉ hiện trong cửa sổ PowerShell. Chủ tài khoản dùng Zalo trên điện thoại quét và xác nhận tài khoản bot.
2. Khi đã kết nối, cửa sổ hiện mã bắt đầu bằng `/thu-`. Từ tài khoản thử, nhắn riêng đúng mã đó vào tài khoản bot. Thành công khi Zalo trả **Đã nhận tin thử. Kết nối Zalo OK.**, cửa sổ báo **Đạt** và lệnh tự dừng. Lượt này chỉ kiểm nhận và gửi tin thử.
3. Chạy lại bằng phiên đã lưu rồi gửi mã mới. Bước này kiểm bot mở lại trên cùng tài khoản Windows mà không cần QR.

```powershell
npm.cmd run ket-noi -- --khong-qr
```

## 3. Thử một câu trả lời thật qua Codex

1. Tạo thư mục ví dụ `C:/Bot-Zalo-PC/kho-thu` ở ngoài thư mục cài bot. Tạo ba tệp văn bản đuôi `.md`. Trong `AGENTS.md` ghi “Chỉ dùng tài liệu thử và trả lời ngắn.” Trong `index.md` ghi `[Mã bàn giao](ma-thu.md)`. Trong `ma-thu.md` ghi một mã tự chọn, ví dụ `CAM-XANH-831`.
2. Nếu chưa có `codex-project.json`, sao chép `codex-project.example.json` thành tên đó. Sửa theo mẫu sau. Thay đường dẫn kho và tệp thực thi bằng đường dẫn thật trên máy. Có thể thêm `model` nếu đã biết mã mô hình mà tài khoản hỗ trợ.

```json
{
  "schemaVersion": 1,
  "primary": true,
  "enabled": false,
  "ownerId": "123456",
  "workspace": "C:/Bot-Zalo-PC/kho-thu",
  "executable": "C:/Cong-Cu/Codex/codex.exe",
  "backend": "bo-doc",
  "audience": "owner",
  "customerIds": [],
  "timeoutSeconds": 120
}
```

3. Chạy lệnh dưới. Khi bot đã kết nối, dùng tài khoản quản lý nhắn riêng `/id` cho bot. Đọc ID hiện trên PowerShell rồi nhấn **Ctrl+C**. Điền ID dạng chuỗi vào cả `ownerId` trong `codex-project.json` và `quanLy[0].id` trong `config-nang-cao.json`. Đổi `enabled` thành `true`.

```powershell
npm.cmd run thu-codex
```

4. Chạy lại lệnh trên. Từ tài khoản quản lý, nhắn “Đọc tài liệu thử và cho tôi biết mã bàn giao.” Đạt khi PowerShell hiện bot đang hỏi Codex và Zalo trả đúng mã trong tệp, dù tin hỏi không chứa mã. Nhấn **Ctrl+C** để dừng chế độ thử.

## 4. Dùng chat riêng

```powershell
npm.cmd run check
npm.cmd start
```

- Giữ `audience` là `owner` để chỉ chủ hỏi. Để cấp cho khách đã chọn, dùng `audience: "customers"` và liệt kê từng ID dạng chuỗi trong `customerIds`. Giữ trường `customerIds` trong cấu hình để giới hạn đúng danh sách. Thử bằng một nick được cấp và một nick ngoài danh sách.
- Bắt đầu kho thật với một thư mục riêng gồm `AGENTS.md`, `index.md` và vài tài liệu Markdown, TXT, JSON hoặc CSV đã được phép dùng. Chọn một câu có đáp án biết trước để kiểm sau khi đổi kho. Mọi tài khoản được cấp quyền hỏi đều có thể nhận nội dung phù hợp từ kho đã cấu hình, nên chỉ đặt vào đó dữ liệu phù hợp với người được cấp quyền.
- Thử gửi một tệp nhỏ được phép chia sẻ rồi hỏi chi tiết có trong tệp. Với Word/Excel, bot đọc phần chữ hoặc giá trị đã lưu. Với PDF scan, âm thanh và video, kiểm lại câu trả lời với tài liệu gốc vì kết quả có thể thiếu hoặc nhận dạng sai. Khi bot báo chưa đọc được, thử một tệp nhỏ hoặc một trang có chữ.
- Bot chạy trên máy Windows, còn nội dung hỏi và phần nguồn dùng để trả lời có thể được xử lý qua Codex. Giữ QR, dữ liệu phiên và cấu hình thật trên máy.

### Lệnh riêng cho người quản lý

Dùng tài khoản trong `quanLy`. Nhắn riêng `/tinhtrang` để kiểm kết nối, `/tat` để tạm dừng trợ lý và `/bat` để bật lại. Để dừng tiến trình chạy trong PowerShell, nhấn **Ctrl+C** trong cửa sổ của bot.

**Lịch nhắc.** Nhắn “Nhắc tôi ngày mai lúc 09:00 kiểm kho” hoặc “Nhắc tôi mỗi thứ 2 lúc 09:00 kiểm kho”. Đọc lại giờ Việt Nam và nội dung bot hiện rồi gửi `/xacnhannhac`, kèm số lịch nếu bot yêu cầu. Dùng `/lich` để xem. Để hủy, dùng `/huynhac 1 xacnhan` với số lịch thật. Lịch hỗ trợ lặp theo ngày hoặc tuần. Muốn nhận đúng giờ thì máy cần thức và bot cần kết nối.

**Kho do bot quản lý qua Zalo.** Các lệnh dưới ghi vào thư mục `khoKienThuc.thuMuc` của `config-nang-cao.json`. Codex đọc kho tại đường dẫn `workspace` trong `codex-project.json`. Nếu muốn Codex dùng nội dung vừa nạp, kiểm tệp đó nằm trong phạm vi kho Codex đã cấp và thử lại bằng một câu có đáp án biết trước.

```text
/kho nap san-pham-a | Sản phẩm thử có bảo hành 9 ngày.
/kho sua san-pham-a | Sản phẩm thử có bảo hành 21 ngày.
/kho thu-hoi san-pham-a
```

Chọn một thao tác và kiểm phần xem trước. Để áp dụng, nhắn `/kho xac-nhan` kèm mã bot vừa cấp trong vòng 10 phút, bằng đúng tài khoản và cuộc chat đó.

**Tài nguyên gửi theo mã.** Tạo `du-lieu/kho-gui/danh-muc.json`. Ví dụ dưới dùng một link giả và chỉ cho gửi trong chat riêng. Thay link bằng nguồn công khai đã duyệt. Đối với ảnh PNG/JPEG hoặc tệp, đặt vào thư mục con `anh` hoặc `tai-lieu` của kho gửi và dùng loại `anh` hoặc `file`.

```json
{
  "schemaVersion": 1,
  "muc": [
    {
      "ma": "huong-dan-a",
      "loai": "link",
      "ten": "Hướng dẫn A",
      "tuKhoa": ["hướng dẫn"],
      "nguon": "https://example.com/huong-dan",
      "phamVi": ["rieng"],
      "trangThai": "active"
    }
  ]
}
```

Từ tài khoản có quyền dùng bot, thử nhắn `/gui huong-dan-a` và đối chiếu tài nguyên nhận được.

## 5. Hỏi đáp và theo dõi nhóm Zalo

1. Thêm tài khoản bot vào nhóm thử trên Zalo. Dừng bot trước khi sửa cấu hình. Tạo `du-lieu/tong-hop-nhom.json` từ `tong-hop-nhom.example.json` nếu chưa có. Đặt `bat` là `true`, `ai` là `codex` và dùng đúng tên nhóm. Nếu nhiều nhóm trùng tên, đặt tên khác cho nhóm thử để bot xác định đúng.
2. `nguoiDuocHoi` chứa ID người được phép hỏi. Có thể lấy từng ID bằng cách cho người đó nhắn riêng `/id` khi chạy chat riêng. Đặt `choThanhVienHoi` là `true` nếu muốn mở cho cả nhóm. `docTaiLieu` bật khả năng hỏi nguồn cho chủ bot.
3. Chọn cách chạy bên dưới. Chỉ mở một tiến trình dùng tài khoản Zalo của bot. Đợi cửa sổ báo đã nối Zalo trước khi gửi tin thử.

Ví dụ nhóm chính có báo cáo, nhóm thứ hai chỉ hỏi đáp. Đổi tên nhóm, ID và thư mục theo máy của bạn. Nếu chỉ hỏi đáp ở cả hai nhóm, đặt `baoCao` của nhóm chính thành `false`.

```json
{
  "bat": true,
  "tenNhom": "Nhóm thử A",
  "thuMucBaoCao": "C:/Bot-Zalo-PC/bao-cao-thu",
  "ai": "codex",
  "baoCao": true,
  "boCucGon": true,
  "nghiemThu": true,
  "nguoiDuocHoi": ["123456"],
  "choThanhVienHoi": false,
  "docTaiLieu": true,
  "nhomThem": [
    {
      "tenNhom": "Nhóm thử B",
      "nguoiDuocHoi": ["123456"],
      "choThanhVienHoi": false,
      "docTaiLieu": false
    }
  ]
}
```

| Cách chạy | Lệnh và dấu hiệu kiểm |
| --- | --- |
| Chat riêng và các nhóm đã cấu hình | `npm.cmd start`. Kiểm một câu riêng và một câu trong đúng nhóm từ tài khoản có quyền. |
| Nối hoặc quét QR cho chế độ chuyên chạy nhóm | `npm.cmd run dang-nhap-nhom`. Đợi nối thành công, rồi nhấn **Ctrl+C** trước khi mở chế độ giám sát. |
| Chạy nhóm có giám sát | `npm.cmd run chay-nhom`. Dùng phiên đã lưu. Bộ giám sát hỗ trợ mở lại tiến trình nhóm khi có lỗi. |

Để thử hỏi trong nhóm, chọn **@ đúng tài khoản bot** hoặc bấm **Trả lời** một tin do bot gửi. Bot có thể dùng phần chữ được trích và tối đa 24 tin chữ gần nhất của chính nhóm trong ngày hỏi và ngày liền trước. Tin đọc bù có thể được lưu để tra lại.

Chủ bot gửi các lệnh sau trong **chat riêng với bot**. Thay `Tên nhóm` bằng tên đúng trong danh sách.

| Lệnh | Tác dụng |
| --- | --- |
| `/nhom` | Xem nhóm đã nối và quyền hỏi của từng nhóm. |
| `/themnhom Tên nhóm` | Nối nhóm mà nick bot đã tham gia. Nhóm mới có hỏi đáp và đọc tài liệu cho chủ, còn báo cáo ngày chỉ có thể bật ở nhóm chính. |
| `/tatnhom Tên nhóm` | Dừng hỏi đáp của nhóm đó. Nhóm có báo cáo vẫn thu tin. |
| `/batnhom Tên nhóm` | Bật lại hỏi đáp. |
| `/mothanhvien Tên nhóm` | Cho thành viên của nhóm được hỏi. Quyền đọc nguồn đính kèm và điều khiển bot vẫn thuộc chủ. |
| `/dongthanhvien Tên nhóm` | Quay về danh sách `nguoiDuocHoi`. |

Các lệnh đổi quyền có hiệu lực ngay và được lưu khi khởi động lại. Kiểm bằng `/nhom` rồi dùng một nick ngoài danh sách để thử trước và sau khi mở quyền.

## 6. Kiểm báo cáo và nghiệm thu trong nhóm

1. Trong nhóm thử, người giao nói rõ người nhận và việc cần làm. Người nhận dùng **Trả lời** đúng tin để bàn giao. Sổ cần hiện **Đã bàn giao, chờ nghiệm thu**.
2. Người giao thả tim đúng tin bàn giao. Sổ cần hiện **Đồng ý tạm qua thả tim**. Người giao hoặc người nghiệm thu được chỉ định gửi lời duyệt rõ, gắn đúng tin bàn giao, để việc chuyển sang hoàn thành.
3. Người có quyền nghiệm thu gửi yêu cầu sửa gắn đúng việc để kiểm việc mở lại. Đối chiếu nguyên văn tin, người gửi và giờ trong sổ.
4. Kiểm các tệp trong thư mục báo cáo đã chọn. Báo cáo ngày xuất khi ngày được chốt. Nội dung phụ thuộc phạm vi tin bot nhận hoặc đọc bù được.

| Tệp | Dùng để kiểm |
| --- | --- |
| `bao-cao-ngay/YYYY-MM/YYYY-MM-DD.md` | Báo cáo ngắn theo ngày và phạm vi nguồn được đọc. |
| `THEO-DOI-CONG-VIEC.md` | Việc đang theo dõi và căn cứ đổi trạng thái. |
| `VIEC-DA-HOAN-THANH.md` | Việc có lời nghiệm thu và lịch sử khi mở lại. |
| `van-hanh/TINH-TRANG-BOT.txt` | Thời điểm cập nhật, kết nối và cảnh báo gần nhất. |

## 7. Đọc link Google, ảnh và tệp trong nhóm

1. Chủ bot bật `docTaiLieu` cho nhóm cần thử. Gửi câu hỏi có link kèm **@ bot**, hoặc gửi tệp rồi **Trả lời** tin chứa tệp và **@ bot**. Chọn tài liệu được phép chia sẻ với nhóm. Bot đọc nguồn gắn với lượt hỏi đó.
2. Đối với tài liệu Google yêu cầu quyền xem, tạo OAuth client loại **Desktop app** trong Google Cloud Console của bạn, bật Drive API và Sheets API. OAuth cho phép chủ tài khoản tự cấp quyền đọc trong trình duyệt. Tải tệp cấu hình client về một thư mục riêng. [Bật API trong Google Cloud](https://developers.google.com/workspace/guides/enable-apis) · [Tạo OAuth client](https://developers.google.com/workspace/guides/create-credentials)
3. Đổi đường dẫn mẫu dưới đây thành tệp JSON đã tải. Chạy lệnh trong tài khoản Windows dùng để chạy bot. Chọn tài khoản Google đã có quyền xem tài liệu và kiểm quyền chỉ đọc trong trình duyệt. Phiên Google của bot được mã hóa theo tài khoản Windows.

```powershell
npm.cmd run noi-google -- "C:/Cau-Hinh-Rieng/client.json"
```

4. Thử bằng liên kết Sheet mở đúng tab. Hỏi một ô hoặc dòng có đáp án biết trước. Link thư mục chỉ liệt kê mục trực tiếp trong phạm vi đọc. Nếu báo thiếu quyền, thử mở cùng link bằng chính tài khoản Google đã nối. Với trang web, bot cần lấy được nội dung chữ công khai từ URL.

## 8. Tự mở cùng Windows

Máy cần bật, thức, có mạng và người dùng đã đăng nhập Windows. Sau khi thử chạy nhóm bằng tay, dừng bản thủ công trước khi thiết lập tự mở. Chọn lệnh theo thao tác cần làm.

| Thao tác | Lệnh |
| --- | --- |
| Xem trạng thái tự mở nhóm | `npm.cmd run tu-khoi-dong -- xem --nhom` |
| Bật tự mở nhóm | `npm.cmd run tu-khoi-dong -- bat --nhom --xac-nhan` |
| Tắt tự mở nhóm | `npm.cmd run tu-khoi-dong -- tat --nhom --xac-nhan` |

Nếu dùng chế độ đầy đủ, bỏ `--nhom` trong lệnh tương ứng. Sau khi thiết lập, đăng xuất rồi đăng nhập lại Windows, kiểm bot cập nhật tình trạng, chỉ có một bản đang chạy và gửi một tin thử. Khi phiên Zalo hết hạn, mở lại thủ công để chủ tài khoản quét QR.

## 9. Sao lưu, đổi bản và chuyển máy

1. Dừng bot và bộ giám sát. Tạo thư mục riêng cho sao lưu, đổi đường dẫn mẫu rồi chạy lệnh dưới. Nhập mật khẩu ít nhất 12 ký tự tại cửa sổ máy. Bản sao mã hóa giữ dữ liệu nội bộ của bot, lịch, tin nhóm, sổ và căn cứ nghiệm thu.

```powershell
npm.cmd run sao-luu -- "D:/Sao-Luu-Rieng/bot-zalo-pc.backup"
```

2. Sao chép riêng kho Codex ở ngoài thư mục cài và thư mục báo cáo đã xuất. Ghi lại tên nhóm, đường dẫn kho, mô hình nếu có và quyền đã cấp. Khi đổi bản, giải nén và cài vào thư mục mới để giữ bản cũ làm phương án quay lại.
3. Trên bản cài mới, xem trước bản khôi phục. Sau khi đọc kết quả và xác định đúng nơi nhận, chạy lệnh có `--xac-nhan`.

```powershell
npm.cmd run khoi-phuc -- "D:/Sao-Luu-Rieng/bot-zalo-pc.backup"
npm.cmd run khoi-phuc -- "D:/Sao-Luu-Rieng/bot-zalo-pc.backup" --xac-nhan
```

4. Cấu hình lại đường dẫn và quyền trên máy mới, rồi đăng nhập lại Zalo, ChatGPT, Google nếu dùng. Nhóm tạm tắt sau khôi phục và lịch chưa thực hiện cần soát lại. Kiểm sổ, tên nhóm, tài khoản và thư mục báo cáo trước khi bật. Nếu chat riêng đang tắt sau khôi phục, chủ có thể nhắn `/bat` sau khi đã kiểm. Khi đổi bản trên cùng máy, kiểm mục tự mở trỏ tới đúng thư mục.

## 10. Xử lý sự cố

| Dấu hiệu | Cách kiểm |
| --- | --- |
| `node` hoặc `npm.cmd` không chạy | Mở PowerShell mới, chạy `node --version` và kiểm đang ở thư mục có `package.json`. |
| Kiểm bản kê báo sai | Để Codex kiểm lại nguồn, mã kiểm và phiên bản theo `khoitao.md`. Giữ lại thư mục đang dùng để kiểm. |
| Kết nối Zalo được nhưng bot chưa trả lời | Chạy `codex login status`, kiểm đường dẫn tệp chạy, `primary`, `enabled`, hai vị trí ID chủ và `audience`. Lặp bài thử bằng kho giả. |
| Bot không nối lại Zalo | Kiểm máy có mạng và tiến trình cùng tài khoản đã dừng. Thử `ket-noi -- --khong-qr` để xác định tình trạng phiên. Nếu phiên đã hết hạn, kết nối lại bằng QR trên máy. |
| Chat riêng được nhưng nhóm im | Kiểm `/nhom`, tên nhóm, tài khoản bot đã tham gia, quyền người hỏi và cách @. Với lệnh đọc tài liệu, dùng nick chủ và kiểm `docTaiLieu`. |
| Báo cáo hoặc tình trạng cũ | Kiểm máy có ngủ, bot đã nối Zalo chưa và thư mục báo cáo có ghi được không. Nếu dùng thư mục đồng bộ, kiểm tệp tại máy trước rồi kiểm dịch vụ đồng bộ. |
| Lệnh tự mở báo môi trường không cho mở công cụ Windows | Kiểm lại từ PowerShell mở trực tiếp bằng tài khoản Windows sẽ chạy bot. Có thể mở bot bằng tay trong khi kiểm mục tự mở. |
| Codex báo lỗi mô hình hoặc hạn mức | Kiểm quyền và hạn mức của tài khoản ChatGPT đang đăng nhập. Dùng mô hình tài khoản hỗ trợ hoặc bỏ trường `model` để dùng mặc định. |

Để bỏ phiên Zalo đã lưu trên máy và quét lại QR ở lần chạy sau, dừng bot rồi chạy `npm.cmd run dang-xuat`. Lệnh `npm.cmd run xoa-du-lieu` xóa lịch sử chat và bộ đếm cục bộ của bot. Chỉ chạy khi đã xác định đúng thư mục và đã sao lưu phần cần giữ.

## 11. Đưa trang học lên GitHub

Phần này dành cho người hướng dẫn. Đăng trọn gói web GitHub Pages, giữ tệp bộ chạy ở đường dẫn `downloads/bot-zalo-pc-codex-quyen-thanh-vien.zip` để Codex lấy theo `khoitao.md`. Gửi riêng một file `khoitao.md` cho mỗi học viên. Giữ bản kê, lockfile và thông báo giấy phép trong gói chạy. Giữ lại trên máy các cấu hình đã điền, mã QR, tệp phiên, tài liệu riêng, dữ liệu nhóm, nhật ký, tệp Google OAuth và bản sao lưu.

Gói ở đây là bản thử nghiệm Windows. Luồng chat riêng và một số thao tác nhóm đã có lượt thử thật ở nhánh PC Codex CLI. Khi nhận gói, tự kiểm lại trên máy của mình theo thứ tự **kết nối lại bằng phiên lưu → trả đúng mã kho thử → thử nhóm nếu dùng → kiểm sau đăng nhập lại Windows nếu bật tự mở**.
