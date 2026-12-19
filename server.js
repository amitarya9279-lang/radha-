// FAST PRINT PORTAL v3.0 - Razorpay + Complete Admin + Live Patch Engine
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

let Razorpay = null;
try {
  Razorpay = require('razorpay');
} catch (e) {
  console.log('Warning: razorpay package not installed yet. Run npm install razorpay');
}

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || __dirname;
const FILE = path.join(DATA_DIR, 'data.json');
const MAX_BODY = 100 * 1024 * 1024;

const RZP_KEY_ID = (process.env.RZP_KEY_ID || '').trim();
const RZP_KEY_SECRET = (process.env.RZP_KEY_SECRET || '').trim();
const rzp = (Razorpay && RZP_KEY_ID && RZP_KEY_SECRET)
  ? new Razorpay({ key_id: RZP_KEY_ID, key_secret: RZP_KEY_SECRET })
  : null;

let state = null, rev = 0, lastBackup = 0;

function loadState() {
  try {
    const j = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    state = j.data || j;
    rev = j.rev || 1;
    if (!state.users) state.users = [];
    if (!state.services) state.services = [];
    if (!state.orders) state.orders = [];
    if (!state.pays) state.pays = [];
    if (!state.complaints) state.complaints = [];
    if (!state.patches) state.patches = [];
    if (!state.seq) state.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
    if (!state.settings) state.settings = {};
    console.log('Database loaded: Rev', rev, '| Users:', state.users.length, '| Razorpay:', rzp ? 'LIVE' : 'OFF');
  } catch (e) {
    console.log('New database initialized...');
    state = {
      users: [],
      services: [],
      orders: [],
      pays: [],
      complaints: [],
      patches: [],
      seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
      settings: { title: 'PDF PRINT PORTAL', notice: 'Welcome to PDF Print Portal' }
    };
  }
}
loadState();

function persist() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify({ rev, data: state }));
  if (fs.existsSync(FILE) && Date.now() - lastBackup > 60000) {
    try { fs.copyFileSync(FILE, FILE + '.bak'); lastBackup = Date.now(); } catch (e) {}
  }
  fs.renameSync(tmp, FILE);
}

// ================= v3.1 ADDITIONS (safe merge, file storage, legacy migration) =================
const FILES_DIR = path.join(DATA_DIR, 'files');
const EXTERNALIZE_MIN = 20000; // sirf bade base64 data (approx 15KB+) alag file me jayenge
const MIME_EXT = {
  'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png',
  'image/webp': 'webp', 'image/gif': 'gif', 'application/zip': 'zip', 'text/plain': 'txt',
  'application/msword': 'doc',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx'
};
const EXT_MIME = {
  pdf: 'application/pdf', jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif',
  zip: 'application/zip', txt: 'text/plain; charset=utf-8', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  bin: 'application/octet-stream'
};

// Bade data: URL ko disk file me save karke '/files/<sha256>.<ext>' link se replace karta hai.
function externalizeValue(v) {
  if (typeof v !== 'string' || v.length < EXTERNALIZE_MIN || v.slice(0, 5) !== 'data:') return v;
  try {
    const m = /^data:([^;,]*)((?:;[^;,]*)*),([\s\S]*)$/.exec(v);
    if (!m) return v;
    const isB64 = /;base64/i.test(m[2]);
    const buf = isB64 ? Buffer.from(m[3], 'base64') : Buffer.from(decodeURIComponent(m[3]), 'utf8');
    const ext = MIME_EXT[(m[1] || '').toLowerCase()] || 'bin';
    const name = crypto.createHash('sha256').update(buf).digest('hex') + '.' + ext;
    fs.mkdirSync(FILES_DIR, { recursive: true });
    const fp = path.join(FILES_DIR, name);
    if (!fs.existsSync(fp)) {
      const tmp = fp + '.tmp';
      fs.writeFileSync(tmp, buf);
      fs.renameSync(tmp, fp);
    }
    return '/files/' + name;
  } catch (e) {
    return v; // koi bhi error ho to purana data jaisa tha waisa hi rahega
  }
}
function externalizeState(st) {
  let changed = false;
  (st.orders || []).forEach(o => {
    if (!o) return;
    const f = externalizeValue(o.file);
    if (f !== o.file) { o.file = f; changed = true; }
    if (o.formData && typeof o.formData === 'object') {
      Object.keys(o.formData).forEach(k => {
        const nv = externalizeValue(o.formData[k]);
        if (nv !== o.formData[k]) { o.formData[k] = nv; changed = true; }
      });
    }
  });
  return changed;
}

