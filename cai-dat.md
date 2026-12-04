# Cài bot Zalo PC - lệnh cài cho AI

> Tệp này dành cho AI. Lần cài đầu, người học gửi một câu lệnh lời thường kèm link tệp này: AI tải tệp về, hỏi chỗ cài, cài bot, nối Zalo rồi dừng. Bộ não cho trợ lý cài ở Bài 2, bằng một câu lệnh riêng theo `goc-bot-zalo.md`. Cài xong, bản chép của tệp này nằm ở `.he-thong/huong-dan/cai-dat.md` trong thư mục bot (Bước 7 mục 4). Về sau người học chỉ gửi câu lệnh lời thường như "Mở lại trợ lý Zalo của tôi..." kèm câu "Hướng dẫn chi tiết có sẵn trong thư mục trợ lý trên máy tôi": AI làm theo bản trên máy, không đọc hướng dẫn trên web. Trang học: https://sontyphu.github.io/bot-zalo-pc/

## Tìm thư mục bot trước

Làm phần này trước mọi việc ở "Phần dùng sau khi cài". Khi cài mới (Bước 1 tới Bước 7) thì chỉ đọc sổ chỗ cài để xét luật 2, chưa có thư mục bot để tìm.

Tìm theo thứ tự, dừng ở chỗ tìm thấy đầu tiên:

1. Bạn đang đọc tệp này ở `<thư mục>\.he-thong\huong-dan\cai-dat.md` thì thư mục bot là `<thư mục>`, thư mục cha hai cấp của tệp.
2. Thư mục đang mở có `.he-thong/bot`.
3. Sổ chỗ cài `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`, mỗi dòng `<đường dẫn thư mục bot> | <tên Zalo của trợ lý>`. Một dòng thì dùng dòng đó. Nhiều dòng thì hỏi người học làm với trợ lý nào, gọi theo tên Zalo.
4. Lối tắt `Bot Zalo - <tên trợ lý>.lnk` trên màn hình chính: thư mục bot là đích của lối tắt (đọc bằng `(New-Object -ComObject WScript.Shell).CreateShortcut('<đường dẫn lối tắt>').TargetPath`).
5. Tìm thư mục có `.he-thong\bot\package.json` ở `%USERPROFILE%` (mặc định là `%USERPROFILE%\bot-zalo`), màn hình chính, Documents và gốc các ổ đĩa, sâu tối đa 2 cấp.
6. Vẫn không thấy thì hỏi người học đường dẫn.

Tìm thấy bằng cách 4, 5 hoặc 6 mà sổ chưa có dòng đó thì ghi thêm vào sổ. Mọi đường dẫn trong tệp này tính từ thư mục bot, mọi lệnh npm chạy trong `.he-thong/bot` của thư mục đó. Đọc `AGENTS.md` của thư mục bot trước khi sửa gì trong bộ não. Thư mục bot không có `.he-thong/huong-dan/` thì làm mục I (Chép hướng dẫn vào máy) trước.

## Bạn là AI đang cài bot

Bạn có thể là Claude Code, Codex hoặc AI khác chạy được lệnh trên máy. Bạn là AI khác thì vẫn cài được, nhưng trợ lý chỉ trả lời được bằng Claude hoặc ChatGPT (Codex), xem Bước 5. Làm trọn các bước dưới đây, theo đúng thứ tự. Người học không cần biết kỹ thuật, cũng không cần biết thư mục nào nằm ở đâu.

**Thư mục bot** là thư mục người học chọn ở Bước 1. Nó vừa là chỗ cài bot, vừa là bộ não của trợ lý: thông tin trợ lý đọc để trả lời nằm thẳng trong đó. Mọi thứ không phải bộ não (chương trình bot, cầu nối, phiên Zalo, lịch sử chat, sổ tiến độ) nằm trong thư mục con `.he-thong`. Bot không đọc thư mục hay tệp nào có tên bắt đầu bằng dấu chấm, nên trợ lý không bao giờ đọc được `.he-thong`. Mọi đường dẫn trong tệp này tính từ thư mục bot. Thư mục bot khác thư mục bạn đang mở thì chạy lệnh và ghi tệp ở thư mục bot; AI hỏi quyền ghi ra ngoài thì nhờ người học bấm đồng ý.

**Sổ chỗ cài** là tệp `%USERPROFILE%\.bot-zalo-pc\noi-cai.txt`, mỗi bot một dòng dạng `<đường dẫn thư mục bot> | <tên Zalo của trợ lý>`. Mọi AI về sau đọc sổ này để tìm thư mục bot. Không để sổ trong `AppData`, vì một số ứng dụng AI chuyển hướng việc ghi vào đó sang kho riêng, AI khác không đọc được.

**Năm luật khi cài:**

1. **Chỉ chạy trên Windows.** Máy không phải Windows thì dừng và báo: bộ chạy này chỉ chạy trên Windows, vì phiên Zalo được mã hoá bằng khoá của tài khoản Windows.
2. **Không đè mất đồ có sẵn.** Trước khi hỏi chỗ cài, đọc sổ chỗ cài. Sổ có bot mà `.he-thong/tien-do.md` của bot đó chưa ghi xong thì hỏi người học có làm tiếp bot đó không, có thì làm tiếp từ bước đang dở.
3. **Ba việc người học tự làm, bạn dừng chờ:** đăng nhập AI làm bộ não trả lời (Bước 5) · quét QR bằng Zalo Bot (tài khoản Zalo phụ dành cho bot) · nhắn `/id` từ Zalo Quản Lý (tài khoản Zalo khác Zalo Bot). Tới mỗi việc, nói đúng một thao tác cần làm và dấu hiệu đã xong.
4. **Không in bí mật.** Không đưa mật khẩu, mã đăng nhập, tệp phiên, khoá API vào chat hay vào tệp ghi chép.
5. **Ghi tiến độ sau mỗi bước** vào `.he-thong/tien-do.md`: bước đã xong, kết quả kiểm, bước tiếp theo.

