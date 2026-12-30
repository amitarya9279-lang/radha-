const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

let Razorpay = null;
try { Razorpay = require('razorpay'); } catch (e) {}

const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || __dirname;
const FILE = path.join(DATA_DIR, 'data.json');
const MAX_BODY = 100 * 1024 * 1024;

const RZP_KEY_ID = (process.env.RZP_KEY_ID || process.env.RAZORPAY_KEY_ID || '').trim();
const RZP_KEY_SECRET = (process.env.RZP_KEY_SECRET || process.env.RAZORPAY_KEY_SECRET || '').trim();
const rzp = (Razorpay && RZP_KEY_ID && RZP_KEY_SECRET)
  ? new Razorpay({ key_id: RZP_KEY_ID, key_secret: RZP_KEY_SECRET })
  : null;

const QUIZZELLA_API_KEY = (process.env.QUIZZELLA_API_KEY || '').trim();
const QUIZZELLA_BASE_URL = (process.env.QUIZZELLA_BASE_URL || 'https://quizella.org').trim().replace(/\/+$/, '');

const TG_BOT_TOKEN = (process.env.TG_BOT_TOKEN || '').trim();
const TG_CHAT_ID = (process.env.TG_CHAT_ID || '').trim();

const FALLBACK_SERVICES = {
  SRV0009: { id: 'SRV0009', name: 'LL EXAM ADVANCE — 10 MINUTE KE ANDAR', price: 40, discount: 0, isApi: false, on: true, archived: false },
  SRV0011: { id: 'SRV0011', name: 'PAN Apply Correction', price: 150, discount: 0, isApi: false, on: true, archived: false },
  SRV0062: { id: 'SRV0062', name: 'Voter PDF Instant', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0063: { id: 'SRV0063', name: 'Vehicle RC PDF', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0064: { id: 'SRV0064', name: 'Driving Licence (DL) PDF HD', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0065: { id: 'SRV0065', name: 'PAN Find (Aadhaar / Mobile)', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0066: { id: 'SRV0066', name: 'Kisan DBT / Agristack Card', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0067: { id: 'SRV0067', name: 'Learning Licence Request', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0068: { id: 'SRV0068', name: 'Birth Certificate (Original QR)', price: 0, discount: 0, isApi: false, on: true, archived: false },
  SRV0069: { id: 'SRV0069', name: 'LL EXAM', price: 0, discount: 0, isApi: false, on: true, archived: false }
};

let state = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [], notifications: [], walletTxns: [],
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: { title: 'FAST PRINT PORTAL', notice: 'Welcome to Fast Print Portal' }
};
let rev = 1;

try {
  if (fs.existsSync(FILE)) {
    const j = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    state = Object.assign(state, j.data || j);
    rev = j.rev || 1;
  }
} catch (e) {}

function ensureArrays() {
  if (!Array.isArray(state.users)) state.users = [];
  if (!Array.isArray(state.services)) state.services = [];
  if (!Array.isArray(state.orders)) state.orders = [];
  if (!Array.isArray(state.pays)) state.pays = [];
  if (!Array.isArray(state.complaints)) state.complaints = [];
  if (!Array.isArray(state.logs)) state.logs = [];
  if (!Array.isArray(state.notifications)) state.notifications = [];
  if (!Array.isArray(state.walletTxns)) state.walletTxns = [];
  if (!state.seq) state.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  if (!state.settings) state.settings = { title: 'FAST PRINT PORTAL', notice: 'Welcome to Fast Print Portal' };
}

function ensureFallbackServices() {
  ensureArrays();
  Object.values(FALLBACK_SERVICES).forEach(fb => {
    const existing = state.services.find(s => s && s.id === fb.id);
    if (!existing) {
      state.services.push({ ...fb });
    } else {
      if (existing.archived) existing.archived = false;
      if (existing.on === false) existing.on = true;
    }
  });
}
ensureFallbackServices();

function nextId(prefix, pad = 4) {
  ensureArrays();
  const n = Number(state.seq[prefix] || 1);
  state.seq[prefix] = n + 1;
  return prefix + String(n).padStart(pad, '0');
}

function nowStr() {
  return new Date().toLocaleString('en-IN');
}

function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ rev, data: state }));
    fs.renameSync(tmp, FILE);
    return true;
  } catch (e) {
    console.error('Persist error:', e.message);
    return false;
  }
}

