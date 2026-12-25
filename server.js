'use strict';
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');

const env = (k, d = '') => String(process.env[k] || d).trim();
const PORT = env('PORT', '3000');
const DATA_DIR = env('DATA_DIR', __dirname);
const FILE = path.join(DATA_DIR, 'data.json');
const UPLOADS = path.join(DATA_DIR, 'uploads');
const RZP_ID = env('RZP_KEY_ID'), RZP_SECRET = env('RZP_KEY_SECRET'), RZP_HOOK = env('RZP_WEBHOOK_SECRET');
const RZP_BASE = env('RZP_BASE', 'https://api.razorpay.com');
const QKEY = env('QUIZZELLA_API_KEY') || env('QUIZELLA_API_KEY');
const QBASE = env('QUIZZELLA_BASE_URL', 'https://quizella.org').replace(/\/+$/, '');
const IFSC_BASE = env('IFSC_BASE', 'https://ifsc.razorpay.com');
const PIN_BASE = env('PINCODE_BASE', 'https://api.postalpincode.in');
const MAX_BODY = 25 * 1024 * 1024;
const MAX_FILE = 5 * 1024 * 1024;
const SESSION_MS = 7 * 24 * 3600 * 1000;

/* ---------- API services: sirf yahi do kind chalte hain ---------- */
const API_KINDS = {
  ifsc: { label: 'IFSC Code', param: 'ifsc', re: /^[A-Z]{4}0[A-Z0-9]{6}$/, hint: 'SBIN0000001', free: v => `${IFSC_BASE}/${v}` },
  pincode: { label: 'Pincode', param: 'pincode', re: /^[1-9][0-9]{5}$/, hint: '800001', free: v => `${PIN_BASE}/pincode/${v}` }
};

const F = (label, type = 'text', req = true, extra = {}) => ({ label, type, req, ...extra });
const man = (id, name, price, cat, icon, desc, fields) => ({ id, name, price, cat, icon, desc, fields, isApi: false, on: true });
const BASE_FIELDS = [F('Poora Naam'), F('Mobile Number', 'tel')];
const SEED = [
  { id: 'API_IFSC', name: 'IFSC Verification', price: 1, cat: 'bank', icon: 'Bank', desc: 'IFSC code se bank aur branch ki jankari turant', isApi: true, kind: 'ifsc', endpoint: '', on: true, fields: [] },
  { id: 'API_PIN', name: 'Pincode Verification', price: 1, cat: 'postal', icon: 'Postbox', desc: 'Pincode se post office, zila aur rajya turant', isApi: true, kind: 'pincode', endpoint: '', on: true, fields: [] },
  man('SRV0011', 'PAN Apply / Correction', 150, 'pan', 'Credit card', 'Naya PAN ya correction (Form 49A)', [...BASE_FIELDS, F('Email ID', 'email'), F('Application Type', 'dropdown', true, { opts: 'Naya PAN,Correction / Reprint' }), F('Photo', 'file'), F('Signature', 'file'), F('Address Proof', 'file')]),
  man('MAN_LL', 'Learner Licence Apply Help', 60, 'vehicle', 'Automobile', 'LL application aur test slot booking. Test applicant khud dega.', [...BASE_FIELDS, F('Date of Birth', 'date'), F('Vehicle Class', 'dropdown', true, { opts: 'Bike,Car,Bike + Car' }), F('Photo', 'file'), F('Age / Address Proof', 'file')]),
  man('MAN_DL', 'DL / RC Online Application', 100, 'vehicle', 'Oncoming automobile', 'Renewal, address change, duplicate', [...BASE_FIELDS, F('Kaam', 'dropdown', true, { opts: 'DL Renewal,DL Duplicate,Address Change,RC Transfer' }), F('DL / RC Number'), F('Document', 'file')]),
  man('MAN_VOTER', 'Voter ID Apply / Correction', 40, 'voter', 'Ballot box with ballot', 'Naya voter card ya sudhar', [...BASE_FIELDS, F('Kaam', 'dropdown', true, { opts: 'Naya Card,Correction,Address Change' }), F('Photo', 'file'), F('Address Proof', 'file')]),
  man('MAN_AYUSH', 'Ayushman Card Apply Help', 30, 'health', 'Hospital', 'PM-JAY eligibility aur application', [...BASE_FIELDS, F('Zila'), F('Ration Card Copy', 'file')]),
  man('MAN_ESHRAM', 'e-Shram Registration / Update', 30, 'farmer', 'Hammer and wrench', 'Applicant ki maujoodgi aur OTP ke saath', [...BASE_FIELDS, F('Kaam', 'dropdown', true, { opts: 'Naya Registration,Update' })]),
  man('MAN_KISAN', 'PM-Kisan / Farmer Registry', 40, 'farmer', 'Tractor', 'Registration aur status sahayata', [...BASE_FIELDS, F('Gaon / Zila'), F('Jameen ki Raseed', 'file')]),
  man('MAN_CERT', 'Income / Residence Certificate', 50, 'form', 'Scroll', 'Praman patra ke liye online aavedan', [...BASE_FIELDS, F('Certificate', 'dropdown', true, { opts: 'Income,Residence,Other' }), F('Poora Pata'), F('Document', 'file')]),
  man('MAN_PRINT', 'Document Print', 10, 'print', 'Printer', 'File bhejiye, print taiyar milega', [...BASE_FIELDS, F('File', 'file'), F('Color', 'dropdown', true, { opts: 'Black & White,Color' }), F('Copies', 'number')]),
  man('MAN_PHOTO', 'Passport Size Photo', 30, 'photo', 'Camera', 'Background saaf karke passport photo sheet', [...BASE_FIELDS, F('Photo', 'file')]),
  man('MAN_PDF', 'PDF Banaye / Convert', 20, 'pdf', 'Page facing up', 'Photo se PDF, size kam karna', [...BASE_FIELDS, F('File 1', 'file'), F('File 2', 'file', false), F('Kya karna hai')]),
  man('MAN_FORM', 'Online Form Fill-up', 50, 'form', 'Memo', 'Exam, scholarship, job form', [...BASE_FIELDS, F('Form ka naam'), F('Document', 'file'), F('Message', 'text', false)])
];
/* Purani services jo kisi vyakti ka data nikalti thi (ya exam karwati thi) - band */
const RETIRED = new Set(['SRV0009', 'SRV0010', 'SRV0012', 'SRV0013', 'SRV0014', 'SRV0015', 'SRV0021', 'SRV0022', 'SRV0023', 'SRV0024', 'SRV0025', 'SRV0026', 'SRV0027', 'SRV0028']);