// Purane settings.customCss/Html/Js ko Live Patch rows me ek baar migrate karta hai (settings me original bacha rehta hai)
function migrateLegacyPatches(st) {
  if (!st.migrations) st.migrations = {};
  if (st.migrations.legacyPatches) return false;
  st.migrations.legacyPatches = true;
  if (!st.patches) st.patches = [];
  if (!st.seq) st.seq = {};
  const S = st.settings || {};
  const specs = [
    ['customHtml', 'html', 'Legacy Staff Desk HTML'],
    ['customCss', 'css', 'Legacy Staff Desk CSS'],
    ['customJs', 'js', 'Legacy Staff Desk JS']
  ];
  specs.forEach(([key, type, name]) => {
    const code = typeof S[key] === 'string' ? S[key] : '';
    if (!code.trim()) return;
    const n = st.seq.PTC || 1;
    st.seq.PTC = n + 1;
    st.patches.push({
      id: 'PTC' + String(n).padStart(3, '0'), name, type, placement: 'top', code,
      enabled: true, legacyKey: key, t: new Date().toLocaleString('en-IN')
    });
  });
  return true;
}

// ---- Safe 3-way merge: purana (stale) tab/user ka save kisi ka order, payment ya wallet overwrite na kare ----
const snaps = new Map(); // rev -> us waqt ka snapshot
const hh = o => crypto.createHash('md5').update(JSON.stringify(o)).digest('hex');
function takeSnap(st) {
  const s = { users: {}, wallets: {}, services: {}, orders: {}, pays: {}, complaints: {}, patches: {},
    settings: JSON.stringify(st.settings || {}), categories: JSON.stringify(st.categories || []) };
  (st.users || []).forEach(u => { s.users[u.id] = JSON.stringify(u); s.wallets[u.id] = Number(u.wallet || 0); });
  ['services', 'complaints', 'patches'].forEach(c => (st[c] || []).forEach(x => { s[c][x.id] = { h: hh(x) }; }));
  ['orders', 'pays'].forEach(c => (st[c] || []).forEach(x => { s[c][x.id] = { h: hh(x), st: x.status }; }));
  return s;
}
function recordSnap() {
  if (!state || snaps.has(rev)) return;
  try {
    snaps.set(rev, takeSnap(state));
    while (snaps.size > 40) snaps.delete(snaps.keys().next().value);
  } catch (e) {}
}
const ID_FMT = { services: ['SRV', 4], orders: ['ORD', 6], pays: ['PAY', 4], complaints: ['TKT', 3], patches: ['PTC', 3] };
const round2 = n => Math.round(Number(n || 0) * 100) / 100;

