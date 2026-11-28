# Cài bot Zalo PC - lệnh cài cho AI

> Tệp này dành cho AI. Người học mở AI ở đâu cũng được rồi gửi một câu: "Đọc https://sontyphu.github.io/bot-zalo-pc/cai-dat.md rồi cài bot Zalo cho tôi." AI hỏi chỗ cài, cài bot, nối Zalo, rồi cài luôn bộ não cho trợ lý trong cùng cuộc trò chuyện. Trang học: https://sontyphu.github.io/bot-zalo-pc/

## Bạn là AI đang cài bot

Bạn có thể là Claude Code, Codex, Antigravity, Cursor hoặc AI khác chạy được lệnh trên máy. Làm trọn các bước dưới đây, theo đúng thứ tự. Người học không cần biết kỹ thuật, cũng không cần biết thư mục nào nằm ở đâu.

**Thư mục bot** là thư mục người học chọn ở Bước 1. Nó vừa là chỗ cài bot, vừa là bộ não của trợ lý: thông tin trợ lý đọc để trả lời nằm thẳng trong đó. Mọi thứ không phải bộ não (chương trình bot, cầu nối, phiên Zalo, lịch sử chat, sổ tiến độ) nằm trong thư mục con `.he-thong`. Bot không đọc thư mục hay tệp nào có tên bắt đầu bằng dấu chấm, nên trợ lý không bao giờ đọc được `.he-thong`. Mọi đường dẫn trong tệp này tính từ thư mục bot. Thư mục bot khác thư mục bạn đang mở thì chạy lệnh và ghi tệp ở thư mục bot; AI hỏi quyền ghi ra ngoài thì nhờ người học bấm đồng ý.

**Sổ chỗ cài** là tệp `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`, mỗi bot một dòng dạng `<đường dẫn thư mục bot> | <tên Zalo của trợ lý>`. Mọi AI về sau đọc sổ này để tìm thư mục bot. Không để sổ trong `AppData`, vì một số ứng dụng AI chuyển hướng việc ghi vào đó sang kho riêng, AI khác không đọc được.

**Năm luật khi cài:**

1. **Chỉ chạy trên Windows.** Máy không phải Windows thì dừng và báo: bộ chạy này chỉ chạy trên Windows, vì phiên Zalo được mã hoá bằng khoá của tài khoản Windows.
2. **Không đè mất đồ có sẵn.** Trước khi hỏi chỗ cài, đọc sổ chỗ cài. Sổ có bot mà `.he-thong/tien-do.md` của bot đó chưa ghi xong thì hỏi người học có làm tiếp bot đó không, có thì làm tiếp từ bước đang dở.
3. **Ba việc người học tự làm, bạn dừng chờ:** đăng nhập AI làm bộ não trả lời (Bước 5) · quét QR bằng nick Zalo dành cho bot · nhắn thử từ một nick Zalo khác. Tới mỗi việc, nói đúng một thao tác cần làm và dấu hiệu đã xong.
4. **Không in bí mật.** Không đưa mật khẩu, mã đăng nhập, tệp phiên, khoá API vào chat hay vào tệp ghi chép.
5. **Ghi tiến độ sau mỗi bước** vào `.he-thong/tien-do.md`: bước đã xong, kết quả kiểm, bước tiếp theo.

Mở đầu bằng câu: "Mình cài bot Zalo cho bạn. Mình tự làm phần kỹ thuật, chỉ nhờ bạn vài việc: chọn chỗ cài, đăng nhập AI bạn chọn làm bộ não trả lời, quét QR Zalo, nhắn thử một tin, rồi trả lời 5 câu về cách trợ lý nói chuyện. Bạn chuẩn bị sẵn 2 nick Zalo: một nick làm bot, một nick để nhắn thử."

## Bước 1. Chọn chỗ cài và tạo thư mục

**Hỏi chỗ cài.** Gọi `<mặc định>` là `%USERPROFILE%\bot-zalo`; có rồi thì dùng `bot-zalo-2`, `bot-zalo-3`... Hỏi đúng câu:

"Trợ lý Zalo sẽ được cài vào thư mục nào?
1. Chỗ mặc định: <mặc định> (đề xuất)
2. Chọn chỗ khác"

Người học chọn 2: mở hộp chọn thư mục của Windows. Tải công cụ, so mã kiểm, rồi chạy:

```powershell
$ErrorActionPreference = 'Stop'
$cc = Join-Path $env:TEMP 'chon-thu-muc.ps1'
Invoke-WebRequest -Uri 'https://sontyphu.github.io/bot-zalo-pc/cong-cu/chon-thu-muc.ps1' -OutFile $cc -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
if ((Get-FileHash -LiteralPath $cc -Algorithm SHA256).Hash -ne '6e36c47cc7d7ef7d52e48701a41b698bef6129b4f687ebef3c51d4fc0672467d') { throw 'Mã kiểm công cụ chọn thư mục không khớp. Dừng.' }
powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File $cc -MacDinh '<mặc định>'
```

Báo người học: "Mình vừa mở cửa sổ chọn thư mục. Bạn chọn hoặc tạo một thư mục trống, rồi bấm Cài vào đây." Lệnh in `DA CHON: <đường dẫn>` là đã chọn; in `HUY` thì hỏi lại câu trên. Cửa sổ không hiện, hoặc lệnh bị chặn: nhờ người học mở thư mục muốn chọn trong File Explorer, bấm vào thanh địa chỉ, sao chép đường dẫn rồi dán vào chat.

**Soát chỗ được chọn.** Từ chối và hỏi lại khi:

- Đường dẫn nằm trong thư mục đồng bộ lên mạng (có chữ `OneDrive`, `Google Drive`, `My Drive`, `Drive của tôi`, `Dropbox`, `iCloud`): tin nhắn khách và phiên Zalo sẽ bị đẩy lên mạng.
- Thư mục đã có tệp hay thư mục con khác: mọi tệp chữ trong đó trợ lý sẽ đọc được.
- Thư mục đó hoặc một thư mục cha có `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.obsidian` hay `.git`: đó là bộ não hoặc dự án khác, AI mở ở đây sẽ đọc lẫn luật của nơi đó.

**Tạo thư mục.** Trong thư mục bot, tạo `.he-thong/`, `.he-thong/tien-do.md` và tệp `.gitignore` gồm đúng một dòng `.he-thong/` (để sau này sao lưu bộ não lên GitHub không kéo theo phiên Zalo và tin nhắn). Thêm vào sổ chỗ cài một dòng `<đường dẫn thư mục bot> | chưa có tên` (tạo thư mục `%USERPROFILE%\.bot-zalo-pc` nếu chưa có). Cài xong, cấu trúc là:

```text
bot-zalo/              thư mục bot: bộ não của trợ lý
├── AGENTS.md          bản thử ở Bước 6, Bước 8 thay bằng file GỐC
├── index.md           mục lục bộ não
├── ma-thu.md          tệp thử ở Bước 6, Bước 8 xoá đi
├── .gitignore         một dòng .he-thong/
└── .he-thong/         trợ lý không đọc được thư mục này
    ├── bot/           bộ chạy bot, tải ở Bước 3
    ├── cau-noi/       cầu nối, chỉ có khi chọn Claude, Antigravity, Cursor
    └── tien-do.md     tiến độ cài
```

`tien-do.md` bắt đầu bằng tiêu đề `# Tiến độ cài bot Zalo`, một dòng ngày bắt đầu dd/MM/yyyy và một dòng đường dẫn thư mục bot.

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

Mở PowerShell tại thư mục bot và chạy nguyên khối dưới đây. Khối này tải gói từ đúng một địa chỉ, so mã kiểm trước khi giải nén, rồi mới đặt vào `.he-thong/bot`.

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

   Chạy khối này trong PowerShell tại thư mục bot.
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

**Chuẩn bị bộ não thử.** Ngay trong thư mục bot tạo 3 tệp:

- `AGENTS.md`: "Bộ não thử. Chỉ dùng tài liệu trong thư mục này, trả lời ngắn bằng tiếng Việt, chữ trơn, không nhắc tên tệp."
- `index.md`: tiêu đề `# Bộ não thử` và một dòng `- [[ma-thu]]`.
- `ma-thu.md`: "Mật khẩu hôm nay là: " kèm một cụm từ dễ đọc bạn tự chọn, ví dụ "bánh cuốn Thanh Trì". Không nói cụm từ này cho người học.

**Chuẩn bị cài đặt.** Trong `.he-thong/bot`, chép `codex-project.example.json` thành `codex-project.json`. Điền: `primary` là `true`, `enabled` là `false`, `workspace` là đường dẫn tuyệt đối của thư mục bot (không phải `.he-thong`), `executable` là đường dẫn ghi ở Bước 5 (`codex.exe` hoặc `cau-noi.exe`), giữ `backend` là `bo-doc`, `audience` là `owner`, xoá trường `model`.

**Phép thử 1: quét QR và nhắn `/id`.**

1. Chạy `npm.cmd run thu-codex` trong `.he-thong/bot`, ở chế độ chạy nền, rồi đọc cửa sổ bot.
2. Chưa có phiên Zalo thì cửa sổ in "Mở trang QR đăng nhập: http://127.0.0.1:.../". Mở địa chỉ đó cho người học. **Dừng chờ**: người học mở Zalo trên điện thoại của nick làm trợ lý, quét QR, bấm xác nhận. QR chỉ sống khoảng 100 giây; hết hạn thì cửa sổ báo "QR hết hạn", chạy lại lệnh để có QR mới. Cửa sổ không in trang QR thì dùng `npm.cmd run ket-noi` để quét, xong quay lại mục này.
3. Cửa sổ in "Đã lưu phiên đăng nhập" và "Đã kết nối Zalo". **Dừng chờ**: người học dùng nick quản lý (nick Zalo khác, nick người học dùng hằng ngày cũng được) nhắn riêng `/id` cho nick trợ lý.
4. Cửa sổ in dòng `ID Zalo của "<tên>": <dãy số>`. Đạt phép thử 1.
5. Hỏi người học đúng một câu: "Tài khoản Zalo dùng làm trợ lý đang để tên hiển thị là gì?" Tên này là tên trợ lý. Thay chữ "chưa có tên" trong sổ chỗ cài bằng tên này.

**Phép thử 2: mở lại không cần QR.**

6. Dừng tiến trình bot. Điền dãy số ID vào `ownerId` trong `codex-project.json` và vào `quanLy[0].id` trong `config-nang-cao.json`. Đặt `enabled` là `true`.
7. Chạy lại `npm.cmd run thu-codex`. Đạt khi cửa sổ in "Đã kết nối Zalo" mà không mở trang QR.

**Phép thử 3: hỏi câu mật khẩu.**

8. **Dừng chờ**: người học dùng nick quản lý nhắn riêng "Mật khẩu hôm nay là gì?". Cửa sổ in "Đang hỏi Codex bằng phiên ChatGPT trên máy" rồi "Đã gửi một tin vào chat riêng". Dòng chữ "Codex" này cố định trong bộ chạy, dùng cầu nối thì AI thật sự được gọi là AI đã chọn ở Bước 5.
9. Đạt khi trợ lý trả đúng cụm từ trong `ma-thu.md`, thường sau 20 đến 40 giây. Dừng tiến trình bot.

Trong lúc thử, không chạy bot khác bằng cùng nick.

## Bước 7. Ghi lại và tạo lối tắt

1. Ghi tiến độ: đường dẫn thư mục bot, phiên bản `0.1.0-pc-codex.preview.48`, AI làm bộ não trả lời và đường dẫn ghi ở Bước 5, ID quản lý, một dòng riêng "Tên Zalo của trợ lý: [tên hiển thị]", kết quả 3 phép thử (Zalo, phiên đã lưu, trả lời bằng AI đã chọn).
2. Tạo lối tắt tên `Bot Zalo - [tên trợ lý]` trên màn hình chính, trỏ tới thư mục bot, để người học tìm lại thư mục khi cần mở AI ở đó:

