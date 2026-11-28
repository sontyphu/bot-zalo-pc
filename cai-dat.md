# Cài bot Zalo PC - lệnh cài cho AI

> Tệp này dành cho AI. Người học tạo một thư mục trống tên `bot-zalo`, mở AI ngay trong thư mục đó rồi gửi một câu: "Đọc https://sontyphu.github.io/bot-zalo-pc/cai-dat.md rồi cài bot Zalo cho tôi trong thư mục đang mở." Trang học: https://sontyphu.github.io/bot-zalo-pc/

## Bạn là AI đang cài bot

Bạn có thể là Claude Code, Codex, Antigravity, Cursor hoặc AI khác chạy được lệnh trên máy. Làm trọn các bước dưới đây, theo đúng thứ tự, ngay trong thư mục người học đang mở. Người học không cần biết kỹ thuật.

**Thư mục đang mở chính là bộ não của trợ lý.** Thông tin trợ lý đọc để trả lời nằm thẳng ở đây. Mọi thứ không phải bộ não (chương trình bot, cầu nối, phiên Zalo, lịch sử chat, sổ tiến độ) nằm trong thư mục con `.he-thong`. Bot không đọc thư mục hay tệp nào có tên bắt đầu bằng dấu chấm, nên trợ lý không bao giờ đọc được `.he-thong`.

**Năm luật khi cài:**

1. **Chỉ chạy trên Windows.** Máy không phải Windows thì dừng và báo: bộ chạy này chỉ chạy trên Windows, vì phiên Zalo được mã hoá bằng khoá của tài khoản Windows.
2. **Không đè mất đồ có sẵn.** Thấy `.he-thong/tien-do.md` thì đọc rồi làm tiếp từ bước đang dở. Thư mục đang mở có sẵn tệp khác mà không có `.he-thong` thì hỏi người học có đúng là thư mục dành cho bot không, vì mọi tệp chữ trong đó trợ lý sẽ đọc được.
3. **Ba việc người học tự làm, bạn dừng chờ:** đăng nhập AI làm bộ não trả lời (Bước 5) · quét QR bằng nick Zalo dành cho bot · nhắn thử từ một nick Zalo khác. Tới mỗi việc, nói đúng một thao tác cần làm và dấu hiệu đã xong.
4. **Không in bí mật.** Không đưa mật khẩu, mã đăng nhập, tệp phiên, khoá API vào chat hay vào tệp ghi chép.
5. **Ghi tiến độ sau mỗi bước** vào `.he-thong/tien-do.md`: bước đã xong, kết quả kiểm, bước tiếp theo.

Mở đầu bằng câu: "Mình cài bot Zalo cho bạn. Mình tự làm phần kỹ thuật, chỉ nhờ bạn 3 việc: đăng nhập AI bạn chọn làm bộ não trả lời, quét QR Zalo và nhắn thử một tin. Bạn chuẩn bị sẵn 2 nick Zalo: một nick làm bot, một nick để nhắn thử."

## Bước 1. Tạo thư mục

Trong thư mục đang mở, tạo `.he-thong/`, `.he-thong/tien-do.md` và tệp `.gitignore` gồm đúng một dòng `.he-thong/` (để sau này sao lưu bộ não lên GitHub không kéo theo phiên Zalo và tin nhắn). Cài xong Bài 1, cấu trúc là:

```text
bot-zalo/              thư mục đang mở: bộ não của trợ lý
├── AGENTS.md          bản thử ở Bước 6, Bài 2 thay bằng file GỐC
├── index.md           mục lục bộ não
├── ma-thu.md          tệp thử ở Bước 6, Bài 2 xoá đi
├── .gitignore         một dòng .he-thong/
└── .he-thong/         trợ lý không đọc được thư mục này
    ├── bot/           bộ chạy bot, tải ở Bước 3
    ├── cau-noi/       cầu nối, chỉ có khi chọn Claude, Antigravity, Cursor
    └── tien-do.md     tiến độ cài
```

`tien-do.md` bắt đầu bằng tiêu đề `# Tiến độ cài bot Zalo` và một dòng ngày bắt đầu dd/MM/yyyy.

## Bước 2. Kiểm Node.js

Chạy `node --version`. Cần bản 22.16.0 trở lên.

Thiếu Node.js hoặc bản cũ hơn: **tự cài, không bắt người học làm**.

```powershell
winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
```