Mở đầu bằng câu: "Mình cài bot Zalo cho bạn. Mình tự làm phần kỹ thuật, chỉ nhờ bạn vài việc: chọn chỗ cài, đăng nhập AI bạn chọn làm bộ não trả lời, quét QR Zalo, nhắn /id để mình biết bạn là chủ. Cài xong, bạn sang Bài 2 để cài bộ não cho trợ lý. Bạn chuẩn bị sẵn 2 tài khoản Zalo: Zalo Bot là tài khoản phụ làm trợ lý, Zalo Quản Lý là tài khoản bạn dùng hằng ngày để nhắn thử và điều khiển trợ lý."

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
├── AGENTS.md          file GỐC, tải về khi cài bộ não (Bài 2)
├── index.md, now.md   mục lục, việc đang diễn ra (tạo khi cài bộ não)
├── thong-tin/         các trang thông tin (tạo khi cài bộ não)
├── .gitignore         một dòng .he-thong/
└── .he-thong/         trợ lý không đọc được thư mục này
    ├── bot/           bộ chạy bot, tải ở Bước 3
    ├── python/        phần đọc ảnh và tệp, cài ở Bước 4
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
$url = 'https://sontyphu.github.io/bot-zalo-pc/downloads/bot-zalo-pc-codex-48-6.zip'
$sha256 = '3ab18ebbd2019e534e3a409514f528ad721090684e5f28a801b7f97f483670b5'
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
if ($version -ne '0.1.0-pc-codex.preview.48.6') { throw 'Sai phiên bản.' }
[IO.Directory]::Move($staging, $destination)
[IO.File]::Delete($archive)
[IO.Directory]::Delete($work)
```

Đã có thư mục `.he-thong/bot`: chạy `node verify.mjs` trong đó, khớp thì dùng lại và sang Bước 4. Tải lỗi, mạng chặn hoặc mã kiểm không khớp: dừng, ghi đúng lỗi, không tìm gói ở nguồn khác.

## Bước 4. Cài thư viện và phần đọc ảnh, tệp

Trong `.he-thong/bot`:

```powershell
node verify.mjs
npm.cmd ci --omit=dev --ignore-scripts --no-audit --no-fund
npm.cmd run init
npm.cmd run check
```

Đạt khi `verify.mjs` báo file khớp manifest và `check` không báo lỗi.

**Cài phần đọc ảnh và tệp.** Làm luôn, không hỏi người học. Bot cần Python kèm bộ đọc ảnh, PDF để đọc thứ người nhắn gửi qua Zalo. Khối dưới đây đặt một bản Python riêng vào `.he-thong/python`, chỉ bot dùng. Không cần quyền quản trị, không sửa PATH, không dùng Python có sẵn trên máy (lệnh `python` trên Windows thường chỉ là lối tắt rỗng mở Microsoft Store). Tải khoảng 40 MB, chiếm khoảng 80 MB. Không tự cài Python bằng `winget` hay `pip`.

Chạy trong PowerShell tại thư mục bot:

```powershell
$ErrorActionPreference = 'Stop'
$cc = Join-Path $env:TEMP 'cai-bo-doc.ps1'
Invoke-WebRequest -Uri 'https://sontyphu.github.io/bot-zalo-pc/cong-cu/cai-bo-doc.ps1' -OutFile $cc -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
if ((Get-FileHash -LiteralPath $cc -Algorithm SHA256).Hash -ne '3757431e04a823c5a10337a01f443695eb4187696315f02dde916722771acab2') { throw 'Mã kiểm công cụ cài phần đọc ảnh và tệp không khớp. Dừng.' }
powershell.exe -NoProfile -ExecutionPolicy Bypass -File $cc -ThuMucBot (Get-Location).Path
```

Đạt khi in `Da cai bo doc anh va tep.` hoặc `Da co bo doc anh va tep, dung lai. Khong tai gi.`. Công cụ so mã kiểm từng gói trước khi giải nén và tự chạy thử. Rớt mạng giữa chừng thì chạy lại đúng khối này: gói đã tải đủ không tải lại. Chạy lại một lần vẫn lỗi thì ghi đúng lỗi vào tiến độ rồi làm tiếp Bước 5, không chặn phần nối Zalo. Bước 6 mục 7 sẽ báo người học.

## Bước 5. Chọn AI làm bộ não trả lời

Bộ não trả lời là AI soạn câu trả lời cho từng tin nhắn Zalo. Bot gửi cho AI này câu hỏi kèm thông tin đọc được trong bộ não, AI trả lời, bot gửi lại qua Zalo. AI này chạy ở chế độ không có công cụ nào: không đọc tệp, không chạy lệnh, không lên mạng. Chính bot đọc tệp hộ nó.

Hỏi người học: "Anh/chị muốn trợ lý trả lời bằng AI nào? Thường chọn chính AI anh/chị đang dùng. 1. Claude (Claude Code) 2. ChatGPT (Codex)". Người học không rõ thì chọn AI bạn đang là nếu bạn là Claude Code hoặc Codex; bạn là AI khác thì hỏi người học đang có tài khoản Claude hay ChatGPT. Người học muốn dùng Gemini (Antigravity) hay Cursor thì nói rõ: hai AI này không dùng được cho trợ lý, vì cầu nối không chuyển được ảnh sang hai AI này, nên khách gửi ảnh thì trợ lý không xem được. Mời người học chọn Claude hoặc ChatGPT.

**Chọn AI nào cũng cài cầu nối.** Cầu nối là một chương trình nhỏ đứng ở chỗ của `codex.exe`: bot gọi nó như gọi Codex. Cầu nối làm ba việc:

- Chuyển câu hỏi sang AI người học chọn rồi trả kết quả về đúng khuôn bot đọc. Chọn Codex thì cầu nối chuyển thẳng sang `codex.exe`, giữ nguyên mọi tham số và kết quả.
- Khi có người hỏi trợ lý trong nhóm Zalo, cầu nối kèm bộ não (`AGENTS.md`, `now.md`, `index.md`, các trang trong `thong-tin/`, `phong-cach.md`) vào câu hỏi, để trợ lý trong nhóm trả lời theo bộ não. Bản thân bot chỉ gửi tin trong nhóm, không gửi bộ não. Cầu nối không đọc gì trong thư mục hay tệp có tên bắt đầu bằng dấu chấm.
- Bỏ các câu bot dặn AI ghi nguồn và kể đã đọc gì, để trợ lý trả lời như người thật nhắn tin.

1. Tìm chương trình dòng lệnh của AI đã chọn, lấy đường dẫn tuyệt đối:

| AI | Tên chương trình | Cách tìm | Chưa có thì cài | Lệnh đăng nhập (bạn chạy, người học đăng nhập trong trình duyệt) |
|---|---|---|---|---|
| Codex | `codex.exe` | `(Get-Command codex.exe -ErrorAction SilentlyContinue).Source`, rồi các tệp `codex.exe` trong `%LOCALAPPDATA%\OpenAI\Codex\bin` (nơi ứng dụng Codex cài vào), rồi `%APPDATA%\npm\node_modules\@openai\codex\node_modules\@openai\codex-win32-x64\vendor\x86_64-pc-windows-msvc\bin\codex.exe` | `npm.cmd install -g @openai/codex` rồi tìm lại | `codex login`, kiểm bằng `codex login status` ra `Logged in using ChatGPT` |
| Claude | `claude.exe` | `(Get-Command claude.exe).Source`, rồi `%USERPROFILE%\.local\bin\claude.exe` | `irm https://claude.ai/install.ps1 \| iex` | `claude auth login`, kiểm bằng `claude auth status` ra `"loggedIn": true` |

   Lấy đúng tệp `.exe`, không lấy tệp `.cmd` hay `.ps1` cùng tên. Chưa đăng nhập thì tự chạy lệnh đăng nhập ở cột cuối, ở chế độ chạy nền. Lệnh mở trang đăng nhập trong trình duyệt; lệnh chỉ in địa chỉ thì mở địa chỉ đó trong trình duyệt. **Dừng chờ người học** đăng nhập tài khoản AI trong trình duyệt rồi quay lại chat. Lệnh không chạy được ở chế độ chạy nền (đòi bấm phím hay dán mã trong cửa sổ) thì mở lệnh đó trong một cửa sổ riêng bằng `Start-Process powershell -ArgumentList '-NoExit','-Command','<lệnh>'` và nói người học làm theo cửa sổ và trang đăng nhập vừa hiện. Không nhờ người học tự gõ lệnh. Xong thì kiểm lại bằng lệnh kiểm ở cột cuối. Ứng dụng máy tính (ứng dụng Codex, Claude Desktop) không thay được chương trình dòng lệnh. Ứng dụng đã đăng nhập thì chương trình dòng lệnh vẫn phải đăng nhập riêng; nói với người học: "trợ lý cần đăng nhập riêng để tự soạn câu trả lời", không nói "dòng lệnh".
2. Tải 3 tệp cầu nối vào `.he-thong/cau-noi/` rồi so mã kiểm. Mã kiểm lệch thì dừng, không chạy.