/* ---------- storage ---------- */
let db = { users: [], services: [], orders: [], pays: [], complaints: [], logs: [], notifications: [], walletTxns: [], sessions: {}, files: {}, settings: {}, seq: {} };
let ver = Date.now();
const now = () => new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
const rid = (n = 16) => crypto.randomBytes(n).toString('hex');
const money = n => Math.round(Number(n || 0) * 100) / 100;

function persist() {
  ver++;
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(FILE + '.tmp', JSON.stringify({ data: db }));
  fs.renameSync(FILE + '.tmp', FILE);
}
function nextId(prefix, list) {
  const max = list.reduce((m, x) => { const r = String(x.id || '').match(new RegExp('^' + prefix + '(\\d+)$')); return r ? Math.max(m, +r[1]) : m; }, 0);
  const n = Math.max(max + 1, db.seq[prefix] || 1);
  db.seq[prefix] = n + 1;
  return prefix + String(n).padStart(prefix === 'ORD' ? 6 : 4, '0');
}
function sniff(buf) {
  if (buf.slice(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return ['jpg', 'image/jpeg'];
  if (buf.slice(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return ['png', 'image/png'];
  if (buf.slice(0, 5).toString() === '%PDF-') return ['pdf', 'application/pdf'];
  return null;
}
function saveFile(dataUrl, name, owner) {
  const m = /^data:[^;,]*;base64,(.+)$/s.exec(String(dataUrl || ''));
  if (!m) throw new Error('File sahi nahi hai');
  const buf = Buffer.from(m[1], 'base64');
  const kind = sniff(buf);
  if (!kind) throw new Error('Sirf JPG, PNG ya PDF file chalegi');
  if (buf.length > MAX_FILE) throw new Error('File 5MB se chhoti honi chahiye');
  const id = rid();
  fs.mkdirSync(UPLOADS, { recursive: true });
  fs.writeFileSync(path.join(UPLOADS, id), buf);
  const base = String(name || 'file').replace(/\.[^.]*$/, '').replace(/[^\w\- ]+/g, '_').slice(0, 60) || 'file';
  db.files[id] = { owner, mime: kind[1], name: `${base}.${kind[0]}` };
  return id;
}

/* ---------- passwords ---------- */
const scrypt = (p, salt = rid(8)) => `s2:${salt}:${crypto.scryptSync(String(p), salt, 32).toString('hex')}`;
function checkPass(p, stored) {
  const s = String(stored || '');
  if (s.startsWith('s2:')) return safeEq(scrypt(p, s.split(':')[1]), s);
  return safeEq(crypto.createHash('sha256').update('pp:' + p).digest('hex'), s) || safeEq('pp:' + p, s);
}
function safeEq(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/* ---------- boot + purane data ka migration ---------- */
function boot() {
  if (fs.existsSync(FILE)) {
    let j;
    try { j = JSON.parse(fs.readFileSync(FILE, 'utf8')); }
    catch (e) { console.error('data.json kharab hai. Data bachane ke liye server band.'); process.exit(1); }
    const old = j.data || j;
    if (old.schema !== 2) fs.copyFileSync(FILE, FILE + '.backup-before-v2');
    Object.assign(db, old);
  }
  for (const k of ['users', 'services', 'orders', 'pays', 'complaints', 'logs', 'notifications', 'walletTxns']) if (!Array.isArray(db[k])) db[k] = [];
  for (const k of ['sessions', 'files', 'settings', 'seq']) if (!db[k] || typeof db[k] !== 'object') db[k] = {};
  if (db.schema !== 2) {
    db.services = db.services.filter(s => s && !s.isApi && !RETIRED.has(s.id)).map(s => ({ ...s, icon: s.icon || 'Memo' }));
    db.orders.forEach(o => {
      if (o.data) return;
      o.data = Object.entries(o.formData || {}).map(([label, v]) => {
        if (String(v).startsWith('data:')) { try { return { label, file: saveFile(v, label, o.uid) }; } catch (e) { return { label, value: '(purani file padhi nahi ja saki)' }; } }
        return { label, value: String(v) };
      });
      o.result = { note: o.adminNote || '' };
      if (o.resultImage) { try { o.result.file = saveFile(o.resultImage, o.resultFileName, o.uid); delete o.resultImage; } catch (e) {} }
      o.reason = o.rejectReason || o.errorMsg || '';
      delete o.formData; delete o.apiPayload;
    });
    db.schema = 2;
  }
  for (const seed of SEED) if (!db.services.some(s => s.id === seed.id)) db.services.push(JSON.parse(JSON.stringify(seed)));
  const S = db.settings;
  S.title = S.title || 'FAST PRINT PORTAL';
  S.notice = S.notice ?? 'Reject hone par paisa turant wallet me wapas.';

  const adminPass = env('ADMIN_PASSWORD');
  const adminUser = env('ADMIN_USERNAME', 'admin');
  if (adminPass) {
    if (adminPass.length < 8) { console.error('ADMIN_PASSWORD kam se kam 8 akshar ka rakhein'); process.exit(1); }
    let a = db.users.find(u => u.u === adminUser);
    if (!a) { a = { id: nextId('ADM', db.users), u: adminUser, name: 'Super Admin', wallet: 0, created: now() }; db.users.push(a); }
    if (a.role !== 'admin' || !checkPass(adminPass, a.hash)) a.hash = scrypt(adminPass);
    a.role = 'admin'; a.locked = false;
  } else if (!db.users.some(u => u.role === 'admin')) console.warn('ADMIN_PASSWORD env set karein, warna admin login nahi banega.');

  /* server band hone se atke API order refund */
  db.orders.filter(o => o.isApi && o.status === 'Processing').forEach(o => rejectOrder(o, 'Server restart - auto refund'));
  persist();
}

/* ---------- business logic ---------- */
const userById = id => db.users.find(u => u.id === id);
function txn(u, type, amt, reason) {
  u.wallet = money(Number(u.wallet || 0) + (type === 'Debit' ? -amt : amt));
  db.walletTxns.unshift({ id: 'TXN' + rid(5), uid: u.id, uname: u.u, type, amt, reason, t: now() });
}
function notify(uid, title, msg) {
  db.notifications.unshift({ id: 'NTF' + rid(5), uid, title, msg, t: now() });
  db.notifications.length = Math.min(db.notifications.length, 500);
}
function audit(me, action, detail) {
  db.logs.unshift({ t: now(), by: me ? `${me.name} (${me.role})` : 'System', action, detail });
  db.logs.length = Math.min(db.logs.length, 500);
}
function rejectOrder(o, reason) {
  if (o.status === 'Rejected' || o.status === 'Completed') return;
  o.status = 'Rejected'; o.reason = reason; o.done = now();
  const u = userById(o.uid);
  if (u && o.price > 0) txn(u, 'Refund', o.price, `Refund #${o.id}`);
  notify(o.uid, `Order #${o.id} Rejected`, `Karan: ${reason}. ₹${o.price} wallet me wapas.`);
}
function completeOrder(o) {
  o.status = 'Completed'; o.done = now();
  notify(o.uid, `Order #${o.id} Success`, `${o.sname} complete ho gaya.`);
}
function alertAdmin(text) {
  const token = env('TG_BOT_TOKEN') || db.settings.tgBotToken, chat = env('TG_CHAT_ID') || db.settings.tgChatId;
  if (!token || !chat) return;
  request('POST', `https://api.telegram.org/bot${token}/sendMessage`, { 'Content-Type': 'application/json' }, JSON.stringify({ chat_id: chat, text })).catch(() => {});
}
function request(method, url, headers = {}, body, ms = 15000) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const r = (u.protocol === 'https:' ? https : http).request(u, { method, headers: body ? { ...headers, 'Content-Length': Buffer.byteLength(body) } : headers }, res => {
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => {
        clearTimeout(timer);
        const raw = Buffer.concat(chunks).toString('utf8');
        let json = null; try { json = JSON.parse(raw); } catch (e) {}
        resolve({ status: res.statusCode, json });
      });
      res.on('error', reject);
    });
    const timer = setTimeout(() => r.destroy(new Error('API timeout')), ms);
    r.on('error', e => { clearTimeout(timer); reject(e); });
    r.end(body);
  });
}
async function callApi(svc, value) {
  const kind = API_KINDS[svc.kind];
  let url = kind.free(encodeURIComponent(value)), headers = {};
  const viaQ = !!svc.endpoint;
  if (viaQ) {
    if (!QKEY) throw new Error('API key set nahi hai');
    const t = new URL(QBASE + svc.endpoint);
    t.searchParams.set(kind.param, value);
    t.searchParams.set('api_key', QKEY);
    url = t.href; headers = { 'X-API-Key': QKEY };
  }
  const { status, json } = await request('GET', url, headers);
  if (status < 200 || status >= 300 || !json) throw new Error('Record nahi mila');
  if (viaQ) {
    if (!(json.ok === true || json.status === true) || json.error) throw new Error(String(json.message || json.error || 'API failed'));
    return json.data && typeof json.data === 'object' ? json.data : json;
  }
  if (svc.kind === 'pincode') {
    const r = Array.isArray(json) && json[0];
    if (!r || r.Status !== 'Success' || !r.PostOffice) throw new Error('Pincode nahi mila');
    return { Pincode: value, 'Post Offices': r.PostOffice.map(p => p.Name).join(', '), District: r.PostOffice[0].District, State: r.PostOffice[0].State };
  }
  if (!json.BANK) throw new Error('IFSC nahi mila');
  return { IFSC: value, Bank: json.BANK, Branch: json.BRANCH, Address: json.ADDRESS, District: json.DISTRICT, State: json.STATE };
}

function creditPayment(p, paymentId) {
  if (p.status === 'Completed') return;
  const u = userById(p.uid);
  if (!u) return;
  p.status = 'Completed'; p.paymentId = paymentId;
  txn(u, 'Credit', p.amt, `Razorpay ${paymentId}`);
  notify(u.id, 'Payment Success', `₹${p.amt} wallet me add ho gaya.`);
  alertAdmin(`Wallet add: ${u.name} ₹${p.amt}`);
}

/* ---------- views ---------- */
const publicUser = u => ({ id: u.id, u: u.u, name: u.name, mobile: u.mobile || '', role: u.role, wallet: money(u.wallet), locked: !!u.locked });
const publicSettings = () => ({ title: db.settings.title, notice: db.settings.notice, waNumber: db.settings.waNumber || '', logoUrl: db.settings.logoUrl || '' });
function view(me) {
  const staff = me.role !== 'customer', admin = me.role === 'admin';
  const mine = list => staff ? list : list.filter(x => x.uid === me.id);
  const out = {
    ver, me: publicUser(me), settings: publicSettings(), rzp: !!(RZP_ID && RZP_SECRET),
    services: db.services.filter(s => admin || (s.on !== false && !s.archived)).filter(s => !s.archived)
      .map(s => s.isApi ? { ...s, endpoint: admin ? s.endpoint : undefined, fields: [{ label: API_KINDS[s.kind].label, type: 'text', req: true, placeholder: API_KINDS[s.kind].hint }] } : s),
    orders: mine(db.orders).slice(0, 300),
    notifications: db.notifications.filter(n => n.uid === me.id || n.uid === 'ALL').slice(0, 8),
    txns: admin ? db.walletTxns.slice(0, 100) : db.walletTxns.filter(t => t.uid === me.id).slice(0, 50),
    complaints: mine(db.complaints).slice(0, 100)
  };
  if (admin) {
    out.users = db.users.map(publicUser);
    out.pays = db.pays.slice(0, 100);
    out.logs = db.logs.slice(0, 60);
    out.adminWallet = money(db.orders.filter(o => o.status === 'Completed').reduce((a, o) => a + Number(o.price || 0), 0));
    out.config = { telegram: !!(env('TG_BOT_TOKEN') || db.settings.tgBotToken), tgChatId: db.settings.tgChatId || '', quizella: !!QKEY };
  }
  return out;
}

/* ---------- actions ---------- */
class Bad extends Error { constructor(msg, code = 400) { super(msg); this.code = code; } }
const str = (v, max = 200) => String(v ?? '').trim().slice(0, max);
const need = (c, msg, code) => { if (!c) throw new Bad(msg, code); };
const adminOnly = me => need(me.role === 'admin', 'Sirf admin', 403);
const staffOnly = me => need(me.role !== 'customer', 'Sirf admin/staff', 403);

const actions = {
  async order(me, b) {
    need(me.role === 'customer', 'Order customer account se lagayein', 403);
    const s = db.services.find(x => x.id === b.sid && !x.archived);
    need(s && s.on !== false, 'Yeh service abhi band hai');
    const reqId = str(b.reqId, 60);
    need(reqId, 'Dobara koshish karein');
    const dup = db.orders.find(o => o.uid === me.id && o.reqId === reqId);
    if (dup) return { orderId: dup.id };
    const price = money(s.price);
    need(money(me.wallet) >= price, 'Wallet balance kam hai. Pehle Add Money karein.');
    const values = Array.isArray(b.values) ? b.values : [];
    let apiValue = '';
    const data = [];
    if (s.isApi) {
      const kind = API_KINDS[s.kind];
      apiValue = str(values[0]).toUpperCase();
      need(kind.re.test(apiValue), `${kind.label} sahi nahi hai (jaise ${kind.hint})`);
      data.push({ label: kind.label, value: apiValue });
    } else {
      const saved = [];
      try {
        (s.fields || []).forEach((f, i) => {
          const v = values[i];
          if (f.type === 'file') {
            need(!f.req || (v && v.dataUrl), `${f.label} zaroori hai`);
            if (v && v.dataUrl) { const id = saveFile(v.dataUrl, v.name, me.id); saved.push(id); data.push({ label: f.label, file: id }); }
          } else {
            const t = str(v, 500);
            need(!f.req || t, `${f.label} zaroori hai`);
            data.push({ label: f.label, value: t });
          }
        });
      } catch (e) {
        saved.forEach(id => { delete db.files[id]; fs.rmSync(path.join(UPLOADS, id), { force: true }); });
        throw new Bad(e.message);
      }
    }
    const o = { id: nextId('ORD', db.orders), reqId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price, isApi: !!s.isApi, status: s.isApi ? 'Processing' : 'Pending', data, result: {}, reason: '', t: now() };
    txn(me, 'Debit', price, `Order #${o.id} ${s.name}`);
    db.orders.unshift(o);
    persist();
    if (s.isApi) {
      try { o.apiResult = await callApi(s, apiValue); completeOrder(o); }
      catch (e) { rejectOrder(o, e.message || 'API failed'); }
    } else alertAdmin(`Naya order #${o.id}\n${s.name}\n${me.name} ₹${price}`);
    return { orderId: o.id };
  },

  orderStatus(me, b) {
    staffOnly(me);
    const o = db.orders.find(x => x.id === b.id);
    need(o, 'Order nahi mila', 404);
    need(!o.isApi, 'API order apne aap chalta hai');
    need(o.status === 'Pending' || o.status === 'Processing', `Order pehle hi ${o.status} hai`);
    if (b.status === 'Processing') o.status = 'Processing';
    else if (b.status === 'Completed') {
      const note = str(b.note, 500);
      need((b.file && b.file.dataUrl) || note, 'Slip upload karein ya note likhein');
      let file;
      if (b.file && b.file.dataUrl) { try { file = saveFile(b.file.dataUrl, b.file.name, o.uid); } catch (e) { throw new Bad(e.message); } }
      o.result = { file, note }; completeOrder(o);
    } else if (b.status === 'Rejected') {
      const reason = str(b.reason, 500);
      need(reason, 'Reject karne ka karan likhein');
      rejectOrder(o, reason);
    } else throw new Bad('Galat status');
    audit(me, 'Order', `#${o.id} -> ${o.status}`);
  },

  complaint(me, b) {
    need(me.role === 'customer', 'Sirf customer', 403);
    const msg = str(b.msg, 800); need(msg, 'Problem likhein');
    db.complaints.unshift({ id: nextId('TKT', db.complaints), uid: me.id, uname: me.u, msg, reply: '', status: 'Open', t: now() });
    alertAdmin(`Nayi complaint: ${me.name}\n${msg}`);
  },
  reply(me, b) {
    staffOnly(me);
    const c = db.complaints.find(x => x.id === b.id), r = str(b.reply, 800);
    need(c && r, 'Reply likhein');
    c.reply = r; c.status = 'Resolved';
    notify(c.uid, 'Complaint ka jawab', r);
  },
  password(me, b) {
    need(checkPass(b.old, me.hash), 'Purana password galat hai');
    need(String(b.next || '').length >= 8, 'Naya password 8+ akshar ka ho');
    me.hash = scrypt(b.next);
  },

  async payCreate(me, b) {
    need(me.role === 'customer', 'Sirf customer', 403);
    need(RZP_ID && RZP_SECRET, 'Online payment abhi set nahi hai', 503);
    const amt = Number(b.amount);
    need(Number.isInteger(amt) && amt >= 1 && amt <= 50000, '₹1 se ₹50000 ke beech amount dalein');
    const r = await request('POST', `${RZP_BASE}/v1/orders`, {
      'Content-Type': 'application/json', Authorization: 'Basic ' + Buffer.from(`${RZP_ID}:${RZP_SECRET}`).toString('base64')
    }, JSON.stringify({ amount: amt * 100, currency: 'INR', receipt: 'w_' + rid(8) }));
    need(r.status === 200 && r.json && r.json.id, (r.json && r.json.error && r.json.error.description) || 'Razorpay error', 502);
    db.pays.unshift({ id: nextId('PAY', db.pays), uid: me.id, uname: me.u, amt, orderId: r.json.id, status: 'Created', t: now() });
    return { pay: { key: RZP_ID, orderId: r.json.id, amount: amt * 100, name: db.settings.title } };
  },
  payVerify(me, b) {
    const p = db.pays.find(x => x.orderId && x.orderId === b.razorpay_order_id && x.uid === me.id);
    need(p, 'Payment record nahi mila', 404);
    const sig = crypto.createHmac('sha256', RZP_SECRET).update(`${p.orderId}|${b.razorpay_payment_id}`).digest('hex');
    need(RZP_SECRET && safeEq(sig, b.razorpay_signature || ''), 'Payment verify nahi hua');
    creditPayment(p, str(b.razorpay_payment_id, 60));
  },

  saveService(me, b) {
    adminOnly(me);
    let s = b.id && db.services.find(x => x.id === b.id);
    const name = str(b.name, 80), price = Number(b.price);
    need(name && Number.isFinite(price) && price >= 0, 'Naam aur sahi price dalein');
    if (!s) {
      s = { id: nextId('SRV', db.services), isApi: false, on: true, icon: 'Memo', fields: [] };
      db.services.push(s);
    }
    Object.assign(s, { name, price: money(price), desc: str(b.desc, 200), cat: str(b.cat, 20) || 'form' });
    if (s.isApi) {
      const ep = str(b.endpoint, 120);
      need(!ep || /^\/[\w\-./]+$/.test(ep), 'Endpoint /api/... jaisa ho (bina ? ke)');
      s.endpoint = ep;
    } else {
      const fields = str(b.fields, 1000).split('\n').map(line => {
        const [label, type, req] = line.split('|').map(x => (x || '').trim());
        if (!label) return null;
        const [kind, ...opts] = (type || 'text').split(':');
        const t = ['text', 'tel', 'email', 'number', 'date', 'file', 'dropdown'].includes(kind) ? kind : 'text';
        return F(label, t, req !== 'optional', t === 'dropdown' ? { opts: opts.join(':') } : {});
      }).filter(Boolean);
      need(fields.length, 'Kam se kam ek field dalein');
      s.fields = fields;
    }
    audit(me, 'Service', `${s.name} ₹${s.price}`);
  },
  toggleService(me, b) {
    adminOnly(me);
    const s = db.services.find(x => x.id === b.id); need(s, 'Service nahi mili', 404);
    s.on = s.on === false;
    audit(me, 'Service', `${s.name} ${s.on ? 'ON' : 'OFF'}`);
  },
  deleteService(me, b) {
    adminOnly(me);
    const s = db.services.find(x => x.id === b.id); need(s, 'Service nahi mili', 404);
    s.archived = true;
    audit(me, 'Service delete', s.name);
  },
  lockUser(me, b) {
    adminOnly(me);
    const u = userById(b.id); need(u && u.id !== me.id, 'Is user ko block nahi kar sakte');
    u.locked = !u.locked;
    if (u.locked) Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.id) delete db.sessions[k]; });
    audit(me, 'User', `${u.id} ${u.locked ? 'Blocked' : 'Unblocked'}`);
  },
  resetPassword(me, b) {
    adminOnly(me);
    const u = userById(b.id); need(u && String(b.next || '').length >= 8, 'Password 8+ akshar ka ho');
    u.hash = scrypt(b.next);
    Object.keys(db.sessions).forEach(k => { if (db.sessions[k].uid === u.id) delete db.sessions[k]; });
    audit(me, 'Password reset', u.id);
  },
  wallet(me, b) {
    adminOnly(me);
    const u = db.users.find(x => x.id === str(b.user) || x.u === str(b.user));
    const amt = money(b.amount);
    need(u && u.role === 'customer', 'Customer nahi mila');
    need(amt > 0 && ['Credit', 'Debit'].includes(b.type), 'Sahi amount dalein');
    need(b.type === 'Credit' || u.wallet >= amt, 'Balance itna nahi hai');
    txn(u, b.type, amt, str(b.reason) || 'Admin adjustment');
    notify(u.id, 'Wallet update', `${b.type === 'Credit' ? '+' : '-'}₹${amt}`);
    audit(me, 'Wallet', `${u.id} ${b.type} ${amt}`);
  },
  createStaff(me, b) {
    adminOnly(me);
    const name = str(b.name, 60), u = str(b.user, 30);
    need(name && u && String(b.pass || '').length >= 8, 'Naam, username aur 8+ akshar password');
    need(!db.users.some(x => x.u === u), 'Username pehle se hai');
    db.users.push({ id: nextId('STF', db.users), u, name, role: 'staff', hash: scrypt(b.pass), wallet: 0, created: now() });
    audit(me, 'Staff', u);
  },
  announce(me, b) {
    adminOnly(me);
    const msg = str(b.msg, 500), uid = str(b.uid) || 'ALL';
    need(msg, 'Message likhein');
    notify(uid, 'Admin Notice', msg);
  },
  settings(me, b) {
    adminOnly(me);
    const S = db.settings;
    S.title = str(b.title, 60) || S.title;
    S.notice = str(b.notice, 300);
    S.waNumber = str(b.waNumber, 20);
    S.logoUrl = str(b.logoUrl, 300);
    if (str(b.tgBotToken)) S.tgBotToken = str(b.tgBotToken);
    S.tgChatId = str(b.tgChatId, 40);
    audit(me, 'Settings', 'Updated');
  }
};