function mergeStale(inc, base) {
  const KNOWN = ['users', 'services', 'orders', 'pays', 'complaints', 'patches', 'settings', 'categories', 'logs', 'seq', 'rev'];
  const out = Object.assign({}, inc);
  Object.keys(state).forEach(k => { if (KNOWN.indexOf(k) === -1) out[k] = state[k]; });

  const seq = Object.assign({}, state.seq || {});
  Object.keys(inc.seq || {}).forEach(k => { seq[k] = Math.max(Number(seq[k] || 1), Number(inc.seq[k] || 1)); });
  const takeId = (prefix, pad) => { const n = Number(seq[prefix] || 1); seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };
  const undo = {}; // uid -> jo wallet change dobara lagne se rokna hai

  function mergeRecords(col, prepend, onConflict) {
    const baseC = base[col] || {};
    const srvList = state[col] || [];
    const srvMap = new Map(srvList.map(x => [x.id, x]));
    const incIds = new Set();
    const mine = [];
    (inc[col] || []).forEach(it => {
      const b = baseC[it.id], s = srvMap.get(it.id);
      if (!b) { // writer ne naya item banaya
        if (s) {
          if (hh(s) === hh(it)) { incIds.add(it.id); mine.push(s); return; }
          const f = ID_FMT[col];
          mine.push(Object.assign({}, it, { id: takeId(f[0], f[1]) })); // id collision -> nayi id
          return;
        }
        incIds.add(it.id); mine.push(it); return;
      }
      incIds.add(it.id);
      if (!s) return; // server par delete ho chuka hai
      const wChanged = hh(it) !== b.h, sChanged = hh(s) !== b.h;
      if (!wChanged) mine.push(s);
      else if (!sChanged) mine.push(it);
      else mine.push(onConflict ? onConflict(it, s, b) : it);
    });
    const added = srvList.filter(s => !incIds.has(s.id) && !baseC[s.id]); // doosron ne jo naye add kiye
    return prepend ? added.concat(mine) : mine.concat(added);
  }

  // Order/payment: agar server par status pehle hi badal chuka hai to writer ka dobara refund/credit cancel karo
  out.orders = mergeRecords('orders', true, (w, s, b) => {
    if (s.status === b.st) return w;
    if (w.status === 'Rejected' && b.st === 'Pending') undo[w.uid] = (undo[w.uid] || 0) + Number(w.price || 0);
    return s;
  });
  out.pays = mergeRecords('pays', true, (w, s, b) => {
    if (s.status === b.st) return w;
    if (w.status === 'Completed' && b.st === 'Pending') undo[w.uid] = (undo[w.uid] || 0) + Number(w.amt || 0);
    return s;
  });
  out.complaints = mergeRecords('complaints', true);
  out.patches = mergeRecords('patches', true);
  out.services = mergeRecords('services', false);

  // Users: field-level merge + wallet ka delta merge (server ke Razorpay credits kabhi overwrite nahi honge)
  const srvU = new Map((state.users || []).map(u => [u.id, u]));
  const incU = new Set();
  const users = [];
  (inc.users || []).forEach(iu => {
    const su = srvU.get(iu.id), bj = base.users[iu.id];
    if (bj === undefined) {
      if (su) {
        if (hh(su) === hh(iu)) { incU.add(iu.id); users.push(su); return; }
        users.push(Object.assign({}, iu, { id: iu.role === 'staff' ? takeId('STF', 4) : takeId('CUS', 4) }));
        return;
      }
      incU.add(iu.id); users.push(iu); return;
    }
    incU.add(iu.id);
    if (!su) return;
    const bu = JSON.parse(bj), m = Object.assign({}, su);
    Object.keys(iu).forEach(k => {
      if (k === 'wallet') return;
      if (JSON.stringify(iu[k]) !== JSON.stringify(bu[k])) m[k] = iu[k];
    });
    m.wallet = round2(Number(su.wallet || 0) + (Number(iu.wallet || 0) - Number(bu.wallet || 0)) - (undo[iu.id] || 0));
    users.push(m);
  });
  (state.users || []).forEach(su => { if (!incU.has(su.id) && base.users[su.id] === undefined) users.push(su); });
  out.users = users;

  // Settings / categories: sirf tab writer ka lein jab server par unke baad change na hua ho
  const pick = (key, baseJson, dflt) => {
    const iJ = JSON.stringify(inc[key] || dflt), sJ = JSON.stringify(state[key] || dflt);
    if (iJ === baseJson) return state[key];
    if (sJ === baseJson) return inc[key];
    return state[key];
  };
  out.settings = pick('settings', base.settings, {});
  const cats = pick('categories', base.categories, []);
  if (cats === undefined) delete out.categories; else out.categories = cats;

  // Logs: dono ke union (duplicate hata ke), max 150
  const seen = new Set(), logs = [];
  (inc.logs || []).concat(state.logs || []).forEach(l => {
    const k = l && (l.t + '|' + l.by + '|' + l.action);
    if (!seen.has(k)) { seen.add(k); logs.push(l); }
  });
  out.logs = logs.slice(0, 150);
  out.seq = seq;
  return out;
}

const notifyHits = [];
function notifyAllowed() {
  const t = Date.now();
  while (notifyHits.length && t - notifyHits[0] > 60000) notifyHits.shift();
  if (notifyHits.length >= 40) return false;
  notifyHits.push(t);
  return true;
}