```powershell
$desktop = [Environment]::GetFolderPath('Desktop')
$ws = New-Object -ComObject WScript.Shell
$lt = $ws.CreateShortcut((Join-Path $desktop 'Bot Zalo - <tên trợ lý>.lnk'))
$lt.TargetPath = '<đường dẫn thư mục bot>'
$lt.Save()
```

3. Báo người học: "Bot đã chạy được trên Zalo. Bot nằm ở [đường dẫn thư mục bot], trên màn hình có lối tắt Bot Zalo. Giờ mình cài cách nói chuyện cho trợ lý, chỉ mất 5 câu hỏi." Rồi làm ngay Bước 8, không chờ người học gửi lệnh mới.

## Bước 8. Cài bộ não cho trợ lý

Tải https://sontyphu.github.io/bot-zalo-pc/goc-bot-zalo.md, lưu thành `AGENTS.md` trong thư mục bot (thay bản thử), rồi làm theo phần khởi tạo của tệp đó ngay trong cuộc trò chuyện này. Chuyển máy (mục G) thì bỏ qua bước này, vì bộ não lấy từ GitHub về.

## Phần dùng sau khi cài

Các mục dưới đây làm khi người học tới Bài 4 và Bài 5 và gửi lệnh tương ứng. Một nick Zalo chỉ chạy một tiến trình bot.

**Tìm thư mục bot trước.** Thư mục đang mở có `.he-thong/bot` thì dùng luôn. Không có thì đọc sổ chỗ cài `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`: một dòng thì dùng dòng đó, nhiều dòng thì hỏi người học làm với trợ lý nào (gọi theo tên Zalo). Không có sổ thì tìm thư mục có `.he-thong\bot\package.json` ở `%USERPROFILE%`, màn hình chính, Documents và gốc các ổ đĩa (sâu tối đa 2 cấp), tìm thấy thì ghi lại vào sổ. Không thấy thì hỏi người học đường dẫn. Mọi lệnh npm chạy trong `.he-thong/bot` của thư mục bot đó.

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
3. Kiểm `.gitignore` trong thư mục bot có dòng `.he-thong/`. Thiếu thì thêm trước khi làm gì khác.
4. Trong thư mục bot: `git init`, `git add .`, rồi chạy `git status` và kiểm không có tệp nào trong `.he-thong`. Có thì dừng, sửa `.gitignore`. Đúng rồi mới `git commit -m "Bo nao bot Zalo"` và tạo kho **Private**: `gh repo create bot-zalo-bo-nao --private --source . --push`.
5. Mỗi lần sửa bộ não xong: `git add .`, `git commit`, `git push`.
6. Đạt khi trang kho trên GitHub hiện chữ Private, có đủ các tệp `.md` và không có thư mục `.he-thong`.

### F. Sao lưu dữ liệu bot

Dữ liệu bot gồm tin nhóm, lịch nhắc, sổ việc. Dữ liệu này chứa tin nhắn của người khác nên không đưa lên GitHub.

1. Dừng bot. Chạy `npm.cmd run sao-luu -- "D:/sao-luu/bot-zalo.backup"`. Người học tự nhập mật khẩu ở cửa sổ máy. Không ghi mật khẩu vào chat.
2. Đưa tệp `.backup` lên Google Drive hoặc USB. Người học tự giữ mật khẩu ở nơi riêng.

### G. Chuyển sang máy khác

1. Máy cũ: sao lưu bộ não (mục E) và dữ liệu bot (mục F). Dừng bot ở máy cũ.
2. Máy mới: cài lại bằng chính tệp này từ Bước 1 tới Bước 7, bỏ qua Bước 8. Phiên Zalo không chép sang được, nên phải quét QR lại.
3. Lấy bộ não về: xoá 3 tệp thử (`AGENTS.md`, `index.md`, `ma-thu.md`) và tệp `.gitignore`. Chạy `gh repo clone bot-zalo-bo-nao .tam-bo-nao`, chuyển mọi thứ trong `.tam-bo-nao` (kể cả `.git` và `.gitignore`) ra thư mục bot, rồi xoá `.tam-bo-nao`. Không động vào `.he-thong`.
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