```powershell
$ErrorActionPreference = 'Stop'
$dich = Join-Path (Get-Location).Path '.he-thong\cau-noi'
[IO.Directory]::CreateDirectory($dich) | Out-Null
$tep = @{
  'cau-noi.mjs'     = 'd31298a4f44ba1a51a3e8bbc887197049c2cfaaf7dc695b0968452f200077bd5'
  'cau-noi.cs'      = 'b496fc4599a5feeb0793137231b3020edba3ffebf3c1ba1162c5c1658a36f9a3'
  'cai-cau-noi.ps1' = 'd028473911c59b440d300ddb3d7ab8613ddc2db8c7a2f33b6ce6d84172914de9'
}
foreach ($ten in $tep.Keys) {
  $ra = Join-Path $dich $ten
  Invoke-WebRequest -Uri "https://sontyphu.github.io/bot-zalo-pc/cau-noi/$ten" -OutFile $ra -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
  if ((Get-FileHash -LiteralPath $ra -Algorithm SHA256).Hash -ne $tep[$ten]) { throw "Mã kiểm $ten không khớp. Dừng." }
}
```

   Chạy khối này trong PowerShell tại thư mục bot.
3. Cài cầu nối, thay `<ai>` bằng `codex` hoặc `claude`, `<đường dẫn>` bằng đường dẫn tìm ở mục 1, `<thư mục bot>` bằng đường dẫn tuyệt đối của thư mục bot:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\.he-thong\cau-noi\cai-cau-noi.ps1 -Agent <ai> -Exe "<đường dẫn>" -ThuMucBot "<thư mục bot>"
```

   Ví dụ chọn Codex: `-Agent codex -Exe "C:\Users\ten\AppData\Local\OpenAI\Codex\bin\<mã>\codex.exe"`. Tệp này dịch `cau-noi.exe` bằng trình dịch có sẵn trong Windows, ghi `cau-noi.json` (AI đã chọn, đường dẫn chương trình AI, `nhomDungBoNao`, `thuMucBoNao` là thư mục bot), rồi tự kiểm. `nhomDungBoNao` là công tắc trả lời nhóm theo bộ não: cài lần đầu thì là `true`, cài lại hay đổi AI thì giữ giá trị đang có. `cau-noi.json` hỏng hoặc giá trị không phải `true`/`false` thì tệp này đặt `false` để giữ kín thông tin nội bộ và in một dòng `CANH BAO`. Đạt khi in ra `Da cai cau noi`. Dòng cuối `Tra loi nhom theo bo nao: dang bat` hoặc `dang tat` là trạng thái thực. Chọn Codex mà Codex chưa đăng nhập thì lệnh báo `Cau noi chua san sang`.
4. Đường dẫn dùng cho Bước 6 là đường dẫn tuyệt đối của `.he-thong\cau-noi\cau-noi.exe`, với mọi AI.

Ghi vào tiến độ: AI đã chọn và đường dẫn dùng cho Bước 6.

## Bước 6. Nối Zalo

Bước này nối Zalo Bot với Zalo và ghi lại ai là chủ trợ lý. Phép thử trả lời làm một lần ở cuối, sau khi cài xong bộ não.

**Chuẩn bị cài đặt.** Trong `.he-thong/bot`, chép `codex-project.example.json` thành `codex-project.json`. Điền: `primary` là `true`, `enabled` là `false`, `workspace` là đường dẫn tuyệt đối của thư mục bot (không phải `.he-thong`), `executable` là đường dẫn `cau-noi.exe` ghi ở Bước 5 (kể cả khi chọn Codex), giữ `backend` là `bo-doc`, `audience` là `owner`, xoá trường `model`.

1. Chạy `npm.cmd run thu-codex` trong `.he-thong/bot`, ở chế độ chạy nền, rồi đọc cửa sổ bot.
2. Chưa có phiên Zalo thì cửa sổ in "Mở trang QR đăng nhập: http://127.0.0.1:.../". Mở địa chỉ đó cho người học. **Dừng chờ**: người học mở Zalo trên điện thoại của Zalo Bot, quét QR, bấm xác nhận. QR chỉ sống khoảng 100 giây; hết hạn thì cửa sổ báo "QR hết hạn", chạy lại lệnh để có QR mới. Cửa sổ không in trang QR thì dùng `npm.cmd run ket-noi` để quét, xong quay lại mục này.
3. Cửa sổ in "Đã lưu phiên đăng nhập" và "Đã kết nối Zalo". **Dừng chờ**: nhờ người học dùng Zalo Quản Lý (tài khoản Zalo khác Zalo Bot, tài khoản người học dùng hằng ngày cũng được) nhắn riêng cho Zalo Bot đúng 3 ký tự `/id`. Nói trước: trợ lý không trả lời trong chat là bình thường. Lúc chưa có chủ, bot bỏ qua mọi tin nhắn khác, kể cả "Chào", không trả lời và không lưu; chỉ tin `/id` được nhận.
4. **Lấy mã của chủ trợ lý.** Đọc dòng `ID Zalo của "<tên>": <dãy số>` trên cửa sổ bot. Dãy số là mã chủ, tên là tên Zalo của tài khoản vừa nhắn. Hỏi người học: "Mình vừa nhận /id từ tài khoản [tên]. Đây là Zalo Quản Lý của bạn phải không?" Không thấy dòng đó sau 1 phút thì kiểm người học đã nhắn đúng `/id` (không dấu cách, không chữ khác) vào chat riêng với Zalo Bot, rồi nhờ nhắn lại.
5. Hỏi người học đúng một câu: "Zalo Bot (tài khoản Zalo dùng làm trợ lý) đang để tên hiển thị là gì?" Tên này là tên trợ lý. Thay chữ "chưa có tên" trong sổ chỗ cài bằng tên này.
6. Dừng tiến trình bot. Điền mã chủ vào `ownerId` trong `codex-project.json` và vào `quanLy[0].id` trong `config-nang-cao.json`. Đặt `enabled` là `true`.
7. **Cho bot đọc thử một ảnh và một PDF.** Làm luôn, không hỏi người học. Chạy `npm.cmd run thu-doc` trong `.he-thong/bot`, chờ tối đa 3 phút. Lệnh tự tạo một PDF và một ảnh có số ngẫu nhiên, đọc bằng đúng đường bot dùng khi có người gửi tệp, gồm một lượt hỏi AI đã chọn, rồi xoá tệp thử. Đạt khi dòng cuối là `Đọc thử: đạt.`: ghi tiến độ "đọc ảnh và tệp: đạt". Chưa đạt thì xử lý theo dòng báo, rồi chạy lại lệnh một lần:
   - `Đọc PDF: chưa đạt` hoặc `Xử lý ảnh trên máy: chưa đạt`: làm lại phần cài đọc ảnh và tệp ở Bước 4.
   - `AI xem ảnh: chưa đạt` còn hai dòng kia đạt: kiểm AI đã đăng nhập và còn lượt.

   Vẫn chưa đạt thì không chặn việc cài: ghi tiến độ "đọc ảnh và tệp: chưa đạt" kèm dòng báo, làm tiếp Bước 7 và báo người học ở Bước 7 mục 5.

Không chạy bot khác bằng cùng Zalo Bot trong lúc cài.

## Bước 7. Ghi lại và tạo lối tắt

1. Ghi tiến độ: đường dẫn thư mục bot, phiên bản `0.1.0-pc-codex.preview.48.6`, AI làm bộ não trả lời và đường dẫn ghi ở Bước 5, ID quản lý, một dòng riêng "Tên Zalo của trợ lý: [tên hiển thị]".
2. Tạo lối tắt tên `Bot Zalo - [tên trợ lý]` trên màn hình chính, trỏ tới thư mục bot, để người học tìm lại thư mục khi cần mở AI ở đó:

```powershell
$desktop = [Environment]::GetFolderPath('Desktop')
$ws = New-Object -ComObject WScript.Shell
$lt = $ws.CreateShortcut((Join-Path $desktop 'Bot Zalo - <tên trợ lý>.lnk'))
$lt.TargetPath = '<đường dẫn thư mục bot>'
$lt.Save()
```

3. **Bật tự khởi động cùng Windows.** Làm luôn, không hỏi người học. Lúc này bot đang dừng (Bước 6 mục 6), đã có phiên Zalo lưu trên máy, `ownerId` đã điền và `enabled` là `true`. Trong `.he-thong/bot`:

```powershell
npm.cmd run tu-khoi-dong -- bat --xac-nhan
npm.cmd run tu-khoi-dong -- xem
```

   Đạt khi lệnh `xem` in: "Đã có mục tự khởi động cho bộ này. Chỉ chạy sau khi đăng nhập Windows, không bật bot ngay. Khi phiên hết hạn sẽ dừng, không tự mở QR." Ghi kết quả vào tiến độ.

   Lõi làm gì: `bat` tạo lối tắt `Winnet-Zalo-PC-<mã>.lnk` trong thư mục Startup của tài khoản Windows đang dùng (`[Environment]::GetFolderPath('Startup')`). Lối tắt chạy `node.exe "<thư mục bot>\.he-thong\bot\core\nang-cao\bot.mjs" start-tu-dong` trong cửa sổ thu nhỏ, mỗi lần người học đăng nhập Windows. Chế độ `start-tu-dong` làm đúng như `start` (nghe chat riêng và các nhóm trong `du-lieu/tong-hop-nhom.json`), chỉ khác một điểm: không bao giờ mở QR. Phiên Zalo hết hạn thì bot in "Phiên không dùng được. Tự khởi động không mở QR; chủ máy cần mở bot thủ công để kiểm đăng nhập." rồi dừng. `bat` không mở bot ngay. `bat` báo `STARTUP: Chưa có phiên đã lưu` thì Bước 6 chưa lưu được phiên: làm lại Bước 6 mục 2 và 3.

   **Không thêm cờ `--nhom`**, kể cả khi đã bật trả lời nhóm. Cờ đó tạo một lối tắt khác (`...-nhom.lnk`) chạy chế độ `giam-sat-nhom`: chỉ chạy phần nhóm (`start-nhom-tu-dong`), không có chat riêng, và tranh khoá chạy với bot chính. `start-tu-dong` đã nghe cả nhóm.

   **Không chạy trùng.** Lõi khoá theo thư mục cài: mở thêm một bot trên cùng `.he-thong/bot` thì bản sau báo `RUN: Bản cài đang chạy hoặc cổng khóa đang bận. Không mở thêm bản này.` rồi thoát. Bot được mở lại ở bước 10 phần khởi tạo của `goc-bot-zalo.md`, khi người học cài bộ não. Tự khởi động chỉ có tác dụng từ lần đăng nhập Windows sau.
4. **Chép hướng dẫn vào máy.** Làm luôn, không hỏi người học. Chạy khối ở mục I (Chép hướng dẫn vào máy) trong PowerShell tại thư mục bot: khối tải `cai-dat.md` và `nap-du-lieu.md` vào `.he-thong/huong-dan/` rồi kiểm tệp có nội dung. Từ đây mọi việc ở Bài 3, 4, 5 làm theo hai tệp trên máy. Ghi tiến độ: đã chép hướng dẫn, ngày dd/MM/yyyy. Tải lỗi thì ghi đúng lỗi vào tiến độ, báo người học, vẫn làm tiếp mục 5.
5. Báo người học: "Đã nối Zalo. Bot nằm ở [đường dẫn thư mục bot], trên màn hình có lối tắt Bot Zalo. Mình cũng đã bật chức năng tự chạy cùng máy tính: từ lần sau, mỗi khi bạn bật máy và đăng nhập Windows, trợ lý tự chạy, không cần nhờ AI mở. [câu về đọc ảnh và tệp] Phần cài bot đã xong. Bước tiếp theo là cài bộ não cho trợ lý: bạn gửi mình câu lệnh ở mục Bắt đầu cài đặt của Bài 2 (https://sontyphu.github.io/bot-zalo-pc/file-goc/)." Câu về đọc ảnh và tệp lấy theo kết quả Bước 6 mục 7. Đạt: "Mình đã cho trợ lý đọc thử một ảnh và một tệp PDF, trợ lý đọc được." Chưa đạt: "Trợ lý trả lời được tin chữ nhưng chưa đọc được ảnh và tệp. Khi nào tiện, bạn nhắn mình: Cài lại phần đọc ảnh và tệp cho trợ lý Zalo của tôi." Chưa đạt thì không nói đã cài đủ. Ghi tiến độ: đã xong phần cài bot, chờ cài bộ não. Rồi dừng. Không tự làm Bước 8, không tự tải `goc-bot-zalo.md`; chờ người học gửi câu lệnh đó.

## Bước 8. Cài bộ não (người học gửi câu lệnh riêng)

Phần này không làm trong lượt cài bot. Người học gửi câu lệnh riêng ở Bài 2, kèm link tải mẫu bộ não `goc-bot-zalo.md`. Khi đó AI làm theo phần khởi tạo của tệp đó: lưu tệp thành `AGENTS.md` trong thư mục bot, hỏi 5 câu, mở lại bot và nhờ người học nhắn thử.

Chuyển máy (mục G) thì không tải file GỐC, vì bộ não lấy từ GitHub về. Lấy bộ não về xong thì chạy `npm.cmd start` trong `.he-thong/bot` và nhờ người học dùng Zalo Quản Lý nhắn thử "Bạn là ai?" như bước 11 phần khởi tạo của `goc-bot-zalo.md`.

## Phần dùng sau khi cài

Các mục dưới đây làm khi người học gửi câu lệnh lời thường ở Bài 2, 3, 4, 5. Tìm thư mục bot theo phần "Tìm thư mục bot trước" ở đầu tệp. Một Zalo Bot chỉ chạy một tiến trình bot.

**Câu người học gửi và mục làm theo:**

| Người học nhờ | Làm theo |
|---|---|
| Mở hoặc mở lại trợ lý | Mục A |
| Cấp quyền hỏi trong chat riêng cho người vừa nhắn | Mục B |
| Bật trả lời cho một nhóm, đổi cài đặt một nhóm | Mục C |
| Bật hoặc tắt trả lời nhóm theo bộ não | Mục C, đoạn cuối |
| Xem, bật, tắt chức năng tự chạy cùng máy tính | Mục D |
| Sao lưu bộ não lên GitHub, đẩy bản mới lên | Mục E |
| Sao lưu dữ liệu bot | Mục F |
| Chuyển trợ lý sang máy này | Mục G |
| Cài lại cầu nối | Mục H |
| Cài lại phần đọc ảnh và tệp, hoặc trợ lý không đọc được ảnh và tệp | Mục L |
| Đổi câu từ chối nhắn cho người chưa được cấp quyền | Mục K |
| Xoá tin nhắn trợ lý đã lưu trên máy | Mục J |
| Trợ lý không trả lời, trả lời sai, gặp lỗi | Phần Khi gặp lỗi |
| Nạp tài liệu, điều cấm riêng, phong cách, câu nhắn thử, cập nhật thông tin | `.he-thong/huong-dan/nap-du-lieu.md` |

**Tìm và dừng tiến trình bot.** Bot có thể do Windows tự mở (mục D), không phải do bạn mở, nên mỗi khi cần "dừng bot" thì tìm tiến trình:

```powershell
Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -match 'bot\.mjs' } | Select-Object ProcessId, CommandLine
```

Bot tự mở có dòng lệnh chứa đường dẫn `.he-thong\bot` của thư mục bot và chữ `start-tu-dong`. Bot mở bằng npm có dòng lệnh `node core/nang-cao/bot.mjs start`, không ghi thư mục. Dừng bằng `Stop-Process -Id <ProcessId>`. Máy có nhiều bot mà không phân biệt được tiến trình nào của bot nào thì hỏi người học.

### A. Mở bot khi bot không chạy

Bình thường bot đã tự chạy sau khi người học đăng nhập Windows (mục D). Dùng mục này khi bot không chạy: người học đã tắt tự khởi động, phiên Zalo hết hạn nên bot tự dừng, hoặc cửa sổ bot bị đóng.

Chạy `npm.cmd start` trong `.he-thong/bot` ở chế độ chạy nền. Lệnh báo `RUN: Bản cài đang chạy hoặc cổng khóa đang bận. Không mở thêm bản này.` nghĩa là bot đang chạy sẵn: báo người học, không mở thêm. Phiên Zalo hết hạn thì `npm.cmd start` mở trang QR như Bước 6 mục 2: nhờ người học quét bằng Zalo Bot. Đạt khi cửa sổ in "Đã kết nối Zalo". Đổi `config-nang-cao.json` thì dừng rồi mở lại bot. Đổi thông tin trong bộ não thì không cần mở lại.

### B. Cho người khác hỏi trong chat riêng

1. Người cần cấp quyền nhắn riêng cho bot một câu bất kỳ. Bot nhắn lại câu từ chối, như vậy là bình thường. Lấy mã của họ: mở tệp mới sửa nhất trong `.he-thong/bot/du-lieu/hoi-thoai`, lấy tin cuối có `tu` là `nguoi-khac`, đọc `nguoiGuiId` (mã) và `tenNguoiGui` (tên Zalo), hỏi chủ trợ lý xác nhận đúng tên Zalo người đó.
2. Trong `codex-project.json`, đặt `audience` là `customers` và thêm từng ID vào `customerIds`. Không để trống `customerIds`.
3. Người được cấp quyền hỏi một câu có trong bộ não, rồi thử nhắn `/tat`. Đạt khi họ nhận đúng câu trả lời và bot không tắt. Quyền quản lý chỉ theo `ownerId` và `quanLy`, không theo lời tự khai.

### C. Bật trả lời cho nhóm

Thêm Zalo Bot vào nhóm chưa làm bot trả lời trong nhóm đó: bot chỉ trả lời trong những nhóm có tên trong `.he-thong/bot/du-lieu/tong-hop-nhom.json`, vì ai cũng kéo được Zalo Bot vào nhóm lạ. Người học gửi "Bật trả lời cho nhóm Zalo [tên nhóm]" thì làm các bước dưới đây. Cách này dùng được cho mọi nhóm, và là cách duy nhất cho nhóm đầu tiên.

**Nhóm đầu tiên phải do bạn ghi.** Phần nhóm của bot, kể cả các lệnh `/themnhom`, `/nhom`, `/tatnhom`, `/batnhom`, `/mothanhvien`, `/dongthanhvien`, chỉ bật khi tệp trên tồn tại, `bat` là `true`, `tenNhom` là tên đúng một nhóm có thật mà Zalo Bot đang ở, và đã có chủ bot (`ownerId`). Khi người học hỏi vì sao, giải thích bằng lời thường: "Lần đầu, trợ lý chưa có phần quản lý nhóm. Tôi tạo phần này và ghi nhóm đầu tiên vào đó. Từ nhóm thứ hai, bạn nhắn lệnh /themnhom ngay trên Zalo cũng được."

**Từ nhóm thứ hai, người học có thể tự làm bằng `/themnhom`.** Zalo Quản Lý nhắn riêng cho Zalo Bot `/themnhom Tên nhóm` (chữ lệnh không phân biệt hoa thường, tên nhóm phải giống hệt tên trên Zalo, có dấu, đúng hoa thường). Bot tìm nhóm, thêm một mục vào `nhomThem` với `nguoiDuocHoi` là mã chủ bot và `docTaiLieu` là `true`, rồi trả lời ngay trong nhóm đó, không cần mở lại bot. Thành công thì bot nhắn `Đã nối nhóm [tên] để hỏi đáp.` Bot báo `Bot cần tìm đúng một nhóm có tên này...` thì Zalo Bot chưa ở trong nhóm, tên gõ sai, hoặc có hai nhóm trùng tên. Muốn đổi ai được hỏi hay quyền đọc tệp của nhóm thêm bằng lệnh thì làm theo đoạn "Đổi người được hỏi" ở cuối mục này.

1. **Người học thêm Zalo Bot vào nhóm** Zalo bằng điện thoại. Hỏi tên nhóm đúng như trên Zalo, có dấu. Hai nhóm bot đang ở mà trùng tên thì nhờ người học đổi tên một nhóm.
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

   `ai` luôn là `"codex"`, kể cả khi trợ lý trả lời bằng Claude, vì bot gọi mọi AI qua cầu nối. `baoCao` là `false` thì không cần `thuMucBaoCao`. Mỗi nhóm sau thêm một mục vào `nhomThem`: `{ "tenNhom": "Nhóm 2", "nguoiDuocHoi": ["..."], "choThanhVienHoi": false, "docTaiLieu": false }`. Mã người là chuỗi chữ số trong ngoặc kép. Hai nhóm không được trùng tên.
4. **Đọc lại tệp vừa ghi** bằng `Get-Content -LiteralPath .\du-lieu\tong-hop-nhom.json -Raw | ConvertFrom-Json` trong `.he-thong/bot`: lệnh không báo lỗi, `bat` là `true`, `ai` là `codex`, mỗi nhóm có ít nhất một mã trong `nguoiDuocHoi` hoặc `choThanhVienHoi` là `true`.
5. **Mở lại bot** bằng `npm.cmd start` trong `.he-thong/bot`. Xem cửa sổ bot không có dòng báo lỗi bắt đầu bằng `CONFIG:`. Có thì sửa tệp theo dòng báo, dừng bot, mở lại.
6. **Thử trong nhóm.** Nhờ chủ bot vào nhóm, chọn đúng Zalo Bot trong danh sách @ rồi hỏi một câu có trong bộ não, hoặc bấm Trả lời dưới một tin của bot. Bot trả lời ngay dưới tin hỏi. Khi chức năng trả lời nhóm theo bộ não đang bật (mặc định), bot trả lời dựa trên bộ não và tối đa 24 tin chữ gần nhất của nhóm. Khi chức năng này tắt, bot chỉ dựa trên tin trong nhóm và tệp được gửi.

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

**Bật hoặc tắt trả lời nhóm theo bộ não.** Sửa `nhomDungBoNao` trong `.he-thong/cau-noi/cau-noi.json`: `true` là trợ lý trong nhóm trả lời theo bộ não, `false` là chỉ dựa trên tin trong nhóm. Cầu nối đọc lại tệp này mỗi lần bot gọi AI, nên không cần mở lại bot. `thuMucBoNao` trong tệp đó phải là đường dẫn tuyệt đối của thư mục bot. Chuyển thư mục bot sang chỗ khác thì chạy lại lệnh cài cầu nối ở Bước 5 mục 3 với đường dẫn mới. Không có `cau-noi.json`, hoặc tệp không có trường `nhomDungBoNao`, thì làm mục H trước.

### D. Tự khởi động cùng Windows

Đã bật sẵn ở Bước 7 mục 3. Mọi lệnh chạy trong `.he-thong/bot`:

| Việc | Lệnh | In ra khi đúng |
|---|---|---|
| Xem đang bật hay tắt | `npm.cmd run tu-khoi-dong -- xem` | Bật: "Đã có mục tự khởi động cho bộ này. Chỉ chạy sau khi đăng nhập Windows, không bật bot ngay. Khi phiên hết hạn sẽ dừng, không tự mở QR." Tắt: "Bộ này không tự bật cùng Windows." |
| Tắt | `npm.cmd run tu-khoi-dong -- tat --xac-nhan` | "Bộ này không tự bật cùng Windows." |
| Bật lại | `npm.cmd run tu-khoi-dong -- bat --xac-nhan` | "Đã có mục tự khởi động cho bộ này. ..." |

`bat` và `tat` bắt buộc có `--xac-nhan`. Không dùng cờ `--nhom` (lý do ở Bước 7 mục 3).

- **Tắt** chỉ xoá lối tắt khởi động. Bot đang chạy vẫn chạy, phiên Zalo và dữ liệu giữ nguyên. Người học muốn dừng luôn thì dừng tiến trình (đầu phần này).
- **Bật lại** không mở bot ngay. Bot chưa chạy thì làm thêm mục A. Bật cần phiên Zalo đã lưu: báo `STARTUP: Chưa có phiên đã lưu` thì làm mục A, nhờ người học quét QR, rồi bật lại.
- **Kiểm sau khi đăng nhập lại Windows**: chạy `xem`, rồi tìm tiến trình bot. Đạt khi lối tắt đang bật và có đúng một tiến trình `bot.mjs` có chữ `start-tu-dong`.
- Báo người học bằng lời thường. Phân biệt với lệnh `/tat` trên Zalo: `/tat` chỉ làm trợ lý ngừng trả lời, chương trình vẫn chạy; tắt tự khởi động là bỏ việc tự chạy khi bật máy.
- Bot chỉ chạy khi người học đã đăng nhập Windows (máy bật mà còn ở màn hình đăng nhập thì bot chưa chạy), máy không ngủ và có mạng.

### E. Sao lưu bộ não lên GitHub

Bộ não chỉ chứa chữ nên đưa lên GitHub được. Thư mục `.he-thong` (bộ chạy, phiên Zalo, dữ liệu chat) **không** đưa lên GitHub.

1. Kiểm `git --version`. Thiếu thì cài: `winget install --id Git.Git -e`.
2. Người học cần tài khoản GitHub. Chưa đăng nhập thì cài GitHub CLI (`winget install --id GitHub.cli -e`), rồi tự chạy `gh auth login --hostname github.com --git-protocol https --web` ở chế độ chạy nền. Lệnh in một mã 8 ký tự và địa chỉ `https://github.com/login/device`. Mở địa chỉ đó trong trình duyệt, gửi người học mã, rồi **dừng chờ** người học đăng nhập GitHub, nhập mã, bấm xác nhận. Lệnh đòi bấm Enter hay chọn mục trong cửa sổ thì mở lệnh trong một cửa sổ riêng như Bước 5 mục 1. Không nhờ người học tự gõ lệnh. Xong thì chạy `gh auth setup-git`; đạt khi `gh auth status` báo đã đăng nhập.
3. Kiểm `.gitignore` trong thư mục bot có dòng `.he-thong/`. Thiếu thì thêm trước khi làm gì khác.
4. Trong thư mục bot: `git init`, `git add .`, rồi chạy `git status` và kiểm không có tệp nào trong `.he-thong`. Có thì dừng, sửa `.gitignore`. Đúng rồi mới `git commit -m "Bo nao bot Zalo"` và tạo kho **Private**: `gh repo create bot-zalo-bo-nao --private --source . --push`.
5. Mỗi lần sửa bộ não xong: `git add .`, `git commit`, `git push`.
6. Đạt khi trang kho trên GitHub hiện chữ Private, có đủ các tệp `.md` và không có thư mục `.he-thong`.