function startupMigrations() {
  try {
    let changed = false;
    if (!state.logs) { state.logs = []; changed = true; }
    if (!state.seq) { state.seq = {}; changed = true; }
    ['CUS', 'STF', 'SRV', 'ORD', 'PAY', 'TKT', 'PTC'].forEach(k => { if (!state.seq[k]) { state.seq[k] = 1; changed = true; } });
    if (migrateLegacyPatches(state)) changed = true;
    const hadBlobs = (state.orders || []).some(o => o && ((typeof o.file === 'string' && o.file.slice(0, 5) === 'data:') ||
      Object.values(o.formData || {}).some(v => typeof v === 'string' && v.slice(0, 5) === 'data:')));
    if (hadBlobs && fs.existsSync(FILE) && !fs.existsSync(FILE + '.premigrate')) {
      fs.copyFileSync(FILE, FILE + '.premigrate'); // purana poora data.json safe backup
    }
    if (externalizeState(state)) changed = true;
    if (changed) { rev++; persist(); console.log('Startup migration saved. Rev:', rev); }
  } catch (e) {
    console.log('Startup migration skipped:', e.message);
  }
}
startupMigrations();
recordSnap();
// ================= END v3.1 ADDITIONS =================

function dispatchTelegramAlert(text) {
  if (!state || !state.settings) return;
  const token = (state.settings.tgBotToken || '').trim();
  const chatId = (state.settings.tgChatId || '').trim();
  if (!token || !chatId) return;

  const payload = JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' });
  const req = https.request({
    hostname: 'api.telegram.org',
    path: '/bot' + token + '/sendMessage',
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
  });
  req.on('error', () => {});
  req.write(payload);
  req.end();
}

const send = (res, code, obj) => {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
};