function hashPass(p) {
  return crypto.createHash('sha256').update('pp:' + String(p || '')).digest('hex');
}

function sendTelegramAlert(text, cb) {
  const token = TG_BOT_TOKEN || (state && state.settings && String(state.settings.tgBotToken || '').trim()) || '';
  const chatId = TG_CHAT_ID || (state && state.settings && String(state.settings.tgChatId || '').trim()) || '';
  if (!token || !chatId) {
    if (cb) cb({ ok: false, error: 'Telegram Bot Token / Chat ID set nahi hai' });
    return;
  }
  const body = JSON.stringify({ chat_id: chatId, text: String(text || '').slice(0, 3800), parse_mode: 'HTML' });
  const req = https.request({
    hostname: 'api.telegram.org',
    path: `/bot${token}/sendMessage`,
    method: 'POST',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(body) }
  }, r => {
    const chunks = [];
    r.on('data', c => chunks.push(c));
    r.on('end', () => { if (cb) cb({ ok: r.statusCode >= 200 && r.statusCode < 300 }); });
  });
  req.on('error', () => { if (cb) cb({ ok: false }); });
  req.write(body);
  req.end();
}

function forwardQuizella(endpoint, payload, cb) {
  const effectiveKey = QUIZZELLA_API_KEY || (state && state.settings && String(state.settings.quizellaApiKey || '').trim()) || '';
  if (!effectiveKey) {
    return cb({ ok: false, status: 500, error: 'Quizella API Key set nahi hai (Env ya Admin Settings me dalein)' });
  }
  let rawEp = String(endpoint || '').trim();
  if (/^https?:\/\//i.test(rawEp)) {
    try { rawEp = new URL(rawEp).pathname; } catch (e) {}
  }
  const cleanEp = rawEp.startsWith('/') ? rawEp : '/' + rawEp;
  if (!cleanEp || cleanEp === '/') {
    return cb({ ok: false, status: 400, error: 'Invalid endpoint' });
  }
  let targetUrl;
  try { targetUrl = new URL(QUIZZELLA_BASE_URL + cleanEp); }
  catch (e) { return cb({ ok: false, status: 400, error: 'Invalid endpoint' }); }

  if (payload && typeof payload === 'object') {
    Object.entries(payload).forEach(([k, v]) => {
      if (v === undefined || v === null) return;
      const s = String(v).trim();
      if (!s || s.startsWith('data:')) return;
      targetUrl.searchParams.set(k, s);
    });
  }
  targetUrl.searchParams.set('api_key', effectiveKey);

  const lib = targetUrl.protocol === 'https:' ? https : http;
  const req = lib.request({
    hostname: targetUrl.hostname,
    port: targetUrl.port || (targetUrl.protocol === 'https:' ? 443 : 80),
    path: targetUrl.pathname + targetUrl.search,
    method: 'GET',
    timeout: 25000,
    headers: { 'X-API-Key': effectiveKey }
  }, apiRes => {
    const chunks = [];
    apiRes.on('data', c => chunks.push(c));
    apiRes.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      let parsed = null;
      try { parsed = JSON.parse(raw); } catch (e) { parsed = { raw }; }
      const contentType = String(apiRes.headers['content-type'] || '').toLowerCase();
      if (contentType.includes('application/pdf') && apiRes.statusCode >= 200 && apiRes.statusCode < 300) {
        return cb({
          ok: true,
          status: 200,
          data: { ok: true, pdf_base64: Buffer.concat(chunks).toString('base64') },
          error: null
        });
      }
      const statusFlag = parsed && (parsed.ok === true || parsed.status === true || parsed.status === 'success' || parsed.status === 200 || parsed.success === true);
      const ok = apiRes.statusCode >= 200 && apiRes.statusCode < 300 && parsed && !parsed.error && (statusFlag || (!('status' in parsed) && !('ok' in parsed) && Object.keys(parsed).length > 0 && !parsed.raw));
      cb({
        ok,
        status: ok ? 200 : (apiRes.statusCode >= 400 ? apiRes.statusCode : 400),
        data: parsed,
        error: ok ? null : ((parsed && (parsed.message || parsed.error || parsed.msg)) || 'API failed')
      });
    });
  });
  req.on('timeout', () => { req.destroy(); cb({ ok: false, status: 504, error: 'Quizella API timeout' }); });
  req.on('error', err => cb({ ok: false, status: 502, error: err.message || 'Connection error' }));
  req.end();
}