### F. Sao lưu dữ liệu bot

Dữ liệu bot gồm tin nhóm, lịch nhắc, sổ việc. Dữ liệu này chứa tin nhắn của người khác nên không đưa lên GitHub.

1. Dừng bot. Chạy `npm.cmd run sao-luu -- "D:/sao-luu/bot-zalo.backup"`. Người học tự nhập mật khẩu ở cửa sổ máy. Không ghi mật khẩu vào chat.
2. Đưa tệp `.backup` lên Google Drive hoặc USB. Người học tự giữ mật khẩu ở nơi riêng.

### G. Chuyển sang máy khác

1. Máy cũ: sao lưu bộ não (mục E) và dữ liệu bot (mục F). Tắt tự khởi động (mục D, `tat --xac-nhan`) rồi dừng bot ở máy cũ. Không tắt tự khởi động thì lần sau máy cũ đăng nhập Windows, bot lại chạy và tranh phiên Zalo với máy mới.
2. Máy mới: cài lại bằng chính tệp này từ Bước 1 tới Bước 7, bỏ qua Bước 8. Làm cả phần đọc ảnh và tệp (Bước 4, Bước 6 mục 7) và Bước 7 mục 4 (chép hướng dẫn vào máy). Phần đọc ảnh và tệp cài mới trên máy mới, không chép từ máy cũ và không nằm trong bản sao lưu. Ở Bước 7 mục 5, không nhắc người học sang Bài 2 cài bộ não, mà làm tiếp mục 3 dưới đây. Phiên Zalo không chép sang được, nên phải quét QR lại.
3. Lấy bộ não về: xoá tệp `.gitignore`. Chạy `gh repo clone bot-zalo-bo-nao .tam-bo-nao`, chuyển mọi thứ trong `.tam-bo-nao` (kể cả `.git` và `.gitignore`) ra thư mục bot, rồi xoá `.tam-bo-nao`. Không động vào `.he-thong`.
4. Khôi phục dữ liệu: `npm.cmd run khoi-phuc -- "D:/sao-luu/bot-zalo.backup"` để xem trước, đúng rồi chạy lại kèm `--xac-nhan`. Câu từ chối riêng (mục K) nằm trong bản sao lưu nên về theo. Bản sao lưu làm trước khi đặt câu riêng thì không có câu đó, khôi phục xong làm lại mục K. Nhóm bị tắt sau khôi phục: kiểm rồi bật lại bằng `/batnhom`. Chat riêng đang tắt thì chủ bot nhắn `/bat`.
5. Dựng lại `codex-project.json` theo đường dẫn máy mới, giữ ID cũ.

