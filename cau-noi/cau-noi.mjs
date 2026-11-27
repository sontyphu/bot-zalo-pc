// Cau noi: dung thay cho codex.exe de bot Zalo PC tra loi bang AI khac (Claude Code, Antigravity, Cursor...).
// Bot goi chuong trinh nay dung nhu goi Codex. Cau noi chuyen cau hoi sang AI duoc chon trong cau-noi.json,
// roi tra ket qua ve dung khuon Codex ma bot doc.
// Chi dung Node.js co san, khong can thu vien ngoai.
import { readFileSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const thuMuc = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);

function docCauHinh() {
  const duong = join(thuMuc, 'cau-noi.json');
  if (!existsSync(duong)) throw new Error('Thieu cau-noi.json');
  const c = JSON.parse(readFileSync(duong, 'utf8').replace(/^﻿/, ''));
  if (!c.agent || !c.exe) throw new Error('cau-noi.json thieu agent hoac exe');
  return c;
}

// Tham so -c dang key=value, lay gia tri theo ten khoa.
function layCauHinhC(ten) {
  for (let i = 0; i < args.length - 1; i++) {
    if (args[i] === '-c' && args[i + 1].startsWith(ten + '=')) {
      return args[i + 1].slice(ten.length + 1).replace(/^"(.*)"$/, '$1');
    }
  }
  return null;
}
function layCo(ten) {
  const i = args.indexOf(ten);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
}
function layNhieuCo(ten) {
  const ra = [];
  args.forEach((a, i) => { if (a === ten && i + 1 < args.length) ra.push(args[i + 1]); });
  return ra;
}

function docStdin() {
  return new Promise((ok) => {
    const phan = [];
    process.stdin.on('data', (d) => phan.push(d));
    process.stdin.on('end', () => ok(Buffer.concat(phan).toString('utf8')));
    process.stdin.on('error', () => ok(''));
  });
}

function chay(exe, thamSo, dauVao, thoiGianMs) {
  return new Promise((ok) => {
    let ra = '', loi = '';
    let p;
    try {
      p = spawn(exe, thamSo, { windowsHide: true, shell: false, stdio: ['pipe', 'pipe', 'pipe'] });
    } catch (e) {
      return ok({ ma: -1, ra: '', loi: String(e) });
    }
    const hen = setTimeout(() => { try { p.kill(); } catch {} }, thoiGianMs);
    p.stdout.on('data', (d) => { ra += d; });
    p.stderr.on('data', (d) => { loi += d; });
    p.on('error', (e) => { clearTimeout(hen); ok({ ma: -1, ra, loi: loi + String(e) }); });
    p.on('close', (ma) => { clearTimeout(hen); ok({ ma, ra, loi }); });
    p.stdin.on('error', () => {});
    p.stdin.end(dauVao ?? '');
  });
}

// Tach doi tuong JSON dau tien tu chu tra ve cua AI.
function tachJson(chu) {
  const s = String(chu ?? '').trim().replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  try { return JSON.parse(s); } catch {}
  const dau = s.indexOf('{'), cuoi = s.lastIndexOf('}');
  if (dau >= 0 && cuoi > dau) { try { return JSON.parse(s.slice(dau, cuoi + 1)); } catch {} }
  return null;
}

const LOI_DAN = 'Ban la bo soan JSON cho mot tro ly tra loi tin nhan Zalo. Ban khong co cong cu nao. ' +
  'Doc ky du lieu dau vao, lam dung chi dan trong do, va chi tra ve DUY NHAT mot doi tuong JSON dung khuon (schema) duoc dua, ' +
  'khong them chu nao khac, khong boc trong dau ```. ' +
  'Khong bao gio nhac toi thong tin cua may hay tai khoan dang chay ban (email, ten tai khoan, ngay gio he thong, duong dan).';

