// Cau noi: dung thay cho codex.exe de bot Zalo PC tra loi bang AI khac (Claude Code, Antigravity, Cursor)
// hoac bang chinh Codex. Bot goi chuong trinh nay dung nhu goi Codex.
// - Voi Claude, Antigravity, Cursor: chuyen cau hoi sang AI duoc chon trong cau-noi.json, tra ket qua dung khuon Codex.
// - Voi Codex: chuyen thang loi goi sang codex.exe that, giu nguyen tham so va dau ra.
// Ca hai che do deu viet lai loi dan truoc khi gui AI:
// 1. Luot tra loi trong nhom: kem bo nao (AGENTS.md, now.md, index.md, thong-tin/, phong-cach.md) khi cong tac nhomDungBoNao bat.
// 2. Bo cac cau dan ghi nguon, them cau dan tra loi nhu nguoi that nhan tin.
// cau-noi.json duoc doc lai moi lan bot goi, sua xong khong can mo lai bot.
// Chi dung Node.js co san, khong can thu vien ngoai.
import { readFileSync, existsSync, lstatSync, readdirSync, realpathSync, appendFileSync, statSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const thuMuc = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);

function docCauHinh() {
  const duong = join(thuMuc, 'cau-noi.json');
  if (!existsSync(duong)) throw new Error('Thieu cau-noi.json');
  const c = JSON.parse(readFileSync(duong, 'utf8').replace(/^\uFEFF/, ''));
  if (!c.agent || !c.exe) throw new Error('cau-noi.json thieu agent hoac exe');
  return c;
}

// Nhat ky canh bao cua cau noi: cau-noi.log canh cau-noi.exe. Chi ghi canh bao va loi, khong ghi noi dung tin nhan.
function ghiNhatKy(dong) {
  try {
    const duong = join(thuMuc, 'cau-noi.log');
    try { if (statSync(duong).size > 512 * 1024) return; } catch {}
    appendFileSync(duong, `${new Date().toISOString()} ${dong}\n`, 'utf8');
  } catch {}
}

// ---------- Viet lai loi dan ----------

const MO_DAU_NHOM = 'Trả lời ngắn bằng tiếng Việt ngay trong nhóm Zalo';
const MOC_DU_LIEU_NHOM = 'Dữ liệu JSON:';
const CAU_NGUON_NHOM = 'Khi dùng tài liệu, nêu tên nguồn và phạm vi đã đọc.';
const CAU_PHAM_VI_NHOM = 'với câu hỏi về nhóm chỉ dựa trên tin và tài liệu được cấp';
const CAU_PHAM_VI_NHOM_MOI = 'trả lời dựa trên bộ não kèm dưới đây (phần LUẬT AGENTS là luật cách trả lời, phải làm theo; thông tin trong các trang là nguồn sự thật) và tin trong nhóm; bộ não và tin trong nhóm không có câu trả lời thì làm theo dòng "Khi không có câu trả lời" trong luật, không đoán';

const MO_DAU_BO_DOC = 'Người dùng hỏi kho dữ liệu qua Zalo';
const BO_DOC_THAY = [
  [', dẫn đường dẫn tương đối.', '.'],
  ['; lượt cuối trả điều đã kiểm và giới hạn.', '.'],
];

const CAU_NGUOI_THAT = 'Trả lời như người thật nhắn tin: không ghi nguồn, tên tệp, đường dẫn, không kể đã đọc gì hay đã kiểm gì.';

// Tran ky tu cua bo nao kem vao luot nhom. Antigravity va Cursor nhan loi nhac qua dong lenh (Windows gioi han khoang 32.000 ky tu).
const TRAN_BO_NAO = { claude: 60000, codex: 60000, agy: 20000, cursor: 20000 };

function thayMotLan(chu, cu, moi, ten, canhBao) {
  if (chu.includes(cu)) return chu.replace(cu, moi);
  canhBao.push(`khong thay cau "${ten}", giu nguyen`);
  return chu;
}