/* ---------- http ---------- */
const hits = new Map();
function limit(key, max, ms) {
  const t = Date.now(), h = (hits.get(key) || []).filter(x => t - x < ms);
  h.push(t); hits.set(key, h);
  need(h.length <= max, 'Bahut zyada koshish. Thodi der baad karein.', 429);
}
setInterval(() => hits.clear(), 3600000).unref();

function send(req, res, code, body, type = 'application/json', extra = {}) {
  let buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body));
  const headers = { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...extra };
  if (buf.length > 1000 && /json|text|javascript/.test(type) && /gzip/.test(req.headers['accept-encoding'] || '')) { buf = zlib.gzipSync(buf); headers['Content-Encoding'] = 'gzip'; }
  res.writeHead(code, headers);
  res.end(buf);
}
function rawBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', c => { size += c.length; if (size > MAX_BODY) { reject(new Bad('Files bahut badi hain', 413)); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
function session(req) {
  const m = /(?:^|;\s*)sid=([a-f0-9]{64})/.exec(req.headers.cookie || '');
  const s = m && db.sessions[m[1]];
  if (!s || s.exp < Date.now()) return {};
  const me = userById(s.uid);
  return me && !me.locked ? { me, sid: m[1] } : {};
}
function startSession(req, res, me) {
  Object.keys(db.sessions).forEach(k => { if (db.sessions[k].exp < Date.now()) delete db.sessions[k]; });
  const sid = rid(32);
  db.sessions[sid] = { uid: me.id, exp: Date.now() + SESSION_MS };
  persist();
  const secure = req.headers['x-forwarded-proto'] === 'https' ? '; Secure' : '';
  res.setHeader('Set-Cookie', `sid=${sid}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MS / 1000}${secure}`);
}

