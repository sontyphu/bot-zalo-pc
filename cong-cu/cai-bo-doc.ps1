# Cai phan doc anh va tep cho bot: Python rieng nam trong <thu muc bot>\.he-thong\python.
# Dung: powershell -NoProfile -ExecutionPolicy Bypass -File cai-bo-doc.ps1 -ThuMucBot "C:\...\bot-zalo"
# Khong can quyen quan tri, khong sua PATH, khong dung Python chung cua may. Chay lai thi dung lai ban dung phien ban.
# Nguon: python.org (ban nhung chinh thuc) va PyPI. Moi goi so ma kiem truoc khi giai nen.
param([Parameter(Mandatory = $true)][string]$ThuMucBot)
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
Add-Type -AssemblyName System.IO.Compression.FileSystem

$phienBan = 'python-3.13.17 pymupdf-1.28.2 pillow-13.0.0 msvcp-14.51.36231'
$goi = @(
  @{ Ten = 'python.zip'; Loc = '.'; Sha = '0ba1ee4bfcbdc3a559d27e2e9ce76d04a7839947a23f46375872c755c0d463b8'
     Url = 'https://www.python.org/ftp/python/3.13.17/python-3.13.17-embeddable-amd64.zip' },
  @{ Ten = 'pymupdf.zip'; Loc = '^pymupdf(-[^/]+)?/(?!mupdf-devel/)'; Sha = 'ebd244918798502d7b4504c90410d1711a4d7675a32584ca30f1bab419ecbffe'
     Url = 'https://files.pythonhosted.org/packages/4a/61/d563bbccba262f9dd6d2d35ccb72593648184d886188efb12d9ce8f34dd6/pymupdf-1.28.2-cp310-abi3-win_amd64.whl' },
  @{ Ten = 'pillow.zip'; Loc = '^(PIL|pillow-[^/]+)/'; Sha = '9dda0788a9932776a75d8bcc020076edc308ce2508b51f6739a45e3158b3fc42'
     Url = 'https://files.pythonhosted.org/packages/d7/ed/1b16fb66a37e1b9e41370b93b2c614c7da761a5b2a41dc333f7af4639962/pillow-13.0.0-cp313-cp313-win_amd64.whl' },
  # msvcp140.dll cua Microsoft: pymupdf can, may Windows moi cai co the chua co. Chi lay dung tep nay.
  @{ Ten = 'msvc.zip'; Loc = '^msvc_runtime-[^/]+/data/msvcp140\.dll$'; Sha = 'f3c3ac4f733a774f6ae209567e533bfde6f72dc1c10977733bfe09ce01e5b624'
     Url = 'https://files.pythonhosted.org/packages/c2/6e/7ba5696e9d8c1bcb01352f06e441497c308e84f75aba598400646ab31ca7/msvc_runtime-14.51.36231-cp313-cp313-win_amd64.whl' }
)

function Get-MaKiem([string]$p) {
  $h = [Security.Cryptography.SHA256]::Create(); $s = [IO.File]::OpenRead($p)
  try { [BitConverter]::ToString($h.ComputeHash($s)).Replace('-', '').ToLower() } finally { $s.Dispose(); $h.Dispose() }
}
function Test-BoDoc([string]$thuMuc) {
  $exe = Join-Path $thuMuc 'python.exe'
  if (-not (Test-Path -LiteralPath $exe -PathType Leaf)) { return $false }
  $cu = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
  try {
    $ra = & $exe -X utf8 -c "import pymupdf,zipfile,xml.etree.ElementTree,html.parser; from PIL import Image,ImageOps; d=pymupdf.open(); d.new_page(); d[0].get_pixmap().tobytes('jpeg'); print('BO-DOC-TOT')" 2>$null
    return ($LASTEXITCODE -eq 0 -and "$ra" -match 'BO-DOC-TOT')
  } catch { return $false } finally { $ErrorActionPreference = $cu }
}
function Move-ThuMuc([string]$tu, [string]$den) {
  # Phan mem diet virus co the giu tep vai giay sau khi giai nen.
  for ($i = 1; ; $i++) { try { [IO.Directory]::Move($tu, $den); return } catch { if ($i -ge 10) { throw }; Start-Sleep -Seconds 2 } }
}

if (-not [Environment]::Is64BitOperatingSystem) { throw 'May nay khong phai Windows 64 bit. Bo doc khong cai duoc.' }
$heThong = Join-Path ([IO.Path]::GetFullPath($ThuMucBot)) '.he-thong'
if (-not (Test-Path -LiteralPath $heThong -PathType Container)) { throw "Khong thay $heThong. Lam Buoc 1 truoc." }
$dich = Join-Path $heThong 'python'
$dau = Join-Path $dich 'phien-ban.txt'

