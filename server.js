const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.use(express.static(path.join(__dirname)));

const USERS_FILE = path.join(DATA_DIR, 'users.json');
const WALLETS_FILE = path.join(DATA_DIR, 'wallets.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const ADMIN_FILE = path.join(DATA_DIR, 'admin.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

function initFile(file, defaultVal) {
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify(defaultVal, null, 2));
  }
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

let users = initFile(USERS_FILE, []);
let wallets = initFile(WALLETS_FILE, {});
let orders = initFile(ORDERS_FILE, []);
let admin = initFile(ADMIN_FILE, {
  username: 'admin',
  password: 'admin123',
  wallet: 0
});

function saveUsers() { fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2)); }
function saveWallets() { fs.writeFileSync(WALLETS_FILE, JSON.stringify(wallets, null, 2)); }
function saveOrders() { fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2)); }
function saveAdmin() { fs.writeFileSync(ADMIN_FILE, JSON.stringify(admin, null, 2)); }

function ensureWallet(userId) {
  if (!wallets[userId]) wallets[userId] = { balance: 0, history: [] };
  return wallets[userId];
}

function addWalletHistory(userId, type, amount, note, orderId = null) {
  const w = ensureWallet(userId);
  w.history.push({
    id: crypto.randomBytes(8).toString('hex'),
    type, amount, note, orderId,
    date: new Date().toISOString()
  });
  saveWallets();
}

// AUTH
app.post('/api/register', (req, res) => {
  const { name, mobile, email, password } = req.body || {};
  if (!name || !mobile || !password) {
    return res.status(400).json({ success: false, message: 'Name, mobile aur password zaroori hain' });
  }
  if (users.find(u => u.mobile === mobile)) {
    return res.status(400).json({ success: false, message: 'Mobile number pehle se register hai' });
  }
  const user = {
    id: crypto.randomBytes(12).toString('hex'),
    name, mobile, email: email || '',
    password,
    role: 'customer',
    createdAt: new Date().toISOString()
  };
  users.push(user);
  saveUsers();
  ensureWallet(user.id);
  saveWallets();
  res.json({ success: true, user: { id: user.id, name: user.name, mobile: user.mobile, role: user.role } });
});

app.post('/api/login', (req, res) => {
  const { mobile, password, role } = req.body || {};
  if (!mobile || !password) {
    return res.status(400).json({ success: false, message: 'Mobile aur password zaroori hain' });
  }

  if (role === 'admin' || mobile === admin.username) {
    if (password === admin.password) {
      return res.json({ success: true, role: 'admin', admin: { username: admin.username, wallet: admin.wallet } });
    }
    return res.status(401).json({ success: false, message: 'Admin password galat hai' });
  }

  const user = users.find(u => u.mobile === mobile && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Mobile ya password galat hai' });
  }
  res.json({ success: true, role: 'customer', user: { id: user.id, name: user.name, mobile: user.mobile, role: user.role } });
});

// WALLET
app.get('/api/wallet/:userId', (req, res) => {
  const w = ensureWallet(req.params.userId);
  res.json({ success: true, balance: w.balance, history: w.history });
});

app.post('/api/wallet/add', (req, res) => {
  const { userId, amount } = req.body || {};
  if (!userId || !amount || amount <= 0) {
    return res.status(400).json({ success: false, message: 'Valid amount zaroori hai' });
  }
  const w = ensureWallet(userId);
  w.balance += Number(amount);
  addWalletHistory(userId, 'credit', amount, 'Wallet top-up');
  saveWallets();
  res.json({ success: true, balance: w.balance });
});

// SERVICES
app.get('/api/services', (req, res) => {
  res.json({ success: true, services: [] });
});

// ORDERS
app.post('/api/order', (req, res) => {
  const { userId, serviceId, serviceName, price, fields, provider, apiEndpoint } = req.body || {};
  if (!userId || !serviceId || !price) {
    return res.status(400).json({ success: false, message: 'Order data incomplete hai' });
  }

  const w = ensureWallet(userId);
  if (w.balance < price) {
    return res.status(400).json({ success: false, message: 'Wallet balance kam hai. Pehle recharge karein.' });
  }

  w.balance -= price;
  addWalletHistory(userId, 'debit', price, `Order: ${serviceName}`, null);
  saveWallets();

  const order = {
    id: crypto.randomBytes(10).toString('hex'),
    userId, serviceId, serviceName, price,
    fields: fields || {},
    provider, apiEndpoint,
    status: 'pending',
    createdAt: new Date().toISOString(),
    adminNote: '',
    refunded: false
  };
  orders.push(order);
  saveOrders();

  if (provider === 'quizella' && apiEndpoint) {
    setTimeout(() => {
      const success = Math.random() > 0.2;
      const orderIdx = orders.findIndex(o => o.id === order.id);
      if (orderIdx === -1) return;

      if (success) {
        orders[orderIdx].status = 'success';
        admin.wallet += price;
        saveAdmin();
        saveOrders();
      } else {
        orders[orderIdx].status = 'failed';
        w.balance += price;
        addWalletHistory(userId, 'credit', price, `Auto-refund: ${serviceName}`, order.id);
        order.refunded = true;
        saveWallets();
        saveOrders();
      }
    }, 2000);
  }

  res.json({ success: true, order, balance: w.balance });
});

app.get('/api/orders/:userId', (req, res) => {
  const userOrders = orders.filter(o => o.userId === req.params.userId);
  res.json({ success: true, orders: userOrders });
});

// ADMIN
app.get('/api/admin/orders', (req, res) => {
  res.json({ success: true, orders, adminWallet: admin.wallet });
});

app.post('/api/admin/order/:orderId/action', (req, res) => {
  const { orderId } = req.params;
  const { action, note } = req.body || {};
  const orderIdx = orders.findIndex(o => o.id === orderId);
  if (orderIdx === -1) {
    return res.status(404).json({ success: false, message: 'Order nahi mila' });
  }

  const order = orders[orderIdx];

  if (action === 'success') {
    order.status = 'success';
    order.adminNote = note || '';
    admin.wallet += order.price;
    saveAdmin();
    saveOrders();
    return res.json({ success: true, message: 'Order success mark kar diya', order });
  }

  if (action === 'reject') {
    const w = ensureWallet(order.userId);
    order.status = 'rejected';
    order.adminNote = note || '';
    w.balance += order.price;
    addWalletHistory(order.userId, 'credit', order.price, `Refund: ${order.serviceName}`, order.id);
    order.refunded = true;
    saveWallets();
    saveOrders();
    return res.json({ success: true, message: 'Order reject kar diya, refund ho gaya', order });
  }

  return res.status(400).json({ success: false, message: 'Invalid action' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