Không chạy cùng một Zalo Bot trên hai máy một lúc, vì hai máy sẽ tranh nhau phiên Zalo.

### H. Cài lại cầu nối

Dùng khi cầu nối hỏng, hoặc `cau-noi.json` thiếu hay không có trường `nhomDungBoNao`. Chỉ thay cầu nối, giữ nguyên phiên Zalo, `config-nang-cao.json`, `du-lieu/tong-hop-nhom.json`, `du-lieu/cau-tu-choi.txt`, bộ não và mọi cài đặt khác. Công tắc `nhomDungBoNao` đang có cũng được giữ, nên không xoá `cau-noi.json` trước khi cài lại.

1. **Ghi lại AI đang dùng.** Đọc `.he-thong/cau-noi/cau-noi.json`: lấy `agent`, `exe` và `model` nếu có. Không có tệp này thì lấy AI và đường dẫn AI ghi trong `.he-thong/tien-do.md`. `exe` không còn tồn tại thì tìm lại theo Bước 5 mục 1.
2. **Dừng bot** (tìm tiến trình như đầu phần này). Bot đang chạy thì `cau-noi.exe` có thể đang bị dùng, dịch đè sẽ lỗi.
3. **Làm Bước 5 mục 2 và 3** với AI và đường dẫn vừa ghi, `-ThuMucBot` là đường dẫn tuyệt đối của thư mục bot, thêm `-Model <model>` nếu bước 1 có. Tệp tải về ghi đè tệp cũ. Đạt khi in `Da cai cau noi`.
4. **Kiểm `codex-project.json`**: `executable` phải là đường dẫn tuyệt đối của `.he-thong\cau-noi\cau-noi.exe`. Khác thì sửa đúng trường đó, không sửa trường khác.
5. **Kiểm `cau-noi.json`**: `nhomDungBoNao` khớp dòng `Tra loi nhom theo bo nao` vừa in, `thuMucBoNao` là thư mục bot. Không tự đổi công tắc này. Lệnh có in `CANH BAO` thì báo người học: cài đặt cũ bị hỏng nên chức năng trả lời nhóm theo bộ não đã để tắt cho an toàn, muốn bật thì gửi câu bật ở Bài 4. Mở lại bot theo mục A. Công tắc đang bật và bot đã bật trả lời nhóm thì nhờ người học hỏi trong nhóm một câu chỉ bộ não mới biết.