# Don thu muc tam con sot cua lan truoc.
Get-ChildItem -LiteralPath $heThong -Directory -Force | Where-Object { $_.Name -match '^\.(dung-bo-doc|python-cu)-[0-9a-f]{8}$' } |
  ForEach-Object { try { [IO.Directory]::Delete($_.FullName, $true) } catch {} }

if ((Test-Path -LiteralPath $dau) -and ([IO.File]::ReadAllText($dau).Trim() -eq $phienBan) -and (Test-BoDoc $dich)) {
  Write-Output 'Da co bo doc anh va tep, dung lai. Khong tai gi.'
  exit 0
}

# Kho tai: goi nao da tai dung ma kiem thi giu lai, chay lai khong tai lan nua.
$kho = Join-Path $heThong '.tai-bo-doc'
[IO.Directory]::CreateDirectory($kho) | Out-Null
foreach ($g in $goi) {
  $tep = Join-Path $kho $g.Ten
  if ((Test-Path -LiteralPath $tep) -and ((Get-MaKiem $tep) -eq $g.Sha)) { continue }
  for ($lan = 1; ; $lan++) {
    try { Invoke-WebRequest -Uri $g.Url -OutFile $tep -UseBasicParsing -MaximumRedirection 0 -TimeoutSec 300; break }
    catch {
      if (Test-Path -LiteralPath $tep) { [IO.File]::Delete($tep) }
      if ($lan -ge 2) { throw "Tai $($g.Ten) loi: $($_.Exception.Message). Chay lai lenh nay de tai tiep." }
      Start-Sleep -Seconds 5
    }
  }
  if ((Get-MaKiem $tep) -ne $g.Sha) { [IO.File]::Delete($tep); throw "Ma kiem $($g.Ten) khong khop. Dung, khong giai nen." }
}

# Giai nen vao thu muc tam, chay thu, dat moi thay ban cu.
$ma = [guid]::NewGuid().ToString('N').Substring(0, 8)
$tam = Join-Path $heThong ".dung-bo-doc-$ma"
[IO.Directory]::CreateDirectory($tam) | Out-Null
$goc = [IO.Path]::GetFullPath($tam + '\')
foreach ($g in $goi) {
  $z = [IO.Compression.ZipFile]::OpenRead((Join-Path $kho $g.Ten))
  try {
    foreach ($e in $z.Entries) {
      if (-not $e.Name -or $e.FullName -notmatch $g.Loc) { continue }
      $ten = if ($g.Ten -eq 'msvc.zip') { $e.Name } else { $e.FullName }
      $ra = [IO.Path]::GetFullPath((Join-Path $tam $ten))
      if (-not $ra.StartsWith($goc, [StringComparison]::OrdinalIgnoreCase)) { throw "Goi co duong dan la: $($e.FullName)" }
      [IO.Directory]::CreateDirectory([IO.Path]::GetDirectoryName($ra)) | Out-Null
      [IO.Compression.ZipFileExtensions]::ExtractToFile($e, $ra, $true)
    }
  } finally { $z.Dispose() }
}
$ky = Get-AuthenticodeSignature -LiteralPath (Join-Path $tam 'msvcp140.dll')
if ($ky.Status -ne 'Valid' -or $ky.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') { throw 'Chu ky msvcp140.dll khong hop le. Dung.' }
if (-not (Test-BoDoc $tam)) { throw 'Bo doc da giai nen nhung chay thu loi. Dung, ban cu (neu co) giu nguyen.' }
[IO.File]::WriteAllText((Join-Path $tam 'phien-ban.txt'), $phienBan)

$cuDoi = Join-Path $heThong ".python-cu-$ma"
if (Test-Path -LiteralPath $dich) { Move-ThuMuc $dich $cuDoi }
try { Move-ThuMuc $tam $dich } catch { if (Test-Path -LiteralPath $cuDoi) { Move-ThuMuc $cuDoi $dich }; throw }
foreach ($x in @($cuDoi, $kho)) { if (Test-Path -LiteralPath $x) { try { [IO.Directory]::Delete($x, $true) } catch {} } }
if (-not (Test-BoDoc $dich)) { throw 'Bo doc chay thu loi sau khi dat vao cho.' }
Write-Output 'Da cai bo doc anh va tep.'