const send = (res, code, obj) => {
  res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
};

function readBody(req, res, cb) {
  let size = 0; const chunks = []; let aborted = false;
  req.on('data', c => {
    if (aborted) return;
    size += c.length;
    if (size > MAX_BODY) {
      aborted = true;
      send(res, 413, { ok: false, error: 'Payload too large (photo/file size kam karein)' });
      return req.destroy();
    }
    chunks.push(c);
  });
  req.on('end', () => {
    if (aborted) return;
    try { cb(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
    catch (e) { send(res, 400, { ok: false, error: 'Invalid JSON' }); }
  });
}

http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/api/rev' && req.method === 'GET') {
    const qReady = !!(QUIZZELLA_API_KEY || (state && state.settings && state.settings.quizellaApiKey));
    return send(res, 200, { rev, rzpReady: !!rzp, quizellaReady: qReady });
  }

  if (url === '/api/state' && req.method === 'GET') {
    ensureFallbackServices();
    const qReady = !!(QUIZZELLA_API_KEY || (state && state.settings && state.settings.quizellaApiKey));
    return send(res, 200, { rev, rzpReady: !!rzp, quizellaReady: qReady, data: state });
  }

  if (url === '/api/auth/register' && req.method === 'POST') {
    return readBody(req, res, j => {
      ensureArrays();
      const name = String(j.name || '').trim();
      const mobile = String(j.mobile || '').trim();
      const u = String(j.u || '').trim();
      const passHash = j.hash ? String(j.hash) : hashPass(j.password || '');
      if (!name || !mobile || !u || !passHash) {
        return send(res, 400, { ok: false, error: 'Sabhi zaroori details bharein.' });
      }
      if (state.users.some(x => String(x.u || '').toLowerCase() === u.toLowerCase() || (mobile && String(x.mobile || '') === mobile))) {
        return send(res, 409, { ok: false, error: 'Yeh Username ya Mobile pehle se registered hai.' });
      }
      const user = {
        id: nextId('CUS', 4),
        u, name, mobile, role: 'customer', hash: passHash, wallet: 0,
        totalRecharged: 0, loginCount: 0, created: nowStr(), isOnline: false, lastSeen: Date.now()
      };
      state.users.push(user);
      state.logs.unshift({ t: user.created, by: `${name} (New User)`, action: 'Register', detail: `${user.id} (${u} / ${mobile})` });
      if (state.logs.length > 500) state.logs.length = 500;
      rev++;
      if (!persist()) {
        state.users = state.users.filter(x => x.id !== user.id);
        return send(res, 500, { ok: false, error: 'Server storage write fail hua.' });
      }
      sendTelegramAlert(`🆕 <b>New Customer Registered</b>\nID: ${user.id}\nName: ${user.name}\nUser: ${user.u}\nMobile: ${user.mobile}\nTime: ${user.created}`);
      return send(res, 201, { ok: true, user, rev });
    });
  }

  if (url === '/api/auth/login' && req.method === 'POST') {
    return readBody(req, res, j => {
      ensureArrays();
      const u = String(j.u || '').trim();
      const passHash = j.hash ? String(j.hash) : hashPass(j.password || '');
      const roleGroup = String(j.roleGroup || 'customer');
      if (!u || !passHash) return send(res, 400, { ok: false, error: 'Username/Mobile aur Password dalein.' });

      let user = null;
      if (roleGroup === 'staff') {
        user = state.users.find(x => ['admin', 'staff', 'distributor', 'operator'].includes(x.role) && x.u === u && x.hash === passHash);
        if (!user && !state.users.some(x => x.role === 'admin') && u === 'admin' && j.password) {
          user = { id: 'ADM0001', u: 'admin', name: 'Super Admin', role: 'admin', hash: passHash, wallet: 0, loginCount: 0, created: nowStr() };
          state.users.push(user);
        }
      } else {
        user = state.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === passHash);
      }

      if (!user) return send(res, 401, { ok: false, error: 'Galat login details.' });
      if (user.locked) return send(res, 403, { ok: false, error: 'Aapka account block hai. Admin se sampark karein.' });
      if (j.roleSel && j.roleSel !== 'auto' && user.role !== j.roleSel) {
        return send(res, 403, { ok: false, error: `Yeh account ${user.role} ke liye hai.` });
      }

      user.loginCount = Number(user.loginCount || 0) + 1;
      user.lastLoginAt = nowStr();
      user.lastSeen = Date.now();
      user.isOnline = true;
      rev++;
      persist();
      return send(res, 200, { ok: true, user, rev });
    });
  }

  if (url === '/api/telegram-alert' && req.method === 'POST') {
    return readBody(req, res, j => sendTelegramAlert(j.text || '', r => send(res, 200, r)));
  }

  if (url === '/api/orders/submit' && req.method === 'POST') {
    return readBody(req, res, j => {
      ensureFallbackServices();
      const uid = String(j.uid || '');
      const sid = String(j.sid || '');
      const requestKey = String(j.requestKey || '');
      const user = state.users.find(x => x.id === uid);
      let service = state.services.find(x => String(x.id) === sid);
      if (!user || user.locked) return send(res, 403, { ok: false, error: 'Account unavailable' });

      if (!service) {
        const snap = j.serviceSnapshot && typeof j.serviceSnapshot === 'object' ? j.serviceSnapshot : null;
        const snapId = String((snap && snap.id) || '');
        const snapName = String((snap && snap.name) || '').trim();
        if (!snap || snapId !== sid || !snapName) {
          return send(res, 404, { ok: false, error: 'Service server par nahi mili. Admin panel se service save/sync karein.' });
        }
        service = {
          ...snap,
          id: sid,
          name: snapName,
          price: Math.max(0, Number(snap.price || 0)),
          discount: Math.max(0, Number(snap.discount || 0)),
          fields: Array.isArray(snap.fields) ? snap.fields : [],
          on: true,
          archived: false
        };
        state.services.unshift(service);
      }
      if (service.archived || service.on === false) {
        service.archived = false;
        service.on = true;
      }

      if (requestKey) {
        const prior = state.orders.find(x => x.requestKey === requestKey);
        if (prior) return send(res, 200, { ok: true, duplicate: true, order: prior, wallet: user.wallet, rev });
      }
      const price = Math.max(0, Number(service.price || 0) - Number(service.discount || 0));
      if (user.role !== 'admin' && Number(user.wallet || 0) < price) {
        return send(res, 400, { ok: false, error: 'Insufficient wallet balance', wallet: Number(user.wallet || 0), required: price });
      }
      const id = nextId('ORD', 6);
      const ts = nowStr();
      user.wallet = Math.max(0, Number(user.wallet || 0) - price);
      const order = {
        id, requestKey, sid, sname: service.name, uid: user.id, uname: user.u, umobile: user.mobile || '',
        price, formData: j.formData && typeof j.formData === 'object' ? j.formData : {},
        apiPayload: j.apiPayload && typeof j.apiPayload === 'object' ? j.apiPayload : {},
        isApi: !!service.isApi, status: service.isApi ? 'Processing' : 'Pending',
        errorMsg: '', t: ts, refundedAt: ''
      };
      state.orders.unshift(order);
      state.walletTxns.unshift({
        id: 'TXN' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10),
        uid: user.id, uname: user.u, type: 'Debit', amt: price,
        reason: `Order #${id} (${service.name})`, t: ts
      });
      if (state.walletTxns.length > 5000) state.walletTxns.length = 5000;
      rev++;
      if (!persist()) {
        state.orders = state.orders.filter(x => x.id !== id);
        state.walletTxns = state.walletTxns.filter(x => !String(x.reason || '').includes(`Order #${id} (`));
        user.wallet = Number(user.wallet || 0) + price;
        return send(res, 500, { ok: false, error: 'Order server storage mein save nahi hua. Dobara try karein.' });
      }
      send(res, 201, { ok: true, order, wallet: user.wallet, rev });
    });
  }

  if (url === '/api/orders/api-result' && req.method === 'POST') {
    return readBody(req, res, j => {
      ensureArrays();
      const order = state.orders.find(x => x.id === String(j.orderId || ''));
      if (!order) return send(res, 404, { ok: false, error: 'Order not found' });
      if (order.status === 'Rejected' || order.status === 'Completed') return send(res, 409, { ok: false, error: 'Order is already final', order });
      if (!order.isApi) return send(res, 400, { ok: false, error: 'API result is only valid for API orders' });
      if (j.ok === true) {
        order.status = 'Completed';
        order.apiResult = j.result || {};
        order.adminNote = 'API completed successfully';
        order.errorMsg = '';
        order.refundedAt = '';
      } else {
        order.status = 'Processing';
        order.errorMsg = String(j.error || 'API response failed; admin review required').slice(0, 500);
      }
      order.updatedAt = nowStr();
      rev++; persist();
      const user = state.users.find(x => x.id === order.uid);
      send(res, 200, { ok: true, order, wallet: user ? user.wallet : null, rev });
    });
  }

  // STRICT: Refund ONLY on Rejected; NEVER on Completed
  if (url === '/api/orders/status' && req.method === 'POST') {
    return readBody(req, res, j => {
      ensureArrays();
      const actor = state.users.find(x => x.id === String(j.actorId || ''));
      if (!actor || !['admin', 'staff', 'distributor', 'operator'].includes(actor.role)) {
        return send(res, 403, { ok: false, error: 'Admin/Staff permission required' });
      }
      const order = state.orders.find(x => x.id === String(j.orderId || ''));
      if (!order) return send(res, 404, { ok: false, error: 'Order not found' });
      const next = String(j.status || '');
      if (!['Processing', 'Completed', 'Rejected'].includes(next)) {
        return send(res, 400, { ok: false, error: 'Invalid order status' });
      }
      if (order.status === 'Rejected' || order.status === 'Completed') {
        return send(res, 409, { ok: false, error: 'Order is already final', order });
      }

      if (next === 'Completed') {
        if (!order.isApi && !j.resultImage && !j.forceNoFile) {
          return send(res, 400, { ok: false, error: 'Manual order complete karne ke liye file upload zaroori hai!' });
        }
        if (j.resultImage) {
          order.resultImage = j.resultImage;
          order.resultFileName = String(j.resultFileName || 'result-file').slice(0, 180);
        }
        if (j.adminNote) order.adminNote = String(j.adminNote).slice(0, 1000);
        order.status = 'Completed';
        order.refundedAt = '';
        order.updatedAt = nowStr();
        state.notifications.unshift({
          id: 'NTF' + Date.now().toString().slice(-6),
          uid: order.uid, title: `Order #${order.id} Completed`,
          msg: `Aapka order (${order.sname}) complete ho gaya hai. File download karein.`,
          type: 'success', read: false, t: order.updatedAt
        });
      } else if (next === 'Rejected') {
        const user = state.users.find(x => x.id === order.uid);
        if (user && !order.refundedAt) {
          user.wallet = Number(user.wallet || 0) + Number(order.price || 0);
          order.refundedAt = nowStr();
          state.walletTxns.unshift({
            id: 'TXN' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10),
            uid: user.id, uname: user.u, type: 'Refund', amt: Number(order.price || 0),
            reason: `Reject refund #${order.id}`, t: order.refundedAt
          });
        }
        order.rejectReason = String(j.reason || 'Rejected by Admin/Staff').slice(0, 500);
        order.status = 'Rejected';
        order.updatedAt = nowStr();
        state.notifications.unshift({
          id: 'NTF' + Date.now().toString().slice(-6),
          uid: order.uid, title: `Order #${order.id} Rejected`,
          msg: `Reason: ${order.rejectReason} — ₹${order.price} wallet me refund ho gaya.`,
          type: 'error', read: false, t: order.updatedAt
        });
      } else {
        order.status = 'Processing';
        order.updatedAt = nowStr();
      }

      if (state.notifications.length > 300) state.notifications.length = 300;
      rev++; persist();
      const user = state.users.find(x => x.id === order.uid);
      send(res, 200, { ok: true, order, wallet: user ? user.wallet : null, rev });
    });
  }

  if (url === '/api/quizella-proxy' && req.method === 'POST') {
    return readBody(req, res, j => forwardQuizella(j.endpoint, j.payload, r => send(res, r.ok ? 200 : r.status, r)));
  }

  if (url === '/api/create-order' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay not configured' });
    return readBody(req, res, async j => {
      try {
        const amt = Math.round(Number(j.amount || 0));
        if (!amt || amt < 1) return send(res, 400, { error: 'Amount kam se kam ₹1 hona chahiye' });
        const order = await rzp.orders.create({ amount: amt * 100, currency: 'INR', receipt: 'rcpt_' + Date.now() });
        send(res, 200, { orderId: order.id, amount: order.amount, keyId: RZP_KEY_ID });
      } catch (err) { send(res, 500, { error: err.message }); }
    });
  }

  if (url === '/api/verify-payment' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay not configured' });
    return readBody(req, res, j => {
      ensureArrays();
      const expected = crypto.createHmac('sha256', RZP_KEY_SECRET)
        .update(j.razorpay_order_id + '|' + j.razorpay_payment_id).digest('hex');
      if (expected !== j.razorpay_signature) return send(res, 400, { error: 'Invalid signature' });
      const user = state.users.find(u => u.id === j.uid);
      if (!user) return send(res, 404, { error: 'User not found' });
      const addAmt = Math.round(Number(j.amount || 0));
      user.wallet = Number(user.wallet || 0) + addAmt;
      user.totalRecharged = Number(user.totalRecharged || 0) + addAmt;
      const ts = nowStr();
      state.walletTxns.unshift({
        id: 'TXN' + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10),
        uid: user.id, uname: user.u, type: 'Credit', amt: addAmt,
        reason: `Razorpay Add (${j.razorpay_payment_id || ''})`, t: ts
      });
      state.pays.unshift({
        id: 'PAY' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, amt: addAmt,
        method: 'Razorpay',
        utr: j.razorpay_payment_id || '', status: 'Completed', t: ts
      });
      rev++; persist();
      sendTelegramAlert(`💰 <b>Wallet Added (Razorpay)</b>\nUser: ${user.name} (${user.u})\nAmount: ₹${addAmt}\nPay ID: ${j.razorpay_payment_id || '-'}`);
      send(res, 200, { ok: true, wallet: user.wallet, rev });
    });
  }

  if (url === '/api/state' && req.method === 'PUT') {
    return readBody(req, res, body => {
      if (!body || !body.data || typeof body.data !== 'object') {
        return send(res, 400, { error: 'invalid data' });
      }
      ensureArrays();
      const incoming = body.data;
      if (!Array.isArray(incoming.users)) incoming.users = state.users;
      if (!Array.isArray(incoming.services)) incoming.services = state.services;
      if (!Array.isArray(incoming.orders)) incoming.orders = state.orders;
      if (!Array.isArray(incoming.pays)) incoming.pays = state.pays;
      if (!Array.isArray(incoming.logs)) incoming.logs = state.logs;
      if (!Array.isArray(incoming.notifications)) incoming.notifications = state.notifications;
      if (!Array.isArray(incoming.walletTxns)) incoming.walletTxns = state.walletTxns;
      if (!incoming.seq) incoming.seq = state.seq;
      if (!incoming.settings) incoming.settings = state.settings;

      const orderMap = new Map();
      state.orders.forEach(o => { if (o && o.id) orderMap.set(o.id, o); });
      incoming.orders.forEach(o => {
        if (!o || !o.id) return;
        const old = orderMap.get(o.id);
        if (!old) { orderMap.set(o.id, o); return; }
        const merged = { ...old, ...o };
        if (old.status === 'Completed' || old.status === 'Rejected') {
          merged.status = old.status;
          merged.refundedAt = old.status === 'Completed' ? '' : (old.refundedAt || merged.refundedAt);
        }
        orderMap.set(o.id, merged);
      });
      incoming.orders = Array.from(orderMap.values()).sort((a, b) => String(b.id || '').localeCompare(String(a.id || '')));

      const oldTxnIds = new Set(state.walletTxns.map(t => String(t && t.id || '')));
      const newTxns = incoming.walletTxns.filter(t => t && t.id && !oldTxnIds.has(String(t.id)));
      const walletDelta = new Map();
      newTxns.forEach(t => {
        const uid = String(t.uid || '');
        const amt = Math.abs(Number(t.amt || 0));
        if (!uid || !Number.isFinite(amt)) return;
        const sign = /credit|refund/i.test(String(t.type || '')) ? 1 : -1;
        walletDelta.set(uid, (walletDelta.get(uid) || 0) + sign * amt);
      });
      const userMap = new Map();
      state.users.forEach(u => { if (u && u.id) userMap.set(u.id, u); });
      incoming.users.forEach(u => {
        if (!u || !u.id) return;
        const old = userMap.get(u.id);
        if (!old) { userMap.set(u.id, u); return; }
        const merged = { ...old, ...u };
        merged.wallet = Math.max(0, Number(old.wallet || 0) + Number(walletDelta.get(u.id) || 0));
        merged.loginCount = Math.max(Number(old.loginCount || 0), Number(u.loginCount || 0));
        userMap.set(u.id, merged);
      });
      incoming.users = Array.from(userMap.values());

      const txnMap = new Map();
      state.walletTxns.forEach(t => { if (t && t.id) txnMap.set(String(t.id), t); });
      incoming.walletTxns.forEach(t => { if (t && t.id) txnMap.set(String(t.id), t); });
      incoming.walletTxns = Array.from(txnMap.values()).sort((a, b) => String(b.id).localeCompare(String(a.id))).slice(0, 5000);

      state = incoming;
      ensureFallbackServices();
      rev++;
      persist();
      send(res, 200, { ok: true, rev });
    });
  }

  const serve = (fp, ct) => fs.existsSync(fp)
    ? (res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'no-cache' }), res.end(fs.readFileSync(fp)))
    : (res.writeHead(404), res.end('Not found'));

  if (url === '/' || url === '/index.html') return serve(path.join(__dirname, 'index.html'), 'text/html; charset=utf-8');
  if (url === '/style.css') return serve(path.join(__dirname, 'style.css'), 'text/css; charset=utf-8');
  if (url === '/script.js') return serve(path.join(__dirname, 'script.js'), 'application/javascript; charset=utf-8');
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Fast Print Portal running on ' + PORT));
