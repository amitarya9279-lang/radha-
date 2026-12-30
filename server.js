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
    r.on('end', () => {
      if (cb) cb({ ok: r.statusCode >= 200 && r.statusCode < 300 });
    });
  });
  req.on('error', () => { if (cb) cb({ ok: false }); });
  req.write(body);
  req.end();
}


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

function persist() {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    const tmp = FILE + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify({ rev, data: state }));
    fs.renameSync(tmp, FILE);
  } catch (e) {}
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
  // Transactional order endpoints. These are additive; the existing Quizella gateway and Razorpay routes remain untouched.
  if (url === '/api/orders/submit' && req.method === 'POST') {
    return readBody(req, res, j => {
      const uid = String(j.uid || '');
      const sid = String(j.sid || '');
      const requestKey = String(j.requestKey || '');
      const user = (state.users || []).find(x => x.id === uid);
      const service = (state.services || []).find(x => x.id === sid);
      if (!user || user.locked) return send(res, 403, { ok: false, error: 'Account unavailable' });
      if (!service || service.archived || service.on === false) return send(res, 404, { ok: false, error: 'Service unavailable' });
      if (requestKey) {
        const prior = (state.orders || []).find(x => x.requestKey === requestKey);
        if (prior) return send(res, 200, { ok: true, duplicate: true, order: prior, wallet: user.wallet, rev });
      }
      const price = Math.max(0, Number(service.price || 0) - Number(service.discount || 0));
      if (user.role !== 'admin' && Number(user.wallet || 0) < price) {
        return send(res, 400, { ok: false, error: 'Insufficient wallet balance', wallet: Number(user.wallet || 0), required: price });
      }
      if (!Array.isArray(state.orders)) state.orders = [];
      if (!Array.isArray(state.walletTxns)) state.walletTxns = [];
      if (!state.seq) state.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
      const n = Number(state.seq.ORD || 1); state.seq.ORD = n + 1;
      const id = 'ORD' + String(n).padStart(6, '0');
      user.wallet = Math.max(0, Number(user.wallet || 0) - price);
      const order = {
        id, requestKey, sid, sname: service.name, uid: user.id, uname: user.u,
        price, formData: j.formData && typeof j.formData === 'object' ? j.formData : {},
        apiPayload: j.apiPayload && typeof j.apiPayload === 'object' ? j.apiPayload : {},
        isApi: !!service.isApi, status: service.isApi ? 'Processing' : 'Pending',
        errorMsg: '', t: new Date().toLocaleString('en-IN')
      };
      state.orders.unshift(order);
      state.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-8), uid: user.id, uname: user.u, type: 'Debit', amt: price, reason: `Order #${id} (${service.name})`, t: order.t });
      if (state.walletTxns.length > 5000) state.walletTxns.length = 5000;
      rev++; persist();
      send(res, 201, { ok: true, order, wallet: user.wallet, rev });
    });
  }
  if (url === '/api/orders/api-result' && req.method === 'POST') {
    return readBody(req, res, j => {
      const order = (state.orders || []).find(x => x.id === String(j.orderId || ''));
      if (!order) return send(res, 404, { ok: false, error: 'Order not found' });
      if (order.status === 'Rejected' || order.status === 'Completed') return send(res, 409, { ok: false, error: 'Order is already final', order });
      if (!order.isApi) return send(res, 400, { ok: false, error: 'API result is only valid for API orders' });
      if (j.ok === true) {
        order.status = 'Completed';
        order.apiResult = j.result || {};
        order.adminNote = 'API completed successfully';
        order.errorMsg = '';
      } else {
        // Keep the charge on hold. Only an explicit Admin/Staff Reject action refunds it.
        order.status = 'Processing';
        order.errorMsg = String(j.error || 'API response failed; admin review required').slice(0, 500);
      }
      order.updatedAt = new Date().toLocaleString('en-IN');
      rev++; persist();
      const user = (state.users || []).find(x => x.id === order.uid);
      send(res, 200, { ok: true, order, wallet: user ? user.wallet : null, rev });
    });
  }
  if (url === '/api/orders/status' && req.method === 'POST') {
    return readBody(req, res, j => {
      const actor = (state.users || []).find(x => x.id === String(j.actorId || ''));
      if (!actor || !['admin', 'staff', 'distributor', 'operator'].includes(actor.role)) return send(res, 403, { ok: false, error: 'Admin/Staff permission required' });
      const order = (state.orders || []).find(x => x.id === String(j.orderId || ''));
      if (!order) return send(res, 404, { ok: false, error: 'Order not found' });
      const next = String(j.status || '');
      if (!['Processing', 'Completed', 'Rejected'].includes(next)) return send(res, 400, { ok: false, error: 'Invalid order status' });
      if (order.status === 'Rejected' || order.status === 'Completed') {
        return send(res, 409, { ok: false, error: 'Order is already final', order });
      }
      if (next === 'Rejected') {
        const user = (state.users || []).find(x => x.id === order.uid);
        if (user && !order.refundedAt) {
          user.wallet = Number(user.wallet || 0) + Number(order.price || 0);
          order.refundedAt = new Date().toLocaleString('en-IN');
          if (!Array.isArray(state.walletTxns)) state.walletTxns = [];
          state.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-8), uid: user.id, uname: user.u, type: 'Refund', amt: Number(order.price || 0), reason: `Reject refund #${order.id}`, t: order.refundedAt });
        }
        order.rejectReason = String(j.reason || 'Rejected by Admin/Staff').slice(0, 500);
      }
      if (next === 'Completed') {
        if (j.resultImage) { order.resultImage = j.resultImage; order.resultFileName = String(j.resultFileName || 'result-file').slice(0, 180); }
        if (j.adminNote) order.adminNote = String(j.adminNote).slice(0, 1000);
      }
      order.status = next;
      order.updatedAt = new Date().toLocaleString('en-IN');
      rev++; persist();
      const user = (state.users || []).find(x => x.id === order.uid);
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
      const expected = crypto.createHmac('sha256', RZP_KEY_SECRET)
        .update(j.razorpay_order_id + '|' + j.razorpay_payment_id).digest('hex');
      if (expected !== j.razorpay_signature) return send(res, 400, { error: 'Invalid signature' });
      const user = (state.users || []).find(u => u.id === j.uid);
      if (!user) return send(res, 404, { error: 'User not found' });
      const addAmt = Math.round(Number(j.amount || 0));
      user.wallet = Number(user.wallet || 0) + addAmt;
      if (!Array.isArray(state.walletTxns)) state.walletTxns = [];
      state.walletTxns.unshift({
        id: 'TXN' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, type: 'Credit', amt: addAmt,
        reason: `Razorpay Add (${j.razorpay_payment_id || ''})`,
        t: new Date().toLocaleString('en-IN')
      });
      if (!Array.isArray(state.pays)) state.pays = [];
      state.pays.unshift({
        id: 'PAY' + Date.now().toString().slice(-6),
        uid: user.id, uname: user.u, amt: addAmt,
        utr: j.razorpay_payment_id || '', status: 'Completed',
        t: new Date().toLocaleString('en-IN')
      });
      rev++; persist();
      sendTelegramAlert(`💰 <b>Wallet Added</b>\nUser: ${user.name} (${user.u})\nAmount: ₹${addAmt}\nPay ID: ${j.razorpay_payment_id || '-'}`);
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

      const existingOrders = Array.isArray(state.orders) ? state.orders : [];
      const incomingOrders = Array.isArray(incoming.orders) ? incoming.orders : [];
      const orderMap = new Map();
      existingOrders.forEach(o => { if (o && o.id) orderMap.set(o.id, o); });
      incomingOrders.forEach(o => { if (o && o.id) orderMap.set(o.id, { ...(orderMap.get(o.id) || {}), ...o }); });
      incoming.orders = Array.from(orderMap.values()).sort((a, b) => String(b.id || '').localeCompare(String(a.id || '')));

      // Merge wallet changes as ledger deltas. A stale browser snapshot must never
      // overwrite a wallet debit/refund already committed by an order endpoint.
      const existingUsers = Array.isArray(state.users) ? state.users : [];
      const incomingUsers = Array.isArray(incoming.users) ? incoming.users : [];
      const oldTxnIds = new Set((Array.isArray(state.walletTxns) ? state.walletTxns : []).map(t => String(t && t.id || '')));
      const incomingTxns = Array.isArray(incoming.walletTxns) ? incoming.walletTxns : [];
      const newTxns = incomingTxns.filter(t => t && t.id && !oldTxnIds.has(String(t.id)));
      const walletDelta = new Map();
      newTxns.forEach(t => {
        const uid = String(t.uid || '');
        const amt = Math.abs(Number(t.amt || 0));
        if (!uid || !Number.isFinite(amt)) return;
        const sign = /credit|refund/i.test(String(t.type || '')) ? 1 : -1;
        walletDelta.set(uid, (walletDelta.get(uid) || 0) + sign * amt);
      });
      const userMap = new Map();
      existingUsers.forEach(u => { if (u && u.id) userMap.set(u.id, u); });
      incomingUsers.forEach(u => {
        if (!u || !u.id) return;
        const old = userMap.get(u.id);
        if (!old) { userMap.set(u.id, u); return; }
        const merged = { ...old, ...u };
        // Preserve authoritative server balance; apply only ledger entries not
        // previously persisted by the server. This prevents stale sync refunds.
        merged.wallet = Math.max(0, Number(old.wallet || 0) + Number(walletDelta.get(u.id) || 0));
        userMap.set(u.id, merged);
      });
      incoming.users = Array.from(userMap.values());
      const txnMap = new Map();
      (Array.isArray(state.walletTxns) ? state.walletTxns : []).forEach(t => { if (t && t.id) txnMap.set(String(t.id), t); });
      incomingTxns.forEach(t => { if (t && t.id) txnMap.set(String(t.id), t); });
      incoming.walletTxns = Array.from(txnMap.values()).sort((a, b) => String(b.id).localeCompare(String(a.id))).slice(0, 5000);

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
