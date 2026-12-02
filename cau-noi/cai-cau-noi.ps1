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

# Giu lua chon tra loi nhom theo bo nao cua lan cai truoc. Chua co tep hoac chua co truong thi bat.
# Tep hong hoac gia tri khong phai true/false thi tat, de khong lo thong tin noi bo.
$nhomDungBoNao = $true
$tepCfg = "$here\cau-noi.json"
if (Test-Path -LiteralPath $tepCfg) {
  try {
    $cu = ConvertFrom-Json ([IO.File]::ReadAllText($tepCfg))
    if ($cu -isnot [System.Management.Automation.PSCustomObject]) { throw 'khong phai doi tuong JSON' }
    $truong = $cu.PSObject.Properties['nhomDungBoNao']
    if ($truong) {
      if ($truong.Value -is [bool]) { $nhomDungBoNao = $truong.Value }
      else { $nhomDungBoNao = $false; 'CANH BAO: nhomDungBoNao trong cau-noi.json khong phai true hoac false. Da de tat cho an toan.' }
    }
  } catch {
    $nhomDungBoNao = $false
    'CANH BAO: cau-noi.json cu bi hong. Da de tat tra loi nhom theo bo nao cho an toan.'
  }
}

$cfg = [ordered]@{ agent = $Agent; exe = $Exe; timeoutSeconds = 110; nhomDungBoNao = $nhomDungBoNao; thuMucBoNao = $ThuMucBot }
if ($Model) { $cfg.model = $Model }
[IO.File]::WriteAllText("$here\cau-noi.json", ($cfg | ConvertTo-Json))

& "$here\cau-noi.exe" login status
if ($LASTEXITCODE -ne 0) { throw 'Cau noi chua san sang.' }
"Da cai cau noi: $here\cau-noi.exe"
if ($nhomDungBoNao) { 'Tra loi nhom theo bo nao: dang bat' } else { 'Tra loi nhom theo bo nao: dang tat' }