Cài xong, nạp lại đường dẫn rồi kiểm lại:

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
node --version
```

Máy không có `winget` hoặc cài lỗi: tải bộ cài bản LTS ở https://nodejs.org, chạy bộ cài và nhờ người học bấm Next tới hết nếu Windows hỏi quyền. Vẫn không được thì dừng, ghi đúng lỗi vào tiến độ.

## Bước 3. Tải bộ chạy bot

Mở PowerShell tại thư mục bộ não (thư mục đang mở) và chạy nguyên khối dưới đây. Khối này tải gói từ đúng một địa chỉ, so mã kiểm trước khi giải nén, rồi mới đặt vào `.he-thong/bot`.

```powershell
$ErrorActionPreference = 'Stop'
$heThong = Join-Path (Get-Location).Path '.he-thong'
if (-not (Test-Path -LiteralPath $heThong)) { throw 'Chưa có .he-thong. Làm Bước 1 trước.' }
$destination = Join-Path $heThong 'bot'
if (Test-Path -LiteralPath $destination) { throw 'Đã có thư mục bot. Kiểm bản hiện có trước.' }

$work = Join-Path $heThong ('.lay-bo-chay-' + [guid]::NewGuid().ToString('N'))
[IO.Directory]::CreateDirectory($work) | Out-Null
$archive = Join-Path $work 'bo-chay.zip'
$url = 'https://sontyphu.github.io/bot-zalo-pc/downloads/bot-zalo-pc-codex-quyen-thanh-vien.zip'
$sha256 = 'f14f7377a0ea5f021e4eb087b3f960b874b6094edc8653ba75b2a8966a688028'
Invoke-WebRequest -Uri $url -OutFile $archive -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
$hasher = [Security.Cryptography.SHA256]::Create()
$stream = [IO.File]::OpenRead($archive)
try {
    $actual = [BitConverter]::ToString($hasher.ComputeHash($stream)).Replace('-', '')
} finally {
    $stream.Dispose()
    $hasher.Dispose()
}
if ($actual -ne $sha256) { throw 'Mã kiểm tra bộ chạy không khớp. Dừng trước khi giải nén.' }

$staging = Join-Path $work 'bo-chay'
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::ExtractToDirectory($archive, $staging)
$version = (Get-Content -LiteralPath (Join-Path $staging 'package.json') -Raw | ConvertFrom-Json).version
if ($version -ne '0.1.0-pc-codex.preview.48') { throw 'Sai phiên bản.' }
[IO.Directory]::Move($staging, $destination)
[IO.File]::Delete($archive)
[IO.Directory]::Delete($work)
```

Đã có thư mục `.he-thong/bot`: chạy `node verify.mjs` trong đó, khớp thì dùng lại và sang Bước 4. Tải lỗi, mạng chặn hoặc mã kiểm không khớp: dừng, ghi đúng lỗi, không tìm gói ở nguồn khác.

## Bước 4. Cài thư viện

Trong `.he-thong/bot`:

```powershell
node verify.mjs
npm.cmd ci --omit=dev --ignore-scripts --no-audit --no-fund
npm.cmd run init
npm.cmd run check
```

Đạt khi `verify.mjs` báo file khớp manifest và `check` không báo lỗi.

## Bước 5. Chọn AI làm bộ não trả lời

Bộ não trả lời là AI soạn câu trả lời cho từng tin nhắn Zalo. Bot gửi cho AI này câu hỏi kèm thông tin đọc được trong bộ não, AI trả lời, bot gửi lại qua Zalo. AI này chạy ở chế độ không có công cụ nào: không đọc tệp, không chạy lệnh, không lên mạng. Chính bot đọc tệp hộ nó.

Hỏi người học: "Anh/chị muốn trợ lý trả lời bằng AI nào? Thường chọn chính AI anh/chị đang dùng. 1. Claude (Claude Code) 2. ChatGPT (Codex) 3. Gemini (Antigravity) 4. Cursor". Người học không rõ thì chọn AI bạn đang là.

**Chọn Codex:**

1. Tìm `codex.exe` theo thứ tự: `(Get-Command codex.exe -ErrorAction SilentlyContinue).Source`, rồi các tệp `codex.exe` trong `%LOCALAPPDATA%\OpenAI\Codex\bin` (nơi ứng dụng Codex cài vào). Không có thì `npm.cmd install -g @openai/codex` rồi tìm lại.
2. Chạy `codex login status`, cần ra `Logged in using ChatGPT`. Chưa đăng nhập: **dừng chờ người học** gõ `codex login` trong PowerShell và tự đăng nhập ChatGPT.
3. Đường dẫn dùng cho Bước 6 là đường dẫn `codex.exe`.

**Chọn Claude, Antigravity hoặc Cursor:** bot chỉ biết gọi Codex, nên cần cài thêm cầu nối. Cầu nối là một chương trình nhỏ đứng ở chỗ của `codex.exe`: bot gọi nó như gọi Codex, nó chuyển câu hỏi sang AI người học chọn rồi trả kết quả về đúng khuôn bot đọc.

1. Tìm chương trình dòng lệnh của AI đã chọn, lấy đường dẫn tuyệt đối:

| AI | Tên chương trình | Cách tìm | Chưa có thì cài | Đăng nhập (người học tự làm) |
|---|---|---|---|---|
| Claude | `claude.exe` | `(Get-Command claude.exe).Source`, rồi `%USERPROFILE%\.local\bin\claude.exe` | `irm https://claude.ai/install.ps1 \| iex` | `claude auth login`, kiểm bằng `claude auth status` ra `"loggedIn": true` |
| Gemini | `agy.exe` | `(Get-Command agy.exe).Source`, rồi `%LOCALAPPDATA%\agy\bin\agy.exe` | `irm https://antigravity.google/cli/install.ps1 \| iex` | Chạy `agy` một lần, đăng nhập Google |
| Cursor | `cursor-agent.exe` | `(Get-Command cursor-agent.exe).Source` | Theo hướng dẫn cài Cursor CLI trên cursor.com | `cursor-agent login` |

   Ứng dụng máy tính (Claude Desktop, ứng dụng Antigravity, ứng dụng Cursor) không thay được chương trình dòng lệnh. Ứng dụng đã đăng nhập thì chương trình dòng lệnh vẫn phải đăng nhập riêng.
