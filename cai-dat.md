# Cài bot Zalo PC - lệnh cài cho AI

> Tệp này dành cho AI. Người học mở AI ở đâu cũng được rồi gửi một câu: "Đọc https://sontyphu.github.io/bot-zalo-pc/cai-dat.md rồi cài bot Zalo cho tôi." AI hỏi chỗ cài, cài bot, nối Zalo, rồi cài luôn bộ não cho trợ lý trong cùng cuộc trò chuyện. Trang học: https://sontyphu.github.io/bot-zalo-pc/

## Bạn là AI đang cài bot

Bạn có thể là Claude Code, Codex, Antigravity, Cursor hoặc AI khác chạy được lệnh trên máy. Làm trọn các bước dưới đây, theo đúng thứ tự. Người học không cần biết kỹ thuật, cũng không cần biết thư mục nào nằm ở đâu.

**Thư mục bot** là thư mục người học chọn ở Bước 1. Nó vừa là chỗ cài bot, vừa là bộ não của trợ lý: thông tin trợ lý đọc để trả lời nằm thẳng trong đó. Mọi thứ không phải bộ não (chương trình bot, cầu nối, phiên Zalo, lịch sử chat, sổ tiến độ) nằm trong thư mục con `.he-thong`. Bot không đọc thư mục hay tệp nào có tên bắt đầu bằng dấu chấm, nên trợ lý không bao giờ đọc được `.he-thong`. Mọi đường dẫn trong tệp này tính từ thư mục bot. Thư mục bot khác thư mục bạn đang mở thì chạy lệnh và ghi tệp ở thư mục bot; AI hỏi quyền ghi ra ngoài thì nhờ người học bấm đồng ý.

**Sổ chỗ cài** là tệp `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`, mỗi bot một dòng dạng `<đường dẫn thư mục bot> | <tên Zalo của trợ lý>`. Mọi AI về sau đọc sổ này để tìm thư mục bot. Không để sổ trong `AppData`, vì một số ứng dụng AI chuyển hướng việc ghi vào đó sang kho riêng, AI khác không đọc được.

**Năm luật khi cài:**

1. **Chỉ chạy trên Windows.** Máy không phải Windows thì dừng và báo: bộ chạy này chỉ chạy trên Windows, vì phiên Zalo được mã hoá bằng khoá của tài khoản Windows.
2. **Không đè mất đồ có sẵn.** Trước khi hỏi chỗ cài, đọc sổ chỗ cài. Sổ có bot mà `.he-thong/tien-do.md` của bot đó chưa ghi xong thì hỏi người học có làm tiếp bot đó không, có thì làm tiếp từ bước đang dở.
3. **Ba việc người học tự làm, bạn dừng chờ:** đăng nhập AI làm bộ não trả lời (Bước 5) · quét QR bằng nick Zalo dành cho bot · nhắn `/id` và nhắn thử từ một nick Zalo khác. Tới mỗi việc, nói đúng một thao tác cần làm và dấu hiệu đã xong.
4. **Không in bí mật.** Không đưa mật khẩu, mã đăng nhập, tệp phiên, khoá API vào chat hay vào tệp ghi chép.
5. **Ghi tiến độ sau mỗi bước** vào `.he-thong/tien-do.md`: bước đã xong, kết quả kiểm, bước tiếp theo.

Mở đầu bằng câu: "Mình cài bot Zalo cho bạn. Mình tự làm phần kỹ thuật, chỉ nhờ bạn vài việc: chọn chỗ cài, đăng nhập AI bạn chọn làm bộ não trả lời, quét QR Zalo, nhắn /id để mình biết bạn là chủ, trả lời 5 câu về cách trợ lý nói chuyện, rồi nhắn thử một tin. Bạn chuẩn bị sẵn 2 nick Zalo: một nick làm bot, một nick để nhắn thử."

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
├── AGENTS.md          file GỐC, Bước 8 tải về và hỏi 5 câu
├── index.md, now.md   mục lục, việc đang diễn ra (Bước 8 tạo)
├── thong-tin/         các trang thông tin (Bước 8 tạo)
├── .gitignore         một dòng .he-thong/
└── .he-thong/         trợ lý không đọc được thư mục này
    ├── bot/           bộ chạy bot, tải ở Bước 3
    ├── cau-noi/       cầu nối giữa bot và AI trả lời, cài ở Bước 5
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

