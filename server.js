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

const RZP_KEY_ID = (process.env.RZP_KEY_ID || '').trim();
const RZP_KEY_SECRET = (process.env.RZP_KEY_SECRET || '').trim();
const rzp = (Razorpay && RZP_KEY_ID && RZP_KEY_SECRET)
  ? new Razorpay({ key_id: RZP_KEY_ID, key_secret: RZP_KEY_SECRET })
  : null;

const QUIZZELLA_API_KEY = (process.env.QUIZZELLA_API_KEY || '').trim();
const QUIZZELLA_BASE_URL = (process.env.QUIZZELLA_BASE_URL || 'https://quizella.org').trim().replace(/\/+$/, '');

const TG_BOT_TOKEN = (process.env.TG_BOT_TOKEN || '').trim();
const TG_CHAT_ID = (process.env.TG_CHAT_ID || '').trim();

let state = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [],
  notifications: [], walletTxns: [], rzpOrders: {}, usedPayments: {},
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'FAST PRINT PORTAL',
    notice: 'Welcome to Fast Print Portal',
    welcomePopupEnabled: true,
    welcomePopupTitle: 'Welcome to FAST PRINT PORTAL!',
    welcomePopupMsg: 'Sabhi API aur Manual services live hain. Reject hone par paisa wallet me auto-refund hota hai.'
  }
};
let rev = 1;

try {
  if (fs.existsSync(FILE)) {
    const j = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    state = Object.assign(state, j.data || j);
    rev = j.rev || 1;
  }
} catch (e) {}

if (!state.rzpOrders || typeof state.rzpOrders !== 'object') state.rzpOrders = {};
if (!state.usedPayments || typeof state.usedPayments !== 'object') state.usedPayments = {};

function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ rev, data: state }));
    fs.renameSync(tmp, FILE);
  } catch (e) {}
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
    r.on('data', () => {});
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
  if (!cleanEp || cleanEp === '/') return cb({ ok: false, status: 400, error: 'Invalid endpoint' });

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
      const ok = apiRes.statusCode >= 200 && apiRes.statusCode < 300 &&
        parsed && (parsed.ok === true || parsed.status === true) && !parsed.error;
      cb({
        ok,
        status: ok ? 200 : (apiRes.statusCode >= 400 ? apiRes.statusCode : 400),
        data: parsed,
        error: ok ? null : ((parsed && (parsed.message || parsed.error)) || 'API failed')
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
      send(res, 413, { error: 'Payload too large (photo size kam karein)' });
      return req.destroy();
    }
    chunks.push(c);
  });
  req.on('end', () => {
    if (aborted) return;
    try { cb(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); }
    catch (e) { send(res, 400, { error: 'Invalid JSON' }); }
  });
}