const STATIC = { '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/script.js': ['script.js', 'application/javascript'], '/style.css': ['style.css', 'text/css'] };
const CSP = "default-src 'self'; script-src 'self' https://checkout.razorpay.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://*.razorpay.com; frame-src https://*.razorpay.com; object-src 'none'; base-uri 'none'; frame-ancestors 'none'";

async function handle(req, res) {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  if (req.method === 'GET' && STATIC[p]) {
    const [f, type] = STATIC[p];
    return send(req, res, 200, fs.readFileSync(path.join(__dirname, f)), type + '; charset=utf-8', { 'Cache-Control': 'no-cache', 'Content-Security-Policy': CSP });
  }
  const { me, sid } = session(req);
  if (req.method === 'GET' && p === '/api/me') {
    if (!me) return send(req, res, 200, { me: null, settings: publicSettings() });
    return send(req, res, 200, url.searchParams.get('v') === String(ver) ? { same: true } : view(me));
  }
  if (req.method === 'GET' && p.startsWith('/api/file/')) {
    const id = p.slice(10), f = /^[a-f0-9]{32}$/.test(id) && db.files[id];
    need(me && f && (me.role !== 'customer' || f.owner === me.id), 'File nahi mili', 404);
    return send(req, res, 200, fs.readFileSync(path.join(UPLOADS, id)), f.mime, { 'Content-Disposition': `${url.searchParams.has('dl') ? 'attachment' : 'inline'}; filename="${f.name}"` });
  }
  if (req.method === 'GET' && p === '/api/backup') {
    need(me && me.role === 'admin', 'Sirf admin', 403);
    const { sessions, ...safe } = db;
    return send(req, res, 200, { data: safe }, 'application/json', { 'Content-Disposition': 'attachment; filename="portal-backup.json"' });
  }
  need(req.method === 'POST' && p.startsWith('/api/'), 'Not found', 404);

  if (p === '/api/pay/webhook') {
    const raw = await rawBody(req);
    need(RZP_HOOK && safeEq(crypto.createHmac('sha256', RZP_HOOK).update(raw).digest('hex'), req.headers['x-razorpay-signature'] || ''), 'Bad signature');
    const ev = JSON.parse(raw), e = ev.payload && ev.payload.payment && ev.payload.payment.entity;
    const pay = e && db.pays.find(x => x.orderId === e.order_id);
    if (pay && (ev.event === 'payment.captured' || ev.event === 'order.paid') && e.amount === pay.amt * 100) { creditPayment(pay, e.id); persist(); }
    return send(req, res, 200, { ok: true });
  }

  need(/^application\/json/.test(req.headers['content-type'] || ''), 'JSON chahiye', 415);
  let b;
  try { b = JSON.parse((await rawBody(req)).toString() || '{}') || {}; }
  catch (e) { throw e instanceof Bad ? e : new Bad('Invalid JSON'); }
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',').pop().trim();
  const action = p.slice(5);

  if (action === 'login') {
    const u = str(b.user, 40);
    limit(`login:${ip}:${u}`, 8, 600000);
    limit(`login-user:${u}`, 30, 600000);
    const user = db.users.find(x => (x.u === u || (x.mobile && x.mobile === u)) && checkPass(b.pass, x.hash));
    need(user, 'Galat username ya password', 401);
    need(!user.locked, 'Account block hai. Admin se sampark karein.', 403);
    if (!String(user.hash).startsWith('s2:')) user.hash = scrypt(b.pass);
    startSession(req, res, user);
    return send(req, res, 200, view(user));
  }
  if (action === 'register') {
    limit(`reg:${ip}`, 5, 3600000);
    const name = str(b.name, 60), mobile = str(b.mobile, 10), u = str(b.user, 30);
    need(name && /^[6-9]\d{9}$/.test(mobile), 'Naam aur sahi 10-digit mobile dalein');
    need(/^[\w.\-]{3,30}$/.test(u), 'Username 3+ akshar (a-z, 0-9)');
    need(String(b.pass || '').length >= 8, 'Password 8+ akshar ka rakhein');
    need(!db.users.some(x => [x.u, x.mobile].includes(u) || [x.u, x.mobile].includes(mobile)), 'Mobile ya username pehle se registered hai');
    const user = { id: nextId('CUS', db.users), u, name, mobile, role: 'customer', hash: scrypt(b.pass), wallet: 0, created: now() };
    db.users.push(user);
    startSession(req, res, user);
    return send(req, res, 200, view(user));
  }
  need(me, 'Login karein', 401);
  if (action === 'logout') {
    delete db.sessions[sid]; persist();
    res.setHeader('Set-Cookie', 'sid=; Path=/; Max-Age=0');
    return send(req, res, 200, { ok: true });
  }
  need(Object.hasOwn(actions, action), 'Not found', 404);
  const extra = await actions[action](me, b);
  persist();
  send(req, res, 200, { ...view(me), ...(extra || {}) });
}

boot();
http.createServer((req, res) => {
  handle(req, res).catch(e => {
    if (!(e instanceof Bad)) console.error(e);
    if (!res.headersSent) send(req, res, e.code >= 400 && e.code < 600 ? e.code : 500, { error: e instanceof Bad ? e.message : 'Server error' });
  });
}).listen(PORT, () => console.log('Portal running on ' + PORT));
