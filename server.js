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
const rzp = (Razorpay && RZP_KEY_ID && RZP_KEY_SECRET) ? new Razorpay({ key_id: RZP_KEY_ID, key_secret: RZP_KEY_SECRET }) : null;

const QUIZZELLA_API_KEY = (process.env.QUIZZELLA_API_KEY || '').trim();
const QUIZZELLA_BASE_URL = (process.env.QUIZZELLA_BASE_URL || 'https://quizella.org').trim().replace(/\/+$/, '');

let state = {
  users: [], services: [], orders: [], pays: [], complaints: [], logs: [], notifications: [], walletTxns: [],
  rzpOrders: {}, usedPayments: {},
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1 },
  settings: { title: 'FAST PRINT PORTAL', notice: 'Welcome', welcomePopupEnabled: true }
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
  const key = QUIZZELLA_API_KEY || (state.settings && state.settings.quizellaApiKey) || '';
  if (!key) return cb({ ok: false, status: 500, error: 'QUIZZELLA_API_KEY env missing' });
  let ep = String(endpoint || '').trim();
  if (/^https?:\/\//i.test(ep)) { try { ep = new URL(ep).pathname; } catch (e) {} }
  if (!ep.startsWith('/')) ep = '/' + ep;
  let target;
  try { target = new URL(QUIZZELLA_BASE_URL + ep); } catch (e) { return cb({ ok: false, status: 400, error: 'Invalid endpoint' }); }
  if (payload && typeof payload === 'object') {
    Object.entries(payload).forEach(([k, v]) => {
      const s = String(v ?? '').trim();
      if (s && !s.startsWith('data:')) target.searchParams.set(k, s);
    });
  }
  target.searchParams.set('api_key', key);
  const req = https.request({ hostname: target.hostname, path: target.pathname + target.search, method: 'GET', timeout: 25000, headers: { 'X-API-Key': key } }, r => {
    const chunks = [];
    r.on('data', c => chunks.push(c));
    r.on('end', () => {
      let parsed = null;
      try { parsed = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (e) { parsed = null; }
      const ok = r.statusCode >= 200 && r.statusCode < 300 && parsed && (parsed.ok === true || parsed.status === true) && !parsed.error;
      cb({ ok, status: ok ? 200 : 400, data: parsed, error: ok ? null : ((parsed && (parsed.message || parsed.error)) || 'API failed') });
    });
  });
  req.on('error', err => cb({ ok: false, status: 502, error: err.message }));
  req.end();
}

const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)); };
function readBody(req, res, cb) {
  let size = 0; const chunks = [];
  req.on('data', c => { size += c.length; if (size > MAX_BODY) { send(res, 413, { error: 'Too large' }); return req.destroy(); } chunks.push(c); });
  req.on('end', () => { try { cb(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch (e) { send(res, 400, { error: 'Invalid JSON' }); } });
}

http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/api/state' && req.method === 'GET') return send(res, 200, { rev, quizellaReady: !!(QUIZZELLA_API_KEY || (state.settings && state.settings.quizellaApiKey)), data: state });

  if (url === '/api/orders/api' && req.method === 'POST') {
    return readBody(req, res, j => {
      const user = (state.users || []).find(u => u.id === j.uid);
      const admin = (state.users || []).find(u => u.role === 'admin');
      const srv = (state.services || []).find(s => s.id === j.serviceId);
      const amt = srv ? Math.max(0, Number(srv.price || 0) - Number(srv.discount || 0)) : Math.max(0, Number(j.price || 0));
      if (!user) return send(res, 404, { ok: false, error: 'User not found' });
      if (user.role !== 'admin' && Number(user.wallet || 0) < amt) return send(res, 400, { ok: false, error: 'Insufficient balance' });
      if (user.role !== 'admin') user.wallet = Number(user.wallet || 0) - amt;
      forwardQuizella(j.endpoint || (srv && srv.apiEndpoint), j.payload, apiRes => {
        const ord = { id: j.orderId || ('ORD' + Date.now()), sid: j.serviceId, sname: j.serviceName || (srv && srv.name) || 'API', uid: user.id, uname: user.u, price: amt, formData: j.formData || {}, isApi: true, status: apiRes.ok ? 'Completed' : 'Rejected', apiResult: apiRes.ok ? apiRes.data : null, errorMsg: apiRes.ok ? '' : apiRes.error, t: new Date().toLocaleString('en-IN') };
        if (apiRes.ok) { if (admin && admin.id !== user.id) admin.wallet = Number(admin.wallet || 0) + amt; }
        else if (user.role !== 'admin') user.wallet = Number(user.wallet || 0) + amt;
        state.orders.unshift(ord); rev++; persist();
        send(res, 200, { ok: apiRes.ok, error: ord.errorMsg, order: ord, wallet: user.wallet });
      });
    });
  }

  if (url === '/api/create-order' && req.method === 'POST') {
    if (!rzp) return send(res, 503, { error: 'Razorpay env missing (RZP_KEY_ID / RZP_KEY_SECRET)' });
    return readBody(req, res, async j => {
      const amt = Math.round(Number(j.amount || 0));
      if (amt < 1) return send(res, 400, { error: 'Invalid amount' });
      const order = await rzp.orders.create({ amount: amt * 100, currency: 'INR', receipt: 'rcpt_' + Date.now() });
      state.rzpOrders[order.id] = { amount: amt, uid: String(j.uid || '') };
      rev++; persist();
      send(res, 200, { orderId: order.id, amount: order.amount, keyId: RZP_KEY_ID });
    });
  }

  if (url === '/api/verify-payment' && req.method === 'POST') {
    if (!rzp) return send(res, 503, { error: 'Razorpay not configured' });
    return readBody(req, res, j => {
      const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = j;
      if (state.usedPayments[pid]) return send(res, 409, { error: 'Already credited' });
      const expected = crypto.createHmac('sha256', RZP_KEY_SECRET).update(oid + '|' + pid).digest('hex');
      if (expected !== sig) return send(res, 400, { error: 'Invalid signature' });
      const rec = state.rzpOrders[oid];
      const user = (state.users || []).find(u => u.id === (rec && rec.uid || j.uid));
      if (!rec || !user) return send(res, 404, { error: 'Not found' });
      state.usedPayments[pid] = true;
      user.wallet = Number(user.wallet || 0) + Number(rec.amount || 0);
      rev++; persist();
      send(res, 200, { ok: true, wallet: user.wallet });
    });
  }

  if (url === '/api/state' && req.method === 'PUT') {
    return readBody(req, res, body => {
      const incoming = body.data || {};
      const prevUsers = new Map((state.users || []).map(u => [u.id, u]));
      const orderMap = new Map((state.orders || []).map(o => [o.id, o]));
      (incoming.orders || []).forEach(o => { if (o && o.id) orderMap.set(o.id, { ...(orderMap.get(o.id) || {}), ...o }); });
      incoming.orders = Array.from(orderMap.values());
      const userMap = new Map((state.users || []).map(u => [u.id, u]));
      (incoming.users || []).forEach(u => {
        if (!u || !u.id) return;
        const prev = prevUsers.get(u.id);
        const merged = { ...(userMap.get(u.id) || {}), ...u };
        if (prev && typeof prev.wallet === 'number' && !body.__adminWalletAdjust) merged.wallet = prev.wallet;
        userMap.set(u.id, merged);
      });
      incoming.users = Array.from(userMap.values());
      incoming.rzpOrders = Object.assign({}, state.rzpOrders || {}, incoming.rzpOrders || {});
      incoming.usedPayments = Object.assign({}, state.usedPayments || {}, incoming.usedPayments || {});
      state = Object.assign({}, state, incoming);
      rev++; persist();
      send(res, 200, { ok: true, rev });
    });
  }

  const serve = (fp, ct) => fs.existsSync(fp) ? (res.writeHead(200, { 'Content-Type': ct, 'Cache-Control': 'no-cache' }), res.end(fs.readFileSync(fp))) : (res.writeHead(404), res.end('Not found'));
  if (url === '/' || url === '/index.html') return serve(path.join(__dirname, 'index.html'), 'text/html; charset=utf-8');
  if (url === '/style.css') return serve(path.join(__dirname, 'style.css'), 'text/css; charset=utf-8');
  if (url === '/script.js') return serve(path.join(__dirname, 'script.js'), 'application/javascript; charset=utf-8');
  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Running on ' + PORT));