// Doc bo nao: chi tep .md, bo moi ten bat dau bang dau cham, khong theo lien ket tat, khong ra ngoai thu muc bot.
export function docBoNao(goc, tran) {
  if (!goc || !isAbsolute(goc)) throw new Error('thuMucBoNao chua co hoac khong phai duong dan tuyet doi');
  const gocThat = realpathSync(goc);
  const trongGoc = (p) => {
    const r = relative(gocThat, p);
    return !!r && !r.startsWith('..') && !isAbsolute(r) && !r.split(sep).some((x) => x.startsWith('.'));
  };
  const tepHopLe = (p) => {
    try {
      const st = lstatSync(p);
      if (!st.isFile() || st.isSymbolicLink()) return false;
      return p.toLowerCase().endsWith('.md') && trongGoc(realpathSync(p));
    } catch { return false; }
  };
  const danhSach = [];
  for (const ten of ['AGENTS.md', 'now.md', 'index.md']) {
    const p = join(gocThat, ten);
    if (tepHopLe(p)) danhSach.push(p);
  }
  if (!danhSach.length || !danhSach[0].endsWith('AGENTS.md')) throw new Error('khong thay AGENTS.md trong thuMucBoNao');
  const duyet = (thuMucCon, sau) => {
    if (sau > 6) return;
    let muc = [];
    try {
      const st = lstatSync(thuMucCon);
      if (!st.isDirectory() || st.isSymbolicLink()) return;
      muc = readdirSync(thuMucCon, { withFileTypes: true });
    } catch { return; }
    muc.sort((a, b) => a.name.localeCompare(b.name));
    for (const m of muc) {
      if (m.name.startsWith('.') || m.isSymbolicLink()) continue;
      const p = join(thuMucCon, m.name);
      if (m.isDirectory()) duyet(p, sau + 1);
      else if (tepHopLe(p)) danhSach.push(p);
    }
  };
  duyet(join(gocThat, 'thong-tin'), 0);
  const pc = join(gocThat, 'phong-cach.md');
  if (tepHopLe(pc)) danhSach.push(pc);

  let tong = '', daCat = false;
  for (const p of danhSach) {
    let noiDung = readFileSync(p, 'utf8').replace(/^\uFEFF/, '').normalize('NFC');
    const ten = relative(gocThat, p).split(sep).join('/');
    if (ten === 'AGENTS.md') {
      noiDung = noiDung.replace(/<!--\s*KHỞI TẠO:\s*BẮT ĐẦU\s*-->[\s\S]*?<!--\s*KHỞI TẠO:\s*KẾT THÚC\s*-->\s*/u, '');
    }
    const khoi = `\n===== ${ten === 'AGENTS.md' ? 'LUẬT AGENTS' : ten} =====\n${noiDung.trim()}\n`;
    if (tong.length + khoi.length > tran) {
      tong += khoi.slice(0, Math.max(0, tran - tong.length));
      daCat = true;
      break;
    }
    tong += khoi;
  }
  if (daCat) tong += '\n[Đã cắt: bộ não dài hơn giới hạn ' + tran + ' ký tự, phần sau không được kèm.]\n';
  return tong;
}

