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
  if (url === '/api/state' && req.method === 'GET') return send(res, 200, { rev, rzpReady: !!rzp, data: state });

  // Telegram Notification
  if (url === '/api/notify-admin' && req.method === 'POST') {
    return readBody(req, res, j => {
      if (j.text) dispatchTelegramAlert(j.text);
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
      state = d;
      if (!state.patches) state.patches = [];
      if (!state.complaints) state.complaints = [];
      rev++;
      try { persist(); } catch (e) { return send(res, 500, { error: 'disk write failed' }); }
      send(res, 200, { rev });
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

  if (url === '/' || url === '/index.html') return serveFile(path.join(__dirname, 'index.html'), 'text/html; charset=utf-8');
  if (url === '/style.css') return serveFile(path.join(__dirname, 'style.css'), 'text/css; charset=utf-8');
  if (url === '/script.js') return serveFile(path.join(__dirname, 'script.js'), 'application/javascript; charset=utf-8');

  res.writeHead(404); res.end('Not found');
}).listen(PORT, () => console.log('Fast Print Portal v3 Running: http://localhost:' + PORT));