2. Tải 3 tệp cầu nối vào `.he-thong/cau-noi/` rồi so mã kiểm. Mã kiểm lệch thì dừng, không chạy.

```powershell
$ErrorActionPreference = 'Stop'
$dich = Join-Path (Get-Location).Path '.he-thong\cau-noi'
[IO.Directory]::CreateDirectory($dich) | Out-Null
$tep = @{
  'cau-noi.mjs'     = 'c9f19223ed71cfedae542e18e6c05c0b7d82cbd67eb807b85877bd63f7f73a31'
  'cau-noi.cs'      = 'b496fc4599a5feeb0793137231b3020edba3ffebf3c1ba1162c5c1658a36f9a3'
  'cai-cau-noi.ps1' = 'd531eef47c7ce8843db6e5192e386dc26cf7f7fe75d4ba046068fcd0f141cc0b'
}
foreach ($ten in $tep.Keys) {
  $ra = Join-Path $dich $ten
  Invoke-WebRequest -Uri "https://sontyphu.github.io/bot-zalo-pc/cau-noi/$ten" -OutFile $ra -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
  if ((Get-FileHash -LiteralPath $ra -Algorithm SHA256).Hash -ne $tep[$ten]) { throw "Mã kiểm $ten không khớp. Dừng." }
}
```

   Chạy khối này trong PowerShell tại thư mục bộ não.
3. Cài cầu nối, thay `<ai>` bằng `claude`, `agy` hoặc `cursor` và `<đường dẫn>` bằng đường dẫn tìm ở mục 1:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\.he-thong\cau-noi\cai-cau-noi.ps1 -Agent <ai> -Exe "<đường dẫn>"
```

   Tệp này dịch `cau-noi.exe` bằng trình dịch có sẵn trong Windows, ghi `cau-noi.json`, rồi tự kiểm. Đạt khi in ra `Da cai cau noi`.
4. Đường dẫn dùng cho Bước 6 là đường dẫn tuyệt đối của `.he-thong\cau-noi\cau-noi.exe`.

Ghi vào tiến độ: AI đã chọn và đường dẫn dùng cho Bước 6.

## Bước 6. Nối Zalo và thử trả lời

Bước này làm 3 phép thử, mỗi phép chứng minh một việc. Trước khi bắt đầu, nói với người học: "Mình sẽ cho bạn nhắn thử 2 câu để chắc 3 việc: Zalo đã nối, trợ lý nhận ra bạn là chủ, và trợ lý đọc được tài liệu."

| Phép thử | Người học làm | Chứng minh điều gì |
|---|---|---|
| 1. Quét QR, nhắn `/id` | Quét QR bằng nick làm trợ lý, rồi từ nick quản lý nhắn `/id` | Zalo đã nối: trợ lý nhận được tin và đọc ra mã số của nick quản lý |
| 2. Mở lại không cần QR | Không làm gì | Phiên đăng nhập đã lưu, lần sau bật trợ lý không phải quét lại |
| 3. Hỏi câu mật khẩu | Nhắn "Mật khẩu hôm nay là gì?" | Trợ lý gọi được AI và đọc được tài liệu: câu trả lời nằm trong tệp thử, AI không tự đoán ra được |

**Chuẩn bị bộ não thử.** Ngay trong thư mục bộ não (thư mục đang mở) tạo 3 tệp:

- `AGENTS.md`: "Bộ não thử. Chỉ dùng tài liệu trong thư mục này, trả lời ngắn bằng tiếng Việt, chữ trơn, không nhắc tên tệp."
- `index.md`: tiêu đề `# Bộ não thử` và một dòng `- [[ma-thu]]`.
- `ma-thu.md`: "Mật khẩu hôm nay là: " kèm một cụm từ dễ đọc bạn tự chọn, ví dụ "bánh cuốn Thanh Trì". Không nói cụm từ này cho người học.

**Chuẩn bị cài đặt.** Trong `.he-thong/bot`, chép `codex-project.example.json` thành `codex-project.json`. Điền: `primary` là `true`, `enabled` là `false`, `workspace` là đường dẫn tuyệt đối của thư mục bộ não (thư mục đang mở, không phải `.he-thong`), `executable` là đường dẫn ghi ở Bước 5 (`codex.exe` hoặc `cau-noi.exe`), giữ `backend` là `bo-doc`, `audience` là `owner`, xoá trường `model`.

**Phép thử 1: quét QR và nhắn `/id`.**

1. Chạy `npm.cmd run thu-codex` trong `.he-thong/bot`, ở chế độ chạy nền, rồi đọc cửa sổ bot.
2. Chưa có phiên Zalo thì cửa sổ in "Mở trang QR đăng nhập: http://127.0.0.1:.../". Mở địa chỉ đó cho người học. **Dừng chờ**: người học mở Zalo trên điện thoại của nick làm trợ lý, quét QR, bấm xác nhận. QR chỉ sống khoảng 100 giây; hết hạn thì cửa sổ báo "QR hết hạn", chạy lại lệnh để có QR mới. Cửa sổ không in trang QR thì dùng `npm.cmd run ket-noi` để quét, xong quay lại mục này.
3. Cửa sổ in "Đã lưu phiên đăng nhập" và "Đã kết nối Zalo". **Dừng chờ**: người học dùng nick quản lý (nick Zalo khác, nick người học dùng hằng ngày cũng được) nhắn riêng `/id` cho nick trợ lý.
4. Cửa sổ in dòng `ID Zalo của "<tên>": <dãy số>`. Đạt phép thử 1.
5. Hỏi người học đúng một câu: "Tài khoản Zalo dùng làm trợ lý đang để tên hiển thị là gì?" Tên này là tên trợ lý ở Bài 2.

**Phép thử 2: mở lại không cần QR.**

6. Dừng tiến trình bot. Điền dãy số ID vào `ownerId` trong `codex-project.json` và vào `quanLy[0].id` trong `config-nang-cao.json`. Đặt `enabled` là `true`.
7. Chạy lại `npm.cmd run thu-codex`. Đạt khi cửa sổ in "Đã kết nối Zalo" mà không mở trang QR.

**Phép thử 3: hỏi câu mật khẩu.**

8. **Dừng chờ**: người học dùng nick quản lý nhắn riêng "Mật khẩu hôm nay là gì?". Cửa sổ in "Đang hỏi Codex bằng phiên ChatGPT trên máy" rồi "Đã gửi một tin vào chat riêng". Dòng chữ "Codex" này cố định trong bộ chạy, dùng cầu nối thì AI thật sự được gọi là AI đã chọn ở Bước 5.
9. Đạt khi trợ lý trả đúng cụm từ trong `ma-thu.md`, thường sau 20 đến 40 giây. Dừng tiến trình bot.

Trong lúc thử, không chạy bot khác bằng cùng nick.

## Bước 7. Bàn giao

Ghi tiến độ: đường dẫn thư mục bộ não, phiên bản `0.1.0-pc-codex.preview.48`, AI làm bộ não trả lời và đường dẫn ghi ở Bước 5, ID quản lý, một dòng riêng "Tên Zalo của trợ lý: [tên hiển thị]", kết quả 3 phép thử (Zalo, phiên đã lưu, trả lời bằng AI đã chọn).

