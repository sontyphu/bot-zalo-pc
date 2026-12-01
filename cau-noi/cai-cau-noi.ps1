# Cai cau noi: dich cau-noi.exe tu ma nguon cau-noi.cs va ghi cau-noi.json.
# Dung: powershell -ExecutionPolicy Bypass -File cai-cau-noi.ps1 -Agent claude -Exe "C:\...\claude.exe" -ThuMucBot "C:\...\bot-zalo" [-Model sonnet]
# -Agent codex: -Exe la duong dan codex.exe that; cau noi chuyen thang loi goi sang codex.exe.
# -ThuMucBot: thu muc bot (noi co AGENTS.md). Bo trong thi lay thu muc chua .he-thong\cau-noi.
param(
  [Parameter(Mandatory = $true)][ValidateSet('claude', 'agy', 'cursor', 'codex')][string]$Agent,
  [Parameter(Mandatory = $true)][string]$Exe,
  [string]$ThuMucBot = '',
  [string]$Model = ''
)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Test-Path -LiteralPath $Exe -PathType Leaf)) { throw "Khong tim thay $Exe" }
$Exe = (Resolve-Path -LiteralPath $Exe).Path
if ((Split-Path -Leaf $Exe) -ieq 'cau-noi.exe') { throw '-Exe phai la chuong trinh AI that, khong phai cau-noi.exe.' }

if (-not $ThuMucBot) {
  $heThong = Split-Path -Parent $here
  if ((Split-Path -Leaf $heThong) -ne '.he-thong') { throw 'Thieu -ThuMucBot (duong dan thu muc bot).' }
  $ThuMucBot = Split-Path -Parent $heThong
}
if (-not (Test-Path -LiteralPath $ThuMucBot -PathType Container)) { throw "Khong tim thay thu muc bot $ThuMucBot" }
$ThuMucBot = (Resolve-Path -LiteralPath $ThuMucBot).Path

$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path $csc)) { $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe' }
if (-not (Test-Path $csc)) { throw 'Khong tim thay trinh dich C# cua Windows (csc.exe).' }
& $csc /nologo /target:exe /out:"$here\cau-noi.exe" "$here\cau-noi.cs"
if ($LASTEXITCODE -ne 0) { throw 'Dich cau-noi.exe loi.' }

$node = (Get-Command node.exe -ErrorAction Stop).Source
[IO.File]::WriteAllText("$here\node-path.txt", $node)

$cfg = [ordered]@{ agent = $Agent; exe = $Exe; timeoutSeconds = 110; nhomDungBoNao = $true; thuMucBoNao = $ThuMucBot }
if ($Model) { $cfg.model = $Model }
[IO.File]::WriteAllText("$here\cau-noi.json", ($cfg | ConvertTo-Json))

& "$here\cau-noi.exe" login status
if ($LASTEXITCODE -ne 0) { throw 'Cau noi chua san sang.' }
"Da cai cau noi: $here\cau-noi.exe"