function readBody(req, res, cb) {
  let size = 0;
  const chunks = [];
  req.on('data', c => {
    size += c.length;
    if (size > MAX_BODY) {
      send(res, 413, { error: 'Payload too large' });
      req.destroy();
      return;
    }
    chunks.push(c);
  });
  req.on('end', () => {
    try {
      cb(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
    } catch (e) {
      send(res, 400, { error: 'Invalid JSON' });
    }
  });
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];

  if (url === '/api/rev' && req.method === 'GET') return send(res, 200, { rev, rzpReady: !!rzp });
  if (url === '/api/state' && req.method === 'GET') { recordSnap(); return send(res, 200, { rev, rzpReady: !!rzp, data: state }); }

  // Telegram Notification (v3.1: length limit + rate limit)
  if (url === '/api/notify-admin' && req.method === 'POST') {
    return readBody(req, res, j => {
      if (!notifyAllowed()) return send(res, 429, { error: 'Too many alerts, thodi der baad try karein' });
      if (j.text) dispatchTelegramAlert(String(j.text).slice(0, 1000));
      send(res, 200, { status: 'dispatched' });
    });
  }

  // Razorpay: Create Order
  if (url === '/api/create-order' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay Keys Render Environment me set nahi hain' });
    return readBody(req, res, async j => {
      const amt = Math.round(Number(j.amount || 0));
      if (!amt || amt < 1 || amt > 50000) return send(res, 400, { error: 'Sahi amount (₹1 - ₹50000) dalein' });
      try {
        const order = await rzp.orders.create({
          amount: amt * 100,
          currency: 'INR',
          receipt: 'rcpt_' + Date.now()
        });
        send(res, 200, { orderId: order.id, amount: order.amount, keyId: RZP_KEY_ID });
      } catch (err) {
        send(res, 500, { error: err.message || 'Order creation failed' });
      }
    });
  }

  // Razorpay: Verify Payment & Instant Wallet Add
  if (url === '/api/verify-payment' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay configured nahi hai' });
    return readBody(req, res, j => {
      const { razorpay_order_id, razorpay_payment_id, razorpay_signature, uid, amount } = j;
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return send(res, 400, { error: 'Incomplete payment details' });
      }
      const expected = crypto
        .createHmac('sha256', RZP_KEY_SECRET)
        .update(razorpay_order_id + '|' + razorpay_payment_id)
        .digest('hex');

      if (expected !== razorpay_signature) {
        return send(res, 400, { error: 'Invalid payment signature' });
      }

      const amt = Number(amount || 0);
      const user = (state.users || []).find(u => u.id === uid);
      if (!user) return send(res, 404, { error: 'User not found' });

      // Duplicate protection
      if ((state.pays || []).some(p => p.utr === razorpay_payment_id)) {
        return send(res, 200, { ok: true, wallet: user.wallet, duplicate: true });
      }

      user.wallet = Number(user.wallet || 0) + amt;
      const paySeq = (state.seq && state.seq.PAY) ? state.seq.PAY++ : Date.now();
      const payId = 'PAY' + String(paySeq).padStart(4, '0');
      state.pays.unshift({
        id: payId,
        uid: user.id,
        uname: user.u,
        amt,
        utr: razorpay_payment_id,
        mode: 'Razorpay Auto',
        status: 'Completed',
        t: new Date().toLocaleString('en-IN')
      });
      rev++;
      persist();

      dispatchTelegramAlert(
        `⚡ <b>Razorpay Auto Payment!</b>\n<b>User:</b> ${user.name} (${user.u})\n<b>Amount:</b> ₹${amt}\n<b>Payment ID:</b> ${razorpay_payment_id}`
      );

      send(res, 200, { ok: true, wallet: user.wallet, payId });
    });
  }

  // Save State
  if (url === '/api/state' && req.method === 'PUT') {
    return readBody(req, res, body => {
      const d = body && body.data;
      if (!d || !Array.isArray(d.users) || !d.users.length) return send(res, 400, { error: 'invalid data' });
      const prevState = state, prevRev = rev;
      try { externalizeState(d); } catch (e) {}
      const baseRev = Number(body.baseRev || 0);
      let merged = false;
      if (baseRev && baseRev !== rev) {
        // Purana (stale) save: 3-way merge, taaki wallet/orders/payments overwrite na hon
        const base = snaps.get(baseRev);
        if (!base) return send(res, 409, { error: 'stale', rev });
        try { state = mergeStale(d, base); merged = true; }
        catch (e) { state = prevState; return send(res, 409, { error: 'merge failed', rev }); }
      } else {
        state = d;
        // naye keys (jaise migrations) purane state se carry forward
        Object.keys(prevState || {}).forEach(k => { if (state[k] === undefined) state[k] = prevState[k]; });
      }
      if (!state.patches) state.patches = [];
      if (!state.complaints) state.complaints = [];
      rev++;
      try { persist(); } catch (e) { state = prevState; rev = prevRev; return send(res, 500, { error: 'disk write failed' }); }
      recordSnap();
      send(res, 200, merged ? { rev, merged: true, data: state } : { rev });
    });
  }

  // Static Files
  const serveFile = (filePath, contentType) => {
    if (fs.existsSync(filePath)) {
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'no-cache' });
      return res.end(fs.readFileSync(filePath));
    }
    res.writeHead(404); res.end('Not found');
  };

  // v3.1: externalized uploaded/result files (name = sha256, guess nahi ho sakta)
  if (url.indexOf('/files/') === 0 && req.method === 'GET') {
    const name = url.slice(7);
    if (!/^[a-f0-9]{64}\.[a-z0-9]{2,5}$/.test(name)) { res.writeHead(404); return res.end('Not found'); }
    const fp = path.join(FILES_DIR, name);
    if (!fs.existsSync(fp)) { res.writeHead(404); return res.end('Not found'); }
    const ext = name.split('.').pop();
    const h = {
      'Content-Type': EXT_MIME[ext] || EXT_MIME.bin,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, max-age=31536000, immutable'
    };
    if (!EXT_MIME[ext] || ext === 'bin') h['Content-Disposition'] = 'attachment';
    res.writeHead(200, h);
    return fs.createReadStream(fp).pipe(res);
  }

  if (url === '/' || url === '/index.html') return serveFile(path.join(__dirname, 'index.html'), 'text/html; charset=utf-8');
  if (url === '/style.css') return serveFile(path.join(__dirname, 'style.css'), 'text/css; charset=utf-8');
  if (url === '/script.js') return serveFile(path.join(__dirname, 'script.js'), 'application/javascript; charset=utf-8');

  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Fast Print Portal v3 Running: http://localhost:' + PORT));