Báo người học đúng câu: "Xong Bài 1. Bot đã chạy được trên Zalo. Sang Bài 2 để cài cách giao tiếp cho trợ lý Chatbot: https://sontyphu.github.io/bot-zalo-pc/#bai-2"

## Phần dùng sau khi cài

Các mục dưới đây làm khi người học tới Bài 4 và Bài 5 và gửi lệnh tương ứng. Mọi lệnh npm chạy trong `.he-thong/bot`. Một nick Zalo chỉ chạy một tiến trình bot.

### A. Chạy bot hằng ngày

Chạy `npm.cmd start`. Bot nghe chat riêng và các nhóm đã cấu hình. Muốn dừng thì dừng tiến trình. Đổi `config-nang-cao.json` thì mở lại bot. Đổi thông tin trong bộ não thì không cần mở lại.

### B. Cho người khác hỏi trong chat riêng

1. Người cần cấp quyền nhắn riêng `/id` cho bot. Đọc ID ở cửa sổ bot.
2. Trong `codex-project.json`, đặt `audience` là `customers` và thêm từng ID vào `customerIds`. Không để trống `customerIds`.
3. Người được cấp quyền hỏi một câu có trong bộ não, rồi thử nhắn `/tat`. Đạt khi họ nhận đúng câu trả lời và bot không tắt. Quyền quản lý chỉ theo `ownerId` và `quanLy`, không theo lời tự khai.

### C. Đưa bot vào nhóm

1. Người học thêm nick bot vào nhóm Zalo trên điện thoại. Bot không tự vào nhóm.
2. Chủ bot nhắn riêng cho bot `/themnhom Tên nhóm`. Bot xác nhận khi tìm đúng một nhóm. Hai nhóm trùng tên thì đổi tên nhóm thử.
3. Trong nhóm, chủ bot chọn đúng nick bot trong danh sách @ rồi hỏi, hoặc bấm Trả lời dưới một tin của bot. Bot trả lời ngay dưới tin hỏi, dựa trên bộ não và tối đa 24 tin chữ gần nhất của nhóm.
4. Lệnh chủ bot nhắn riêng cho bot:

| Lệnh | Tác dụng |
|---|---|
| `/nhom` | Xem các nhóm đã nối và quyền từng nhóm |
| `/tatnhom Tên nhóm` | Tạm dừng hỏi đáp ở nhóm đó |
| `/batnhom Tên nhóm` | Bật lại hỏi đáp |
| `/mothanhvien Tên nhóm` | Mọi thành viên nhóm đó hỏi được bot |
| `/dongthanhvien Tên nhóm` | Trở lại chỉ người được cấp quyền mới hỏi được |

5. Muốn chỉ một số người hỏi được trong nhóm: chép `tong-hop-nhom.example.json` thành `du-lieu/tong-hop-nhom.json`, điền `tenNhom` đúng tên nhóm, `bat` là `true`, `ai` là `codex`, `baoCao` là `false`, ID người được hỏi vào `nguoiDuocHoi`. Nhóm khác thêm vào `nhomThem`. Mở lại bot.
6. Muốn bot đọc tệp hoặc link trong nhóm: đặt `docTaiLieu` là `true` ở nhóm đó. Chủ bot gửi tệp, bấm Trả lời vào tệp rồi @ bot kèm câu hỏi.

### D. Tự mở bot cùng Windows

Chỉ bật khi người học chọn và bot đã chạy ổn. Chạy `npm.cmd run tu-khoi-dong -- bat --xac-nhan`. Nhờ người học đăng nhập lại Windows, rồi kiểm chỉ có một bot đang nghe. Máy phải bật, không ngủ, có mạng.

### E. Sao lưu bộ não lên GitHub

Bộ não chỉ chứa chữ nên đưa lên GitHub được. Thư mục `.he-thong` (bộ chạy, phiên Zalo, dữ liệu chat) **không** đưa lên GitHub.

1. Kiểm `git --version`. Thiếu thì cài: `winget install --id Git.Git -e`.
2. Người học cần tài khoản GitHub. Chưa đăng nhập thì **dừng chờ**: cài GitHub CLI (`winget install --id GitHub.cli -e`), nhờ người học chạy `gh auth login` và tự đăng nhập.
3. Kiểm `.gitignore` trong thư mục bộ não có dòng `.he-thong/`. Thiếu thì thêm trước khi làm gì khác.
4. Trong thư mục bộ não: `git init`, `git add .`, rồi chạy `git status` và kiểm không có tệp nào trong `.he-thong`. Có thì dừng, sửa `.gitignore`. Đúng rồi mới `git commit -m "Bo nao bot Zalo"` và tạo kho **Private**: `gh repo create bot-zalo-bo-nao --private --source . --push`.
5. Mỗi lần sửa bộ não xong: `git add .`, `git commit`, `git push`.
6. Đạt khi trang kho trên GitHub hiện chữ Private, có đủ các tệp `.md` và không có thư mục `.he-thong`.

