# Cai cau noi: dich cau-noi.exe tu ma nguon cau-noi.cs va ghi cau-noi.json.
# Dung: powershell -ExecutionPolicy Bypass -File cai-cau-noi.ps1 -Agent claude -Exe "C:\...\claude.exe" [-Model sonnet]
param(
  [Parameter(Mandatory = $true)][ValidateSet('claude', 'agy', 'cursor', 'codex')][string]$Agent,
  [Parameter(Mandatory = $true)][string]$Exe,
  [string]$Model = ''
)
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
if (-not (Test-Path -LiteralPath $Exe)) { throw "Khong tim thay $Exe" }

$csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (-not (Test-Path $csc)) { $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework\v4.0.30319\csc.exe' }
if (-not (Test-Path $csc)) { throw 'Khong tim thay trinh dich C# cua Windows (csc.exe).' }
& $csc /nologo /target:exe /out:"$here\cau-noi.exe" "$here\cau-noi.cs"
if ($LASTEXITCODE -ne 0) { throw 'Dich cau-noi.exe loi.' }

$node = (Get-Command node.exe -ErrorAction Stop).Source
[IO.File]::WriteAllText("$here\node-path.txt", $node)

$cfg = [ordered]@{ agent = $Agent; exe = $Exe; timeoutSeconds = 110 }
if ($Model) { $cfg.model = $Model }
[IO.File]::WriteAllText("$here\cau-noi.json", ($cfg | ConvertTo-Json))

& "$here\cau-noi.exe" login status
if ($LASTEXITCODE -ne 0) { throw 'Cau noi chua san sang.' }
"Da cai cau noi: $here\cau-noi.exe"
