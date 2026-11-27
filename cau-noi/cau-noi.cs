// Vo .exe cua cau noi. Bot Zalo PC chi nhan duong dan toi tep .exe,
// nen tep nay nhan nguyen tham so va chuyen sang: node cau-noi.mjs <tham so>.
// Dich bang trinh dich C# co san tren Windows (xem cai-cau-noi.ps1).
using System;
using System.Diagnostics;
using System.IO;

class CauNoi
{
    static int Main()
    {
        string tepNay = Process.GetCurrentProcess().MainModule.FileName;
        string thuMuc = Path.GetDirectoryName(tepNay);
        string script = Path.Combine(thuMuc, "cau-noi.mjs");

        // Giu nguyen chuoi tham so goc de node tach lai y het.
        string dong = Environment.CommandLine;
        int i;
        if (dong.StartsWith("\"")) { i = dong.IndexOf('"', 1) + 1; }
        else { i = dong.IndexOf(' '); if (i < 0) i = dong.Length; }
        string conLai = dong.Substring(i).TrimStart();

        string node = TimNode(thuMuc);
        var psi = new ProcessStartInfo(node, "\"" + script + "\" " + conLai);
        psi.UseShellExecute = false;
        psi.WorkingDirectory = Environment.CurrentDirectory;
        try
        {
            using (var p = Process.Start(psi))
            {
                p.WaitForExit();
                return p.ExitCode;
            }
        }
        catch (Exception e)
        {
            Console.Error.WriteLine("Cau noi khong chay duoc node: " + e.Message);
            return 1;
        }
    }

    static string TimNode(string thuMuc)
    {
        string ghi = Path.Combine(thuMuc, "node-path.txt");
        if (File.Exists(ghi))
        {
            string p = File.ReadAllText(ghi).Trim();
            if (File.Exists(p)) return p;
        }
        string pf = Environment.GetEnvironmentVariable("ProgramFiles") ?? "C:\\Program Files";
        string macDinh = Path.Combine(pf, "nodejs\\node.exe");
        if (File.Exists(macDinh)) return macDinh;
        return "node.exe";
    }
}