// Moi AI mot cach goi. Moi cach deu tat cong cu hoac chay trong thu muc tam rong.
const AI = {
  async claude(c, loiNhac, schema, thoiGianMs) {
    // --tools "" tat cong cu co san; --strict-mcp-config khong nap ket noi MCP nao;
    // --setting-sources "" khong nap cai dat, hook, luat rieng cua may.
    const thamSo = ['-p', '--output-format', 'json', '--tools', '', '--strict-mcp-config',
      '--setting-sources', '', '--disable-slash-commands', '--system-prompt', LOI_DAN,
      '--json-schema', JSON.stringify(schema)];
    if (c.model) thamSo.push('--model', c.model);
    const k = await chay(c.exe, thamSo, loiNhac, thoiGianMs);
    const kq = tachJson(k.ra);
    if (!kq || kq.is_error) throw new Error('claude: ' + (kq?.result || k.loi || k.ra).slice(0, 300));
    const obj = kq.structured_output ?? tachJson(kq.result);
    return { obj, vao: kq.usage?.input_tokens ?? 0, ra: kq.usage?.output_tokens ?? 0 };
  },
  async codex(c, loiNhac, schema, thoiGianMs, tam) {
    const { writeFileSync, mkdtempSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const dir = mkdtempSync(join(tmpdir(), 'cau-noi-'));
    const sp = join(dir, 'schema.json');
    writeFileSync(sp, JSON.stringify(schema));
    const thamSo = ['exec', '--ephemeral', '--skip-git-repo-check', '--json', '-s', 'read-only', '-C', dir,
      '-c', 'web_search="disabled"', '--output-schema', sp];
    if (c.model) thamSo.push('-m', c.model);
    thamSo.push('-');
    const k = await chay(c.exe, thamSo, LOI_DAN + '\n\n' + loiNhac, thoiGianMs);
    let chu = null, vao = 0, ra = 0;
    for (const dong of k.ra.split(/\r?\n/)) {
      try {
        const e = JSON.parse(dong);
        if (e.type === 'item.completed' && e.item?.type === 'agent_message') chu = e.item.text;
        if (e.type === 'turn.completed') { vao = e.usage?.input_tokens ?? 0; ra = e.usage?.output_tokens ?? 0; }
      } catch {}
    }
    return { obj: tachJson(chu), vao, ra };
  },
  async agy(c, loiNhac, schema, thoiGianMs) {
    const thamSo = ['-p', LOI_DAN + '\n\nKhuon JSON: ' + JSON.stringify(schema) + '\n\n' + loiNhac];
    if (c.model) thamSo.unshift('--model', c.model);
    const k = await chay(c.exe, thamSo, '', thoiGianMs);
    return { obj: tachJson(k.ra), vao: 0, ra: 0 };
  },
  async cursor(c, loiNhac, schema, thoiGianMs) {
    const thamSo = ['-p', '--output-format', 'json', '--mode', 'ask'];
    if (c.model) thamSo.push('--model', c.model);
    thamSo.push(LOI_DAN + '\n\nKhuon JSON: ' + JSON.stringify(schema) + '\n\n' + loiNhac);
    const k = await chay(c.exe, thamSo, '', thoiGianMs);
    const kq = tachJson(k.ra);
    return { obj: tachJson(kq?.result ?? k.ra), vao: 0, ra: 0 };
  },
};

function in1(o) { process.stdout.write(JSON.stringify(o) + '\n'); }

async function main() {
  const c = docCauHinh();
  const ten = c.tenMau || c.agent;

  if (args[0] === '--version') { process.stdout.write(`cau-noi 0.1.0 (${c.agent})\n`); return 0; }

  if (args[0] === 'login' && args[1] === 'status') {
    // Bot chi chay khi thay dong nay. Cau noi bao da san sang neu tim thay chuong trinh AI.
    if (!existsSync(c.exe)) { process.stderr.write(`Khong tim thay ${c.exe}\n`); return 1; }
    process.stdout.write(`Logged in using ChatGPT (cau noi sang ${c.agent})\n`);
    return 0;
  }

  if (args[0] !== 'exec') { process.stderr.write('Cau noi chi ho tro exec va login status.\n'); return 1; }

  // Buoc bot kiem cong cu: Codex goi may chu gia cua bot mot lan, bao 0 cong cu.
  const diaChiKiem = layCauHinhC('model_providers.winnet-inventory.base_url');
  if (diaChiKiem) {
    await docStdin();
    const tenKhoa = layCauHinhC('model_providers.winnet-inventory.env_key') || 'WINNET_FAKE_AUTH';
    try {
      await fetch(diaChiKiem.replace(/\/$/, '') + '/responses', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${process.env[tenKhoa] ?? ''}` },
        body: JSON.stringify({ model: layCo('-m') || ten, tools: [], input: 'inventory' }),
      });
    } catch {}
    in1({ type: 'turn.failed', error: { message: 'inventory only' } });
    return 1;
  }

  const duongSchema = layCo('--output-schema');
  const schema = duongSchema ? JSON.parse(readFileSync(duongSchema, 'utf8')) : { type: 'object' };
  let loiNhac = await docStdin();
  if (layNhieuCo('--image').length) {
    loiNhac += '\n\nGhi chu: co anh dinh kem nhung cau noi chua chuyen anh sang AI nay. Noi ro la chua xem duoc anh.';
  }
  const thoiGianMs = (c.timeoutSeconds ?? 110) * 1000;
  const goi = AI[c.agent];
  if (!goi) { in1({ type: 'error', message: 'agent khong ho tro: ' + c.agent }); return 1; }

  in1({ type: 'thread.started', thread_id: randomUUID() });
  in1({ type: 'turn.started' });
  try {
    const { obj, vao, ra } = await goi(c, loiNhac, schema, thoiGianMs);
    if (!obj || typeof obj !== 'object') throw new Error('AI khong tra ve JSON dung khuon');
    in1({ type: 'item.completed', item: { id: 'item_0', type: 'agent_message', text: JSON.stringify(obj) } });
    in1({ type: 'turn.completed', usage: { input_tokens: vao || 1, cached_input_tokens: 0, output_tokens: ra || 1 } });
    return 0;
  } catch (e) {
    in1({ type: 'turn.failed', error: { message: String(e.message || e).slice(0, 500) } });
    return 1;
  }
}

main().then((ma) => { process.exitCode = ma; }, (e) => { process.stderr.write(String(e?.stack || e) + '\n'); process.exitCode = 1; });