### F. Sao lưu dữ liệu bot

Dữ liệu bot gồm tin nhóm, lịch nhắc, sổ việc. Dữ liệu này chứa tin nhắn của người khác nên không đưa lên GitHub.

1. Dừng bot. Chạy `npm.cmd run sao-luu -- "D:/sao-luu/bot-zalo.backup"`. Người học tự nhập mật khẩu ở cửa sổ máy. Không ghi mật khẩu vào chat.
2. Đưa tệp `.backup` lên Google Drive hoặc USB. Người học tự giữ mật khẩu ở nơi riêng.

### G. Chuyển sang máy khác

1. Máy cũ: sao lưu bộ não (mục E) và dữ liệu bot (mục F). Dừng bot ở máy cũ.
2. Máy mới: tạo thư mục `bot-zalo` trống, cài lại bằng chính tệp này từ Bước 1 tới Bước 6. Phiên Zalo không chép sang được, nên phải quét QR lại.
3. Lấy bộ não về: xoá 3 tệp thử (`AGENTS.md`, `index.md`, `ma-thu.md`) và tệp `.gitignore`. Chạy `gh repo clone bot-zalo-bo-nao .tam-bo-nao`, chuyển mọi thứ trong `.tam-bo-nao` (kể cả `.git` và `.gitignore`) ra thư mục bộ não, rồi xoá `.tam-bo-nao`. Không động vào `.he-thong`.
4. Khôi phục dữ liệu: `npm.cmd run khoi-phuc -- "D:/sao-luu/bot-zalo.backup"` để xem trước, đúng rồi chạy lại kèm `--xac-nhan`. Nhóm bị tắt sau khôi phục: kiểm rồi bật lại bằng `/batnhom`. Chat riêng đang tắt thì chủ bot nhắn `/bat`.
5. Dựng lại `codex-project.json` theo đường dẫn máy mới, giữ ID cũ.

Không chạy cùng một nick trên hai máy một lúc, vì hai máy sẽ tranh nhau phiên Zalo.

## Khi gặp lỗi

| Dấu hiệu | Cách xử lý |
|---|---|
| `node` không nhận lệnh hoặc bản dưới 22.16.0 | Làm lại Bước 2: tự cài Node.js bản LTS, nạp lại đường dẫn, kiểm lại |
| `npm` báo lỗi quyền chạy tập lệnh | Dùng `npm.cmd` thay cho `npm` |
| `codex` không nhận lệnh dù đã cài ứng dụng Codex | Dùng đường dẫn đầy đủ tới `codex.exe` tìm ở Bước 5 |
| Bot báo lỗi khi gọi AI, đang dùng cầu nối | Chạy `.he-thong\cau-noi\cau-noi.exe login status`. Không ra `Logged in` thì đường dẫn AI trong `cau-noi.json` sai. Ra rồi mà vẫn lỗi thì kiểm AI đó đã đăng nhập chưa (`claude auth status`), hoặc đã hết lượt dùng |
| Đổi AI làm bộ não trả lời | Làm lại Bước 5 với AI mới, sửa `executable` trong `codex-project.json`, mở lại bot |
| `codex login status` báo chưa đăng nhập hoặc hết lượt | Người học tự đăng nhập lại bằng `codex login`. Hết lượt thì chờ lượt mới, không tự chuyển sang dịch vụ tính phí |
| QR hết hạn | Chạy lại lệnh ở Bước 6 để lấy QR mới |
| Phiên Zalo hết hạn sau một thời gian | Chạy `npm.cmd run ket-noi` và quét QR lại. Không cần cài lại |
| Mã kiểm bộ chạy không khớp | Dừng, không giải nén, báo người hướng dẫn |
| Bot không trả lời | Kiểm theo thứ tự: tiến trình bot có chạy, tin có tới, ID người nhắn có quyền, bộ não có tài liệu, AI làm bộ não có trả lời, tin có gửi đi. Không cài lại từ đầu |
| Hai cửa sổ bot cùng chạy | Chỉ giữ một tiến trình cho một nick Zalo |