Báo người học: "Đã cài lại cầu nối. Chức năng trả lời trong nhóm theo bộ não đang [bật hoặc tắt, theo dòng lệnh vừa in]. Các cài đặt khác giữ nguyên."

### I. Chép hướng dẫn vào máy

Hai tệp hướng dẫn cho AI nằm trong `.he-thong/huong-dan/` của thư mục bot: `cai-dat.md` (tệp này) và `nap-du-lieu.md`. Trợ lý không đọc được chỗ này, người học không cần mở. Làm mục này khi cài (Bước 7 mục 4) và khi thư mục bot chưa có hai tệp đó. Tải lại thì ghi đè, không đổi cài đặt hay bộ não.

Chạy trong PowerShell tại thư mục bot:

```powershell
$ErrorActionPreference = 'Stop'
$dich = Join-Path (Get-Location).Path '.he-thong\huong-dan'
if (-not (Test-Path -LiteralPath (Join-Path (Get-Location).Path '.he-thong'))) { throw 'Chưa ở thư mục bot. Dừng.' }
[IO.Directory]::CreateDirectory($dich) | Out-Null
foreach ($ten in 'cai-dat.md', 'nap-du-lieu.md') {
  $ra = Join-Path $dich $ten
  Invoke-WebRequest -Uri "https://sontyphu.github.io/bot-zalo-pc/$ten" -OutFile $ra -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 60
  if ((Get-Item -LiteralPath $ra).Length -lt 2000 -or -not (Get-Content -LiteralPath $ra -TotalCount 1).StartsWith('# ')) { throw "Tệp $ten tải về không đúng. Dừng." }
}
Get-ChildItem -LiteralPath $dich | Select-Object Name, Length
```