http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/api/rev' && req.method === 'GET') {
    const qReady = !!(QUIZZELLA_API_KEY || (state && state.settings && state.settings.quizellaApiKey));
    return send(res, 200, { rev, rzpReady: !!rzp, quizellaReady: qReady });
  }
  if (url === '/api/state' && req.method === 'GET') {
    const qReady = !!(QUIZZELLA_API_KEY || (state && state.settings && state.settings.quizellaApiKey));
    return send(res, 200, { rev, rzpReady: !!rzp, quizellaReady: qReady, data: state });
  }
  if (url === '/api/telegram-alert' && req.method === 'POST') {
    return readBody(req, res, j => sendTelegramAlert(j.text || '', r => send(res, 200, r)));
  }

  // Dedicated server-side API order with customer debit, admin credit on success, auto-refund on failure
  if (url === '/api/orders/api' && req.method === 'POST') {
    return readBody(req, res, j => {
      const { uid, serviceId, serviceName, endpoint, payload, formData, orderId } = j || {};
      const user = (state.users || []).find(u => u.id === uid);
      const admin = (state.users || []).find(u => u.role === 'admin');
      const srv = (state.services || []).find(s => s.id === serviceId);
      const amt = srv ? Math.max(0, Number(srv.price || 0) - Number(srv.discount || 0)) : Math.max(0, Number(j.price || 0));

      if (!user) return send(res, 404, { ok: false, error: 'User not found' });
      if (user.role !== 'admin' && Number(user.wallet || 0) < amt) {
        return send(res, 400, { ok: false, error: 'Insufficient wallet balance' });
      }
      if (user.role !== 'admin') user.wallet = Number(user.wallet || 0) - amt;

      const tNow = new Date().toLocaleString('en-IN');
      state.walletTxns.unshift({
        id: 'TXN' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, type: 'Debit', amt,
        reason: `API Order #${orderId} (${serviceName || serviceId})`, t: tNow
      });

      forwardQuizella(endpoint || (srv && srv.apiEndpoint), payload, apiRes => {
        const ord = {
          id: orderId || ('ORD' + Date.now()),
          sid: serviceId,
          sname: serviceName || (srv && srv.name) || 'API Service',
          uid: user.id, uname: user.u,
          price: amt, formData: formData || {}, payload: payload || {},
          isApi: true, status: apiRes.ok ? 'Completed' : 'Rejected',
          apiResult: apiRes.ok ? apiRes.data : null,
          errorMsg: apiRes.ok ? '' : (apiRes.error || 'API failed'),
          t: tNow
        };

        if (apiRes.ok) {
          if (admin && admin.id !== user.id) {
            admin.wallet = Number(admin.wallet || 0) + amt;
            state.walletTxns.unshift({
              id: 'TXN' + (Date.now() + 1).toString().slice(-6),
              uid: admin.id, uname: admin.u, type: 'Credit', amt,
              reason: `API Earning #${ord.id} from ${user.u}`, t: tNow
            });
          }
        } else {
          if (user.role !== 'admin') user.wallet = Number(user.wallet || 0) + amt;
          state.walletTxns.unshift({
            id: 'TXN' + (Date.now() + 2).toString().slice(-6),
            uid: user.id, uname: user.u, type: 'Refund', amt,
            reason: `API Auto-Refund #${ord.id}`, t: tNow
          });
        }

        state.orders.unshift(ord);
        rev++; persist();
        send(res, 200, { ok: apiRes.ok, error: ord.errorMsg, order: ord, wallet: user.wallet });
      });
    });
  }

  if (url === '/api/quizella-proxy' && req.method === 'POST') {
    return readBody(req, res, j => forwardQuizella(j.endpoint, j.payload, r => send(res, r.ok ? 200 : r.status, r)));
  }

  // Razorpay safe order creation (stores orderId -> amount + uid)
  if (url === '/api/create-order' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay not configured' });
    return readBody(req, res, async j => {
      try {
        const amt = Math.round(Number(j.amount || 0));
        if (amt < 1) return send(res, 400, { error: 'Invalid amount' });
        const order = await rzp.orders.create({ amount: amt * 100, currency: 'INR', receipt: 'rcpt_' + Date.now() });
        state.rzpOrders[order.id] = { amount: amt, uid: String(j.uid || ''), createdAt: Date.now() };
        rev++; persist();
        send(res, 200, { orderId: order.id, amount: order.amount, keyId: RZP_KEY_ID });
      } catch (err) { send(res, 500, { error: err.message }); }
    });
  }

  // Razorpay safe verification (signature + replay protection + server-stored amount)
  if (url === '/api/verify-payment' && req.method === 'POST') {
    if (!rzp) return send(res, 500, { error: 'Razorpay not configured' });
    return readBody(req, res, j => {
      const orderId = String(j.razorpay_order_id || '');
      const payId = String(j.razorpay_payment_id || '');
      const sig = String(j.razorpay_signature || '');
      if (!orderId || !payId || !sig) return send(res, 400, { error: 'Missing payment fields' });

      if (state.usedPayments[payId]) {
        return send(res, 409, { error: 'Payment already credited' });
      }

      const expected = crypto.createHmac('sha256', RZP_KEY_SECRET)
        .update(orderId + '|' + payId).digest('hex');
      if (expected !== sig) return send(res, 400, { error: 'Invalid signature' });

      const rec = state.rzpOrders[orderId];
      if (!rec) return send(res, 404, { error: 'Order record not found' });

      const user = (state.users || []).find(u => u.id === (rec.uid || j.uid));
      if (!user) return send(res, 404, { error: 'User not found' });

      const amt = Number(rec.amount || 0);
      state.usedPayments[payId] = { orderId, uid: user.id, amount: amt, t: new Date().toLocaleString('en-IN') };
      user.wallet = Number(user.wallet || 0) + amt;
      state.pays.unshift({
        id: 'PAY' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, amt, utr: payId, status: 'Completed', t: new Date().toLocaleString('en-IN')
      });
      state.walletTxns.unshift({
        id: 'TXN' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, type: 'Credit', amt,
        reason: `Razorpay ${payId}`, t: new Date().toLocaleString('en-IN')
      });
      rev++; persist();
      send(res, 200, { ok: true, wallet: user.wallet });
    });
  }

  if (url === '/api/state' && req.method === 'PUT') {
    return readBody(req, res, body => {
      if (!body || !body.data || typeof body.data !== 'object') {
        return send(res, 400, { error: 'invalid data' });
      }
      const incoming = body.data;
      if (!Array.isArray(incoming.users)) incoming.users = state.users || [];
      if (!Array.isArray(incoming.services)) incoming.services = state.services || [];
      if (!Array.isArray(incoming.orders)) incoming.orders = state.orders || [];
      if (!Array.isArray(incoming.pays)) incoming.pays = state.pays || [];
      if (!Array.isArray(incoming.logs)) incoming.logs = state.logs || [];
      if (!Array.isArray(incoming.notifications)) incoming.notifications = state.notifications || [];
      if (!Array.isArray(incoming.walletTxns)) incoming.walletTxns = state.walletTxns || [];
      if (!incoming.seq) incoming.seq = state.seq || { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
      if (!incoming.settings) incoming.settings = state.settings || {};

      // Preserve server-owned Razorpay ledger
      incoming.rzpOrders = Object.assign({}, state.rzpOrders || {}, incoming.rzpOrders || {});
      incoming.usedPayments = Object.assign({}, state.usedPayments || {}, incoming.usedPayments || {});

      // Merge orders
      const orderMap = new Map();
      (state.orders || []).forEach(o => { if (o && o.id) orderMap.set(o.id, o); });
      (incoming.orders || []).forEach(o => { if (o && o.id) orderMap.set(o.id, { ...(orderMap.get(o.id) || {}), ...o }); });
      incoming.orders = Array.from(orderMap.values()).sort((a, b) => String(b.id || '').localeCompare(String(a.id || '')));

      // Merge users (preserve server wallet if incoming tries to jump wallet without admin adjustment)
      const existingUserMap = new Map((state.users || []).map(u => [u.id, u]));
      const userMap = new Map();
      (state.users || []).forEach(u => { if (u && u.id) userMap.set(u.id, u); });
      (incoming.users || []).forEach(u => {
        if (!u || !u.id) return;
        const prev = existingUserMap.get(u.id);
        const merged = { ...(userMap.get(u.id) || {}), ...u };
        if (prev && typeof prev.wallet === 'number' && !body.__adminWalletAdjust) {
          // Keep server wallet on non-admin state syncs to prevent client tampering
          merged.wallet = prev.wallet;
        }
        userMap.set(u.id, merged);
      });
      incoming.users = Array.from(userMap.values());

      state = incoming;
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