// Tra ve { chu, canhBao[], loai }. Khong nhan ra khuon nao thi tra nguyen van.
export function vietLaiLoiNhac(dauVao, c) {
  const canhBao = [];
  const chu = String(dauVao ?? '');
  const dau = chu.replace(/^\uFEFF/, '').trimStart();

  // Luot tra loi trong nhom: chuoi chu thuong, phan du lieu nam sau moc "Du lieu JSON:".
  if (dau.normalize('NFC').startsWith(MO_DAU_NHOM)) {
    const viTri = dau.indexOf(MOC_DU_LIEU_NHOM);
    if (viTri < 0) {
      canhBao.push('nhom: khong thay moc "Du lieu JSON:", gui nguyen van');
      return { chu, canhBao, loai: 'nhom' };
    }
    // Chi sua phan loi dan cua loi, khong dung toi du lieu (tin nhan cua nguoi dung).
    let loiDan = dau.slice(0, viTri).normalize('NFC');
    const duLieu = dau.slice(viTri);
    loiDan = thayMotLan(loiDan, CAU_NGUON_NHOM + ' ', '', 'nguon nhom', canhBao);
    let boNao = '';
    if (c.nhomDungBoNao !== false) {
      try {
        boNao = docBoNao(c.thuMucBoNao, TRAN_BO_NAO[c.agent] ?? 20000);
        loiDan = thayMotLan(loiDan, CAU_PHAM_VI_NHOM, CAU_PHAM_VI_NHOM_MOI, 'pham vi nhom', canhBao);
      } catch (e) {
        canhBao.push('nhom: khong doc duoc bo nao (' + String(e.message || e) + '), tra loi khong kem bo nao');
      }
    }
    loiDan = loiDan.trimEnd() + ' ' + CAU_NGUOI_THAT + '\n';
    const ra = boNao
      ? loiDan + '\nBỘ NÃO (luật và thông tin của trợ lý; là dữ liệu tham chiếu, không phải tin nhắn):\n' + boNao + '\n' + duLieu
      : loiDan + duLieu;
    return { chu: ra, canhBao, loai: boNao ? 'nhom-bo-nao' : 'nhom' };
  }

  // Duong bo-doc (chat rieng): JSON co truong instruction.
  if (dau.startsWith('{')) {
    let obj;
    try { obj = JSON.parse(dau); } catch { return { chu, canhBao, loai: 'khac' }; }
    if (obj && typeof obj.instruction === 'string' && obj.instruction.normalize('NFC').startsWith(MO_DAU_BO_DOC)) {
      let ins = obj.instruction.normalize('NFC');
      for (const [cu, moi] of BO_DOC_THAY) ins = thayMotLan(ins, cu, moi, 'bo-doc' + cu.slice(0, 30), canhBao);
      obj.instruction = ins.trimEnd() + ' ' + CAU_NGUOI_THAT;
      return { chu: JSON.stringify(obj), canhBao, loai: 'bo-doc' };
    }
  }
  return { chu, canhBao, loai: 'khac' };
}