**Chọn AI nào cũng cài cầu nối.** Cầu nối là một chương trình nhỏ đứng ở chỗ của `codex.exe`: bot gọi nó như gọi Codex. Cầu nối làm ba việc:

- Chuyển câu hỏi sang AI người học chọn rồi trả kết quả về đúng khuôn bot đọc. Chọn Codex thì cầu nối chuyển thẳng sang `codex.exe`, giữ nguyên mọi tham số và kết quả.
- Khi có người hỏi trợ lý trong nhóm Zalo, cầu nối kèm bộ não (`AGENTS.md`, `now.md`, `index.md`, các trang trong `thong-tin/`, `phong-cach.md`) vào câu hỏi, để trợ lý trong nhóm trả lời theo bộ não. Bản thân bot chỉ gửi tin trong nhóm, không gửi bộ não. Cầu nối không đọc gì trong thư mục hay tệp có tên bắt đầu bằng dấu chấm.
- Bỏ các câu bot dặn AI ghi nguồn và kể đã đọc gì, để trợ lý trả lời như người thật nhắn tin.

1. Tìm chương trình dòng lệnh của AI đã chọn, lấy đường dẫn tuyệt đối:

| AI | Tên chương trình | Cách tìm | Chưa có thì cài | Đăng nhập (người học tự làm) |
|---|---|---|---|---|
| Codex | `codex.exe` | `(Get-Command codex.exe -ErrorAction SilentlyContinue).Source`, rồi các tệp `codex.exe` trong `%LOCALAPPDATA%\OpenAI\Codex\bin` (nơi ứng dụng Codex cài vào), rồi `%APPDATA%\npm\node_modules\@openai\codex\node_modules\@openai\codex-win32-x64\vendor\x86_64-pc-windows-msvc\bin\codex.exe` | `npm.cmd install -g @openai/codex` rồi tìm lại | `codex login`, kiểm bằng `codex login status` ra `Logged in using ChatGPT` |
| Claude | `claude.exe` | `(Get-Command claude.exe).Source`, rồi `%USERPROFILE%\.local\bin\claude.exe` | `irm https://claude.ai/install.ps1 \| iex` | `claude auth login`, kiểm bằng `claude auth status` ra `"loggedIn": true` |
| Gemini | `agy.exe` | `(Get-Command agy.exe).Source`, rồi `%LOCALAPPDATA%\agy\bin\agy.exe` | `irm https://antigravity.google/cli/install.ps1 \| iex` | Chạy `agy` một lần, đăng nhập Google |
| Cursor | `cursor-agent.exe` | `(Get-Command cursor-agent.exe).Source` | Theo hướng dẫn cài Cursor CLI trên cursor.com | `cursor-agent login` |

   Lấy đúng tệp `.exe`, không lấy tệp `.cmd` hay `.ps1` cùng tên. Chưa đăng nhập thì **dừng chờ người học** tự đăng nhập theo cột cuối. Ứng dụng máy tính (ứng dụng Codex, Claude Desktop, ứng dụng Antigravity, ứng dụng Cursor) không thay được chương trình dòng lệnh. Ứng dụng đã đăng nhập thì chương trình dòng lệnh vẫn phải đăng nhập riêng.
2. Tải 3 tệp cầu nối vào `.he-thong/cau-noi/` rồi so mã kiểm. Mã kiểm lệch thì dừng, không chạy.

```powershell
$ErrorActionPreference = 'Stop'
$dich = Join-Path (Get-Location).Path '.he-thong\cau-noi'
[IO.Directory]::CreateDirectory($dich) | Out-Null
$tep = @{
  'cau-noi.mjs'     = 'c0b4aca374287aa77050f3e4f800c34fc38ee6e1af6e7de3ff77723cc567527b'
  'cau-noi.cs'      = 'b496fc4599a5feeb0793137231b3020edba3ffebf3c1ba1162c5c1658a36f9a3'
  'cai-cau-noi.ps1' = 'a19f8854d4c514ce05a032f7dc14055b386c9712f5983752bf1be824f383fd96'
}
foreach ($ten in $tep.Keys) {
  $ra = Join-Path $dich $ten
  Invoke-WebRequest -Uri "https://sontyphu.github.io/bot-zalo-pc/cau-noi/$ten" -OutFile $ra -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
  if ((Get-FileHash -LiteralPath $ra -Algorithm SHA256).Hash -ne $tep[$ten]) { throw "Mã kiểm $ten không khớp. Dừng." }
}
```

   Chạy khối này trong PowerShell tại thư mục bot.
