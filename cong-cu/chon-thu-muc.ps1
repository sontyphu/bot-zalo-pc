param([string]$MacDinh = (Join-Path $env:USERPROFILE "bot-zalo"))
# Hop chon thu muc kieu File Explorer (IFileOpenDialog, che do chon thu muc). In DA CHON: <duong dan> hoac HUY.
$ma = @"
using System;
using System.Runtime.InteropServices;
public static class HopChonThuMuc {
  [ComImport, Guid("DC1C5A9C-E88A-4dde-A5A1-60F82A20AEF7")] class FileOpenDialogRCW {}
  [ComImport, Guid("42f85136-db7e-439c-85f1-e4075d135fc8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IFileDialog {
    [PreserveSig] int Show(IntPtr parent);
    void SetFileTypes(uint c, IntPtr t); void SetFileTypeIndex(uint i); void GetFileTypeIndex(out uint i);
    void Advise(IntPtr e, out uint c); void Unadvise(uint c);
    void SetOptions(uint o); void GetOptions(out uint o);
    void SetDefaultFolder(IShellItem i); void SetFolder(IShellItem i); void GetFolder(out IShellItem i);
    void GetCurrentSelection(out IShellItem i); void SetFileName([MarshalAs(UnmanagedType.LPWStr)] string n);
    void GetFileName([MarshalAs(UnmanagedType.LPWStr)] out string n); void SetTitle([MarshalAs(UnmanagedType.LPWStr)] string t);
    void SetOkButtonLabel([MarshalAs(UnmanagedType.LPWStr)] string t); void SetFileNameLabel([MarshalAs(UnmanagedType.LPWStr)] string t);
    void GetResult(out IShellItem i);
  }
  [ComImport, Guid("43826D1E-E718-42EE-BC55-A1E261C37BFE"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IShellItem { void BindToHandler(IntPtr a, ref Guid b, ref Guid c, out IntPtr d); void GetParent(out IShellItem p);
    void GetDisplayName(uint s, [MarshalAs(UnmanagedType.LPWStr)] out string n); void GetAttributes(uint m, out uint a); void Compare(IShellItem i, uint h, out int o); }
  [DllImport("shell32.dll", CharSet = CharSet.Unicode, PreserveSig = false)]
  static extern void SHCreateItemFromParsingName(string p, IntPtr b, ref Guid r, out IShellItem i);
  [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
  public static string Chon(string batDau, string tieuDe, string nut) {
    IFileDialog d = (IFileDialog)new FileOpenDialogRCW();
    d.SetOptions(0x20 | 0x40 | 0x800); // chon thu muc, chi o dia that, thu muc phai co
    d.SetTitle(tieuDe); d.SetOkButtonLabel(nut);
    if (!string.IsNullOrEmpty(batDau)) { Guid g = typeof(IShellItem).GUID; IShellItem f; SHCreateItemFromParsingName(batDau, IntPtr.Zero, ref g, out f); d.SetFolder(f); }
    if (d.Show(GetForegroundWindow()) != 0) return null;
    IShellItem r; d.GetResult(out r); string p; r.GetDisplayName(0x80058000, out p); return p;
  }
}
"@
Add-Type -TypeDefinition $ma
$bat = $MacDinh
while ($bat -and -not (Test-Path -LiteralPath $bat)) { $bat = Split-Path -Parent $bat }
$kq = [HopChonThuMuc]::Chon($bat, "Chọn thư mục để cài trợ lý Zalo (nên là thư mục trống)", "Cài vào đây")
if ($kq) { "DA CHON: " + $kq } else { "HUY" }