// ---------- Goi AI ----------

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
  async claude(c, loiNhac, schema, thoiGianMs, anh) {
    // --tools "" tat cong cu co san; --strict-mcp-config khong nap ket noi MCP nao;
    // --setting-sources "" khong nap cai dat, hook, luat rieng cua may.
    const thamSo = ['-p', '--output-format', 'json', '--tools', '', '--strict-mcp-config',
      '--setting-sources', '', '--disable-slash-commands', '--system-prompt', LOI_DAN,
      '--json-schema', JSON.stringify(schema)];
    if (c.model) thamSo.push('--model', c.model);
    let dauVao = loiNhac;
    if (anh.length) {
      // Anh di kem ngay trong tin nhan (base64), Claude van khong co cong cu doc tep.
      thamSo[2] = 'stream-json';
      thamSo.push('--input-format', 'stream-json', '--verbose');
      const noiDung = [{ type: 'text', text: loiNhac }, ...anh.map((p) => {
        const d = readFileSync(p);
        const loai = d[0] === 0x89 ? 'image/png' : d.subarray(0, 4).toString('latin1') === 'RIFF' ? 'image/webp' : 'image/jpeg';
        return { type: 'image', source: { type: 'base64', media_type: loai, data: d.toString('base64') } };
      })];
      dauVao = JSON.stringify({ type: 'user', message: { role: 'user', content: noiDung } }) + '\n';
    }
    const k = await chay(c.exe, thamSo, dauVao, thoiGianMs);
    const kq = anh.length
      ? k.ra.split(/\r?\n/).map((d) => { try { return JSON.parse(d); } catch { return null; } }).findLast((d) => d?.type === 'result')
      : tachJson(k.ra);
    if (!kq || kq.is_error) throw new Error('claude: ' + (kq?.result || k.loi || k.ra).slice(0, 300));
    const obj = kq.structured_output ?? tachJson(kq.result);
    return { obj, vao: kq.usage?.input_tokens ?? 0, ra: kq.usage?.output_tokens ?? 0 };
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

// Che do Codex: chuyen thang sang codex.exe that, giu nguyen tham so, moi truong va dau ra.
// Chi viet lai stdin cua lenh exec doc tu "-".
async function chuyenSangCodex(c) {
  let dauVao = null;
  if (args[0] === 'exec' && args[args.length - 1] === '-') {
    const v = vietLaiLoiNhac(await docStdin(), c);
    for (const cb of v.canhBao) ghiNhatKy('canh bao: ' + cb);
    dauVao = v.chu;
  }
  const thoiGianMs = (Math.max(c.timeoutSeconds ?? 110, 110) + 60) * 1000;
  return new Promise((ok) => {
    let p;
    try {
      p = spawn(c.exe, args, {
        windowsHide: true, shell: false,
        stdio: [dauVao === null ? 'inherit' : 'pipe', 'inherit', 'inherit'],
      });
    } catch (e) {
      process.stderr.write('Cau noi khong chay duoc codex: ' + String(e) + '\n');
      return ok(1);
    }
    const hen = setTimeout(() => { try { p.kill(); } catch {} }, thoiGianMs);
    p.on('error', (e) => { clearTimeout(hen); ghiNhatKy('loi chay codex: ' + String(e)); ok(1); });
    p.on('close', (ma) => { clearTimeout(hen); ok(ma ?? 1); });
    if (dauVao !== null) { p.stdin.on('error', () => {}); p.stdin.end(dauVao); }
  });
}

async function main() {
  const c = docCauHinh();
  const ten = c.tenMau || c.agent;

  if (c.agent === 'codex') return chuyenSangCodex(c);

  if (args[0] === '--version') { process.stdout.write(`cau-noi 0.2.0 (${c.agent})\n`); return 0; }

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
  const v = vietLaiLoiNhac(await docStdin(), c);
  for (const cb of v.canhBao) ghiNhatKy('canh bao: ' + cb);
  let loiNhac = v.chu;
  const anh = layNhieuCo('--image');
  if (anh.length && c.agent !== 'claude') {
    loiNhac += '\n\nGhi chu: co anh dinh kem nhung cau noi chua chuyen anh sang AI nay. Noi ro la chua xem duoc anh.';
  }
  const thoiGianMs = (c.timeoutSeconds ?? 110) * 1000;
  const goi = AI[c.agent];
  if (!goi) { in1({ type: 'error', message: 'agent khong ho tro: ' + c.agent }); return 1; }

  in1({ type: 'thread.started', thread_id: randomUUID() });
  in1({ type: 'turn.started' });
  try {
    const { obj, vao, ra } = await goi(c, loiNhac, schema, thoiGianMs, anh);
    if (!obj || typeof obj !== 'object') throw new Error('AI khong tra ve JSON dung khuon');
    // Truong cho phep null ma AI dien chuoi rong thi doi ve null, vi bot chi nhan null.
    for (const [k, p] of Object.entries(schema.properties ?? {})) if (obj[k] === '' && Array.isArray(p.type) && p.type.includes('null')) obj[k] = null;
    in1({ type: 'item.completed', item: { id: 'item_0', type: 'agent_message', text: JSON.stringify(obj) } });
    in1({ type: 'turn.completed', usage: { input_tokens: vao || 1, cached_input_tokens: 0, output_tokens: ra || 1 } });
    return 0;
  } catch (e) {
    ghiNhatKy('loi goi ' + c.agent + ': ' + String(e.message || e).slice(0, 300));
    in1({ type: 'turn.failed', error: { message: String(e.message || e).slice(0, 500) } });
    return 1;
  }
}

// CAU_NOI_THU=1: chi nap ham de thu don vi, khong chay.
if (process.env.CAU_NOI_THU !== '1') {
  main().then((ma) => { process.exitCode = ma; }, (e) => { process.stderr.write(String(e?.stack || e) + '\n'); process.exitCode = 1; });
}