Đạt khi lệnh không báo lỗi và in đủ hai tệp.

Ghi tiến độ: đã chép hướng dẫn, ngày dd/MM/yyyy.

### J. Xoá tin đã lưu

Tin chat riêng và tin của nhóm chưa bật trả lời nằm chung ở `.he-thong/bot/du-lieu/hoi-thoai`. Tin của nhóm đã bật nằm ở `.he-thong/bot/du-lieu/tin-nhom`, mỗi nhóm một thư mục `<mã nhóm>`. Bản sao ảnh và tệp người nhắn đã gửi nằm ở `.he-thong/bot/du-lieu/nguon-codex`, mỗi cuộc trò chuyện một thư mục, giữ tối đa 30 ngày. Làm lần lượt:

1. **Hỏi.** Người học muốn xoá tin chat riêng, tin trong nhóm hay cả hai. Nói rõ: xoá tin chat riêng thì tin của nhóm chưa bật lưu cùng chỗ cũng mất.
2. **Xác nhận.** Báo sẽ xoá bao nhiêu tệp, trợ lý không còn nhớ các cuộc trò chuyện đó, tin đã xoá không lấy lại được, ảnh và tệp người nhắn đã gửi cũng bị xoá khỏi máy nên trợ lý không đọc lại được, tin trên ứng dụng Zalo vẫn còn. **Dừng chờ** người học đồng ý.
3. **Dừng đúng bot này** (tìm tiến trình như đầu phần này). Không phân biệt được bot nào thì hỏi, không dừng bừa. Kiểm bot đã dừng rồi mới làm tiếp.
4. **Kiểm đường dẫn.** Lấy đường dẫn tuyệt đối của từng thư mục và tệp sắp xoá, kể cả các thư mục con trong `nguon-codex`: phải nằm trong thư mục bot, không phải lối tắt hay thư mục nối sang chỗ khác. Sai thì dừng, không xoá.
5. **Xoá nội dung đã chọn.** Tin chat riêng: chỉ xoá tệp bên trong `hoi-thoai`. Tin nhóm: trong từng `tin-nhom/<mã nhóm>` chỉ xoá tệp tên dạng `YYYY-MM-DD.json`, ví dụ `2026-01-31.json`, và **giữ** tệp `bat-dau.txt`. Bản sao ảnh và tệp: xoá mọi thư mục con bên trong `nguon-codex/<mã>`, giữ chính thư mục `<mã>`. Giữ mọi thư mục khác. Không đụng tệp khác trong `du-lieu`, bộ não, phiên Zalo hay cài đặt.
6. **Mở lại bot** theo mục A và kiểm bot chạy: cửa sổ in "Đã kết nối Zalo".

Đạt khi các tệp đã chọn không còn, các thư mục con trong `nguon-codex` không còn, mỗi `bat-dau.txt` có trước khi xoá vẫn còn và bot đang chạy. Báo người học đã xoá loại tin nào, bao nhiêu tệp.

### K. Đổi câu từ chối

Người chưa được cấp quyền nhắn riêng thì bot gửi một câu từ chối. Câu mặc định: "Dạ, em chưa được phép hỗ trợ trong cuộc trò chuyện này. Anh/chị vui lòng liên hệ người phụ trách giúp em ạ." Câu riêng nằm trong `.he-thong/bot/du-lieu/cau-tu-choi.txt`. Bot đọc tệp này mỗi lần cần từ chối, nên đổi xong có hiệu lực ngay, không cần mở lại bot. Nhóm chưa bật trả lời vẫn im lặng, không dùng câu này.

1. **Hỏi câu mới** nếu người học chưa đưa. Câu tối đa 500 ký tự, phần dài hơn bot sẽ cắt. Dài hơn thì nhờ người học rút gọn.
2. **Đọc lại nguyên văn câu đó cho người học. Dừng chờ** người học xác nhận.
3. **Ghi tệp bằng UTF-8.** Ghi trong PowerShell tại thư mục bot:

```powershell
$tep = Join-Path (Get-Location).Path '.he-thong\bot\du-lieu\cau-tu-choi.txt'
if (-not (Test-Path -LiteralPath (Split-Path -Parent $tep))) { throw 'Chưa thấy thư mục dữ liệu của bot. Dừng.' }
$cau = @'
<câu mới>
'@
[IO.File]::WriteAllText($tep, $cau.Trim(), (New-Object Text.UTF8Encoding($false)))
[IO.File]::ReadAllText($tep)
```

4. **Kiểm.** Câu đọc lại giống hệt câu người học đã xác nhận, chữ có dấu không lỗi. Tệp rỗng, hỏng hoặc sai mã hoá thì bot tự dùng câu mặc định. Nếu tiện, nhờ một người chưa được cấp quyền nhắn riêng cho Zalo Bot để xem câu thật.
5. **Muốn dùng lại câu ban đầu** thì xoá đúng tệp `cau-tu-choi.txt`.

Cài lại cầu nối, đổi AI và lệnh `/xoadulieu` không đụng tệp này. Sao lưu dữ liệu bot (mục F) có kèm tệp này.

### L. Cài lại phần đọc ảnh và tệp

Phần này đọc được ảnh, PDF, Word, Excel, tệp chữ và đường dẫn trang web. Trợ lý chưa nghe được tin thoại, chưa xem được video: người học hỏi thì nói thẳng, không cài thêm gì.

1. Làm lại phần cài đọc ảnh và tệp ở Bước 4. Bot đang chạy cũng làm được, không cần mở lại bot.
2. Chạy `npm.cmd run thu-doc` và xử lý như Bước 6 mục 7.
3. Đạt thì nhờ người học dùng Zalo Quản Lý gửi riêng cho Zalo Bot một ảnh có chữ và một tệp PDF. Đạt khi trợ lý trả lời đúng nội dung trong đó.

Nhóm không đọc tệp thì kiểm thêm mục C: nhóm phải có `docTaiLieu` là `true` và người hỏi phải là chủ bot.

## Khi gặp lỗi

Đọc `.he-thong/tien-do.md` trước để biết bản cài và AI đang dùng. Kiểm từng chặng, sửa đúng chỗ hỏng, giữ phiên Zalo và cài đặt đang có.

| Dấu hiệu | Cách xử lý |
|---|---|
| `node` không nhận lệnh hoặc bản dưới 22.16.0 | Làm lại Bước 2: tự cài Node.js bản LTS, nạp lại đường dẫn, kiểm lại |
| `npm` báo lỗi quyền chạy tập lệnh | Dùng `npm.cmd` thay cho `npm` |
| `codex` không nhận lệnh dù đã cài ứng dụng Codex | Dùng đường dẫn đầy đủ tới `codex.exe` tìm ở Bước 5 mục 1 |
| Bot báo lỗi khi gọi AI | Mọi AI đều qua cầu nối. Kiểm `executable` trong `codex-project.json` là đường dẫn `cau-noi.exe`. Chạy `.he-thong\cau-noi\cau-noi.exe login status`. Không ra `Logged in` thì đường dẫn AI trong `cau-noi.json` sai, hoặc (với Codex) Codex chưa đăng nhập. Ra rồi mà vẫn lỗi thì kiểm AI đó đã đăng nhập chưa (`claude auth status`, `codex login status`), hoặc đã hết lượt dùng. Lỗi và cảnh báo của cầu nối ghi ở `.he-thong\cau-noi\cau-noi.log` |
| Trợ lý trong nhóm im lặng dù đã thêm Zalo Bot vào nhóm | Thêm Zalo Bot chưa đủ. Bật trả lời cho nhóm theo mục C. Zalo Quản Lý nhắn `/nhom` để xem nhóm đã có trong danh sách và đang bật chưa |
| Trợ lý trong nhóm không trả lời theo bộ não | Kiểm trong `.he-thong\cau-noi\cau-noi.json`: `nhomDungBoNao` là `true` (là `false` thì người học đã tắt chức năng này, hỏi lại trước khi bật), `thuMucBoNao` là đường dẫn tuyệt đối của thư mục bot và thư mục đó có `AGENTS.md`. Xem `cau-noi.log` có dòng `khong doc duoc bo nao` không |
| Đổi AI làm bộ não trả lời | Dừng bot, làm Bước 5 mục 1, 2 và 3 với AI mới. `executable` trong `codex-project.json` giữ nguyên là `cau-noi.exe`. Mở lại bot. Công tắc trả lời nhóm theo bộ não giữ như trước khi đổi: báo người học đang bật hay tắt theo dòng cuối lệnh vừa in. Lệnh in `CANH BAO` thì báo như mục H bước 5 |
| `codex login status` báo chưa đăng nhập hoặc hết lượt | Chạy lại `codex login` như Bước 5 mục 1, người học đăng nhập lại trong trình duyệt. Hết lượt thì chờ lượt mới, không tự chuyển sang dịch vụ tính phí |
| Trợ lý báo chưa mở được, chưa xem được ảnh hoặc tệp người nhắn gửi | Làm mục L. Tệp nặng hơn 300 MB, tệp có mật khẩu hoặc đuôi lạ thì trợ lý không đọc được, không phải lỗi cài |
| QR hết hạn | Chạy lại lệnh ở Bước 6 để lấy QR mới |
| Phiên Zalo hết hạn sau một thời gian | Bot tự khởi động sẽ tự dừng, không mở QR. Làm mục A: `npm.cmd start` mở trang QR, người học quét lại bằng Zalo Bot. Không cần cài lại, không cần bật lại tự khởi động |
| `tu-khoi-dong` báo `STARTUP: Không đọc hoặc thay được mục tự khởi động` | Thường do lối tắt cũ trỏ tới đường dẫn khác, ví dụ Node.js đã cài lại ở chỗ khác hoặc thư mục bot bị chuyển. Mở thư mục `[Environment]::GetFolderPath('Startup')`, tìm tệp `Winnet-Zalo-PC-*.lnk` có đường dẫn trỏ vào thư mục bot này (đọc bằng `WScript.Shell` `CreateShortcut(...).Arguments`), xoá tệp đó rồi chạy lại `bat --xac-nhan` |
| Mã kiểm bộ chạy không khớp | Dừng, không giải nén, báo người hướng dẫn |
| Bot không trả lời | Kiểm theo thứ tự: tiến trình bot có chạy, tin có tới, ID người nhắn có quyền, bộ não có tài liệu, AI làm bộ não có trả lời, tin có gửi đi. Không cài lại từ đầu |
| Hai cửa sổ bot cùng chạy | Chỉ giữ một tiến trình cho một Zalo Bot. Lõi đã chặn hai bot trên cùng thư mục cài; hai bot cùng Zalo Bot thường là hai thư mục cài khác nhau hoặc hai máy. Tìm tiến trình (đầu Phần dùng sau khi cài), dừng bản thừa, và tắt tự khởi động ở bản thừa |
| Trợ lý trả lời sai hoặc nói chưa có thông tin | Bộ não thiếu trang hoặc trang ghi chưa rõ: bổ sung đúng trang trong `thong-tin` theo luật ghi thông tin trong `AGENTS.md` |
| Trợ lý không trả lời sau khi khởi động lại máy | Kiểm lần lượt: người học đã đăng nhập Windows chưa (máy bật mà còn ở màn hình đăng nhập thì bot chưa chạy); máy có đang ngủ không; `tu-khoi-dong -- xem` còn bật không (tắt thì bật lại theo mục D); có tiến trình `start-tu-dong` không. Không có tiến trình thì làm mục A. Phiên Zalo hết hạn thì bot tự dừng, không mở QR: mục A mở trang QR để người học quét lại |