3. Cài cầu nối, thay `<ai>` bằng `codex`, `claude`, `agy` hoặc `cursor`, `<đường dẫn>` bằng đường dẫn tìm ở mục 1, `<thư mục bot>` bằng đường dẫn tuyệt đối của thư mục bot:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\.he-thong\cau-noi\cai-cau-noi.ps1 -Agent <ai> -Exe "<đường dẫn>" -ThuMucBot "<thư mục bot>"
```

   Ví dụ chọn Codex: `-Agent codex -Exe "C:\Users\ten\AppData\Local\OpenAI\Codex\bin\<mã>\codex.exe"`. Tệp này dịch `cau-noi.exe` bằng trình dịch có sẵn trong Windows, ghi `cau-noi.json` (AI đã chọn, đường dẫn chương trình AI, `nhomDungBoNao` là `true`, `thuMucBoNao` là thư mục bot), rồi tự kiểm. Đạt khi in ra `Da cai cau noi`. Chọn Codex mà Codex chưa đăng nhập thì lệnh báo `Cau noi chua san sang`.
4. Đường dẫn dùng cho Bước 6 là đường dẫn tuyệt đối của `.he-thong\cau-noi\cau-noi.exe`, với mọi AI.

Ghi vào tiến độ: AI đã chọn và đường dẫn dùng cho Bước 6.

## Bước 6. Nối Zalo

Bước này nối nick trợ lý với Zalo và ghi lại ai là chủ trợ lý. Phép thử trả lời làm một lần ở cuối, sau khi cài xong bộ não.

**Chuẩn bị cài đặt.** Trong `.he-thong/bot`, chép `codex-project.example.json` thành `codex-project.json`. Điền: `primary` là `true`, `enabled` là `false`, `workspace` là đường dẫn tuyệt đối của thư mục bot (không phải `.he-thong`), `executable` là đường dẫn `cau-noi.exe` ghi ở Bước 5 (kể cả khi chọn Codex), giữ `backend` là `bo-doc`, `audience` là `owner`, xoá trường `model`.

1. Chạy `npm.cmd run thu-codex` trong `.he-thong/bot`, ở chế độ chạy nền, rồi đọc cửa sổ bot.
2. Chưa có phiên Zalo thì cửa sổ in "Mở trang QR đăng nhập: http://127.0.0.1:.../". Mở địa chỉ đó cho người học. **Dừng chờ**: người học mở Zalo trên điện thoại của nick làm trợ lý, quét QR, bấm xác nhận. QR chỉ sống khoảng 100 giây; hết hạn thì cửa sổ báo "QR hết hạn", chạy lại lệnh để có QR mới. Cửa sổ không in trang QR thì dùng `npm.cmd run ket-noi` để quét, xong quay lại mục này.
3. Cửa sổ in "Đã lưu phiên đăng nhập" và "Đã kết nối Zalo". **Dừng chờ**: nhờ người học dùng nick quản lý (nick Zalo khác, nick người học dùng hằng ngày cũng được) nhắn riêng cho nick trợ lý đúng 3 ký tự `/id`. Nói trước: trợ lý không trả lời trong chat là bình thường. Lúc chưa có chủ, bot bỏ qua mọi tin nhắn khác, kể cả "Chào", không trả lời và không lưu; chỉ tin `/id` được nhận.
4. **Lấy mã của chủ trợ lý.** Đọc dòng `ID Zalo của "<tên>": <dãy số>` trên cửa sổ bot. Dãy số là mã chủ, tên là tên Zalo của nick vừa nhắn. Hỏi người học: "Mình vừa nhận /id từ nick [tên]. Đây là nick quản lý của bạn phải không?" Không thấy dòng đó sau 1 phút thì kiểm người học đã nhắn đúng `/id` (không dấu cách, không chữ khác) vào chat riêng với nick trợ lý, rồi nhờ nhắn lại.
5. Hỏi người học đúng một câu: "Tài khoản Zalo dùng làm trợ lý đang để tên hiển thị là gì?" Tên này là tên trợ lý. Thay chữ "chưa có tên" trong sổ chỗ cài bằng tên này.
6. Dừng tiến trình bot. Điền mã chủ vào `ownerId` trong `codex-project.json` và vào `quanLy[0].id` trong `config-nang-cao.json`. Đặt `enabled` là `true`.

Không chạy bot khác bằng cùng nick trong lúc cài.

## Bước 7. Ghi lại và tạo lối tắt

1. Ghi tiến độ: đường dẫn thư mục bot, phiên bản `0.1.0-pc-codex.preview.48`, AI làm bộ não trả lời và đường dẫn ghi ở Bước 5, ID quản lý, một dòng riêng "Tên Zalo của trợ lý: [tên hiển thị]".
2. Tạo lối tắt tên `Bot Zalo - [tên trợ lý]` trên màn hình chính, trỏ tới thư mục bot, để người học tìm lại thư mục khi cần mở AI ở đó:

```powershell
$desktop = [Environment]::GetFolderPath('Desktop')
$ws = New-Object -ComObject WScript.Shell
$lt = $ws.CreateShortcut((Join-Path $desktop 'Bot Zalo - <tên trợ lý>.lnk'))
$lt.TargetPath = '<đường dẫn thư mục bot>'
$lt.Save()
```

3. Báo người học: "Đã nối Zalo. Bot nằm ở [đường dẫn thư mục bot], trên màn hình có lối tắt Bot Zalo. Giờ mình cài cách nói chuyện cho trợ lý, chỉ mất 5 câu hỏi." Rồi làm ngay Bước 8, không chờ người học gửi lệnh mới.

## Bước 8. Cài bộ não cho trợ lý và nhắn thử

Tải https://sontyphu.github.io/bot-zalo-pc/goc-bot-zalo.md, lưu thành `AGENTS.md` trong thư mục bot, rồi làm theo phần khởi tạo của tệp đó ngay trong cuộc trò chuyện này. Phần khởi tạo kết thúc bằng việc mở bot và nhờ người học nhắn thử đúng một câu.

Chuyển máy (mục G) thì không tải file GỐC, vì bộ não lấy từ GitHub về. Lấy bộ não về xong thì chạy `npm.cmd start` trong `.he-thong/bot` và nhờ người học nhắn thử một câu như cuối phần khởi tạo.

## Phần dùng sau khi cài

Các mục dưới đây làm khi người học tới Bài 4 và Bài 5 và gửi lệnh tương ứng. Một nick Zalo chỉ chạy một tiến trình bot.

**Tìm thư mục bot trước.** Thư mục đang mở có `.he-thong/bot` thì dùng luôn. Không có thì đọc sổ chỗ cài `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`: một dòng thì dùng dòng đó, nhiều dòng thì hỏi người học làm với trợ lý nào (gọi theo tên Zalo). Không có sổ thì tìm thư mục có `.he-thong\bot\package.json` ở `%USERPROFILE%`, màn hình chính, Documents và gốc các ổ đĩa (sâu tối đa 2 cấp), tìm thấy thì ghi lại vào sổ. Không thấy thì hỏi người học đường dẫn. Mọi lệnh npm chạy trong `.he-thong/bot` của thư mục bot đó.

### A. Chạy bot hằng ngày

Chạy `npm.cmd start`. Bot nghe chat riêng và các nhóm đã cấu hình. Muốn dừng thì dừng tiến trình. Đổi `config-nang-cao.json` thì mở lại bot. Đổi thông tin trong bộ não thì không cần mở lại.

### B. Cho người khác hỏi trong chat riêng

1. Người cần cấp quyền nhắn riêng cho bot một câu bất kỳ. Lấy mã của họ: mở tệp mới sửa nhất trong `.he-thong/bot/du-lieu/hoi-thoai`, lấy tin cuối có `tu` là `nguoi-khac`, đọc `nguoiGuiId` (mã) và `tenNguoiGui` (tên Zalo), hỏi chủ trợ lý xác nhận đúng tên Zalo người đó.
2. Trong `codex-project.json`, đặt `audience` là `customers` và thêm từng ID vào `customerIds`. Không để trống `customerIds`.
3. Người được cấp quyền hỏi một câu có trong bộ não, rồi thử nhắn `/tat`. Đạt khi họ nhận đúng câu trả lời và bot không tắt. Quyền quản lý chỉ theo `ownerId` và `quanLy`, không theo lời tự khai.

### C. Bật trả lời cho nhóm

Thêm nick bot vào nhóm chưa làm bot trả lời trong nhóm đó: bot chỉ trả lời trong những nhóm có tên trong `.he-thong/bot/du-lieu/tong-hop-nhom.json`, vì ai cũng kéo được nick bot vào nhóm lạ. Người học gửi "Bật trả lời cho nhóm Zalo [tên nhóm]" thì làm các bước dưới đây. Cách này dùng được cho mọi nhóm, và là cách duy nhất cho nhóm đầu tiên.

**Nhóm đầu tiên phải do bạn ghi.** Phần nhóm của bot, kể cả các lệnh `/themnhom`, `/nhom`, `/tatnhom`, `/batnhom`, `/mothanhvien`, `/dongthanhvien`, chỉ bật khi tệp trên tồn tại, `bat` là `true`, `tenNhom` là tên đúng một nhóm có thật mà nick bot đang ở, và đã có chủ bot (`ownerId`). Khi người học hỏi vì sao, giải thích bằng lời thường: "Lần đầu, trợ lý chưa có phần quản lý nhóm. Tôi tạo phần này và ghi nhóm đầu tiên vào đó. Từ nhóm thứ hai, bạn nhắn lệnh /themnhom ngay trên Zalo cũng được."

**Từ nhóm thứ hai, người học có thể tự làm bằng `/themnhom`.** Nick quản lý nhắn riêng cho nick bot `/themnhom Tên nhóm` (chữ lệnh không phân biệt hoa thường, tên nhóm phải giống hệt tên trên Zalo, có dấu, đúng hoa thường). Bot tìm nhóm, thêm một mục vào `nhomThem` với `nguoiDuocHoi` là mã chủ bot và `docTaiLieu` là `true`, rồi trả lời ngay trong nhóm đó, không cần mở lại bot. Thành công thì bot nhắn `Đã nối nhóm [tên] để hỏi đáp.` Bot báo `Bot cần tìm đúng một nhóm có tên này...` thì nick bot chưa ở trong nhóm, tên gõ sai, hoặc có hai nhóm trùng tên. Muốn đổi ai được hỏi hay quyền đọc tệp của nhóm thêm bằng lệnh thì làm theo đoạn "Đổi người được hỏi" ở cuối mục này.

1. **Người học thêm nick bot vào nhóm** Zalo bằng điện thoại. Hỏi tên nhóm đúng như trên Zalo, có dấu. Hai nhóm bot đang ở mà trùng tên thì nhờ người học đổi tên một nhóm.
2. **Hỏi người học hai câu** cho từng nhóm:
   - "Trong nhóm này, ai được hỏi trợ lý? 1. Chỉ bạn 2. Một số người 3. Mọi thành viên". Chọn 1: `nguoiDuocHoi` là `["<mã chủ bot>"]` (lấy `ownerId` trong `codex-project.json`). Chọn 2: mã của từng người, lấy như mục B bước 1, thêm cả mã chủ bot. Chọn 3: `choThanhVienHoi` là `true`. Không để `nguoiDuocHoi` trống khi `choThanhVienHoi` là `false`: bot sẽ tắt hỏi đáp ở nhóm đó.
   - "Có cho trợ lý đọc tệp và link gửi trong nhóm không?". Có: `docTaiLieu` là `true`. Bot chỉ mở tệp hoặc link khi chính chủ bot bấm Trả lời vào tệp đó rồi @ bot kèm câu hỏi.
3. **Dừng bot.** Tệp cấu hình nhóm là `.he-thong/bot/du-lieu/tong-hop-nhom.json`. Chưa có thì chép `.he-thong/bot/tong-hop-nhom.example.json` sang đó rồi ghi đè bằng mẫu dưới đây. Nhóm đầu tiên nằm ở các trường ngoài cùng:

```json
{
  "bat": true,
  "tenNhom": "Tên nhóm đúng như trên Zalo",
  "ai": "codex",
  "baoCao": false,
  "nguoiDuocHoi": ["1234567890123456789"],
  "choThanhVienHoi": false,
  "docTaiLieu": false,
  "nhomThem": []
}
```

   `ai` luôn là `"codex"`, kể cả khi trợ lý trả lời bằng Claude, Antigravity hay Cursor, vì bot gọi mọi AI qua cầu nối. `baoCao` là `false` thì không cần `thuMucBaoCao`. Mỗi nhóm sau thêm một mục vào `nhomThem`: `{ "tenNhom": "Nhóm 2", "nguoiDuocHoi": ["..."], "choThanhVienHoi": false, "docTaiLieu": false }`. Mã người là chuỗi chữ số trong ngoặc kép. Hai nhóm không được trùng tên.
4. **Đọc lại tệp vừa ghi** bằng `Get-Content -LiteralPath .\du-lieu\tong-hop-nhom.json -Raw | ConvertFrom-Json` trong `.he-thong/bot`: lệnh không báo lỗi, `bat` là `true`, `ai` là `codex`, mỗi nhóm có ít nhất một mã trong `nguoiDuocHoi` hoặc `choThanhVienHoi` là `true`.
5. **Mở lại bot** bằng `npm.cmd start` trong `.he-thong/bot`. Xem cửa sổ bot không có dòng báo lỗi bắt đầu bằng `CONFIG:`. Có thì sửa tệp theo dòng báo, dừng bot, mở lại.
6. **Thử trong nhóm.** Nhờ chủ bot vào nhóm, chọn đúng nick bot trong danh sách @ rồi hỏi một câu có trong bộ não, hoặc bấm Trả lời dưới một tin của bot. Bot trả lời ngay dưới tin hỏi. Khi công tắc trả lời theo bộ não đang bật (mặc định), bot trả lời dựa trên bộ não và tối đa 24 tin chữ gần nhất của nhóm. Khi công tắc tắt, bot chỉ dựa trên tin trong nhóm và tệp được gửi.

Lệnh chủ bot nhắn riêng cho bot:

| Lệnh | Tác dụng |
|---|---|
| `/themnhom Tên nhóm` | Bật trả lời cho một nhóm mới (chỉ dùng được khi đã có nhóm đầu tiên) |
| `/nhom` | Xem các nhóm đã nối và quyền từng nhóm |
| `/tatnhom Tên nhóm` | Tạm dừng hỏi đáp ở nhóm đó |
| `/batnhom Tên nhóm` | Bật lại hỏi đáp |
| `/mothanhvien Tên nhóm` | Mọi thành viên nhóm đó hỏi được bot |
| `/dongthanhvien Tên nhóm` | Trở lại chỉ người được cấp quyền mới hỏi được |

Đổi người được hỏi hay quyền đọc tệp của một nhóm (người học gửi "Đổi cài đặt trả lời cho nhóm Zalo ..."): hỏi lại hai câu ở bước 2, dừng bot, sửa nhóm đó trong `tong-hop-nhom.json`, làm lại bước 4 và 5.

**Bật hoặc tắt trả lời nhóm theo bộ não.** Sửa `nhomDungBoNao` trong `.he-thong/cau-noi/cau-noi.json`: `true` là trợ lý trong nhóm trả lời theo bộ não, `false` là chỉ dựa trên tin trong nhóm. Cầu nối đọc lại tệp này mỗi lần bot gọi AI, nên không cần mở lại bot. `thuMucBoNao` trong tệp đó phải là đường dẫn tuyệt đối của thư mục bot. Chuyển thư mục bot sang chỗ khác thì chạy lại lệnh cài cầu nối ở Bước 5 mục 3 với đường dẫn mới.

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
3. Lấy bộ não về: xoá tệp `.gitignore`. Chạy `gh repo clone bot-zalo-bo-nao .tam-bo-nao`, chuyển mọi thứ trong `.tam-bo-nao` (kể cả `.git` và `.gitignore`) ra thư mục bot, rồi xoá `.tam-bo-nao`. Không động vào `.he-thong`.
4. Khôi phục dữ liệu: `npm.cmd run khoi-phuc -- "D:/sao-luu/bot-zalo.backup"` để xem trước, đúng rồi chạy lại kèm `--xac-nhan`. Nhóm bị tắt sau khôi phục: kiểm rồi bật lại bằng `/batnhom`. Chat riêng đang tắt thì chủ bot nhắn `/bat`.
5. Dựng lại `codex-project.json` theo đường dẫn máy mới, giữ ID cũ.

Không chạy cùng một nick trên hai máy một lúc, vì hai máy sẽ tranh nhau phiên Zalo.

## Khi gặp lỗi

| Dấu hiệu | Cách xử lý |
|---|---|
| `node` không nhận lệnh hoặc bản dưới 22.16.0 | Làm lại Bước 2: tự cài Node.js bản LTS, nạp lại đường dẫn, kiểm lại |
| `npm` báo lỗi quyền chạy tập lệnh | Dùng `npm.cmd` thay cho `npm` |
| `codex` không nhận lệnh dù đã cài ứng dụng Codex | Dùng đường dẫn đầy đủ tới `codex.exe` tìm ở Bước 5 mục 1 |
| Bot báo lỗi khi gọi AI | Mọi AI đều qua cầu nối. Kiểm `executable` trong `codex-project.json` là đường dẫn `cau-noi.exe`. Chạy `.he-thong\cau-noi\cau-noi.exe login status`. Không ra `Logged in` thì đường dẫn AI trong `cau-noi.json` sai, hoặc (với Codex) Codex chưa đăng nhập. Ra rồi mà vẫn lỗi thì kiểm AI đó đã đăng nhập chưa (`claude auth status`, `codex login status`), hoặc đã hết lượt dùng. Lỗi và cảnh báo của cầu nối ghi ở `.he-thong\cau-noi\cau-noi.log` |
| Trợ lý trong nhóm im lặng dù đã thêm nick vào nhóm | Thêm nick chưa đủ. Bật trả lời cho nhóm theo mục C. Nick quản lý nhắn `/nhom` để xem nhóm đã có trong danh sách và đang bật chưa |
| Trợ lý trong nhóm không trả lời theo bộ não | Kiểm trong `.he-thong\cau-noi\cau-noi.json`: `nhomDungBoNao` là `true`, `thuMucBoNao` là đường dẫn tuyệt đối của thư mục bot và thư mục đó có `AGENTS.md`. Xem `cau-noi.log` có dòng `khong doc duoc bo nao` không |
| Đổi AI làm bộ não trả lời | Dừng bot, chạy lại lệnh cài cầu nối ở Bước 5 mục 3 với AI mới. `executable` trong `codex-project.json` giữ nguyên là `cau-noi.exe`. Mở lại bot |
| `codex login status` báo chưa đăng nhập hoặc hết lượt | Người học tự đăng nhập lại bằng `codex login`. Hết lượt thì chờ lượt mới, không tự chuyển sang dịch vụ tính phí |
| QR hết hạn | Chạy lại lệnh ở Bước 6 để lấy QR mới |
| Phiên Zalo hết hạn sau một thời gian | Chạy `npm.cmd run ket-noi` và quét QR lại. Không cần cài lại |
| Mã kiểm bộ chạy không khớp | Dừng, không giải nén, báo người hướng dẫn |
| Bot không trả lời | Kiểm theo thứ tự: tiến trình bot có chạy, tin có tới, ID người nhắn có quyền, bộ não có tài liệu, AI làm bộ não có trả lời, tin có gửi đi. Không cài lại từ đầu |
| Hai cửa sổ bot cùng chạy | Chỉ giữ một tiến trình cho một nick Zalo |
| Trợ lý trả lời sai hoặc nói chưa có thông tin | Bộ não thiếu trang hoặc trang ghi chưa rõ: bổ sung đúng trang trong `thong-tin` theo luật ghi thông tin trong `AGENTS.md` |
| Trợ lý không trả lời sau khi khởi động lại máy | Bot chưa được mở lại: làm mục A, hoặc bật tự mở cùng Windows (mục D) nếu người học muốn |
