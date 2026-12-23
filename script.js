const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DEFAULT_CATEGORIES = [
  { id: 'exam', name: 'LL Exam & Cert', icon: '📜' },
  { id: 'pan', name: 'PAN Card', icon: '💳' },
  { id: 'vehicle', name: 'Vehical / RC / DL', icon: '🚗' },
  { id: 'voter', name: 'Voter', icon: '🗳️' },
  { id: 'farmer', name: 'Farmer / DBT', icon: '🌾' },
  { id: 'print', name: 'Print', icon: '🖨️' },
  { id: 'photo', name: 'Photo', icon: '📸' },
  { id: 'pdf', name: 'PDF', icon: '📄' },
  { id: 'form', name: 'Online Form', icon: '📝' },
  { id: 'manual', name: 'Manual', icon: '🛠️' }
];

const SEED_SERVICES = [
  {
    id: 'SRV0009',
    name: 'LL EXAM ADVANCE — 10 MINUTE KE ANDAR',
    price: 100, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam', placement: 'main', serverLabel: 'PREMIUM DARK AUTO SERVER', badge: 'VIP', sortOrder: -100, deliveryTime: '10 Min',
    premiumDark: true, isApi: false, provider: 'manual',
    desc: 'Sabse premium service — Data apne aap submit hota hai. Reject par poora paisa turant wallet me wapas.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Application Number', type: 'text', placeholder: 'Jaise 5031618526', req: true },
      { label: 'Password', type: 'password', placeholder: 'JAISE AB12CD', req: true },
      { label: 'Date Of Birth', type: 'text', placeholder: 'DD-MM-YYYY', req: true },
      { label: 'State', type: 'dropdown', opts: '-- State chuniye --,Bihar,Jharkhand,Uttar Pradesh,Delhi,West Bengal,Madhya Pradesh,Rajasthan,Maharashtra,Other', req: true },
      { label: 'Applicant ki Passport Size Photo', type: 'file', req: true },
      { label: 'Message', type: 'text', placeholder: 'Admin ko dikhega', req: false }
    ],
    instructions: ['9, 10 ya 11 digit ka Application Number sahi dalein.', 'SMS me aaya 6 character ka Password dalein.', 'Reject hone par poora paisa turant wallet me wapas aa jayega.']
  },
  // ==== QUIZELLA API SERVICES (isApi: true, Dark Premier Section) ====
  {
    id: 'SRV0010', name: 'PAN Card Info', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 10, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/info',
    desc: 'Instant name, DOB aur PAN status verify', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', type: 'text', placeholder: 'ABCDE1234F', req: true }],
    instructions: ['5 letters + 4 digits + 1 letter sahi darj karein.', 'API fail hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0011', name: 'PAN Apply Correction', price: 150, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'EKYC / Form 49A', badge: 'HOT', sortOrder: 11, deliveryTime: 'Fast',
    isApi: false, provider: 'manual',
    desc: 'Naya PAN ya Correction apply karein (EKYC / Form 49A)', on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Full Name', type: 'text', placeholder: 'Enter Full Name', req: true },
      { label: 'Gender', type: 'dropdown', opts: 'Male,Female,Other', req: true },
      { label: 'Mobile Number', type: 'text', placeholder: 'Enter Mobile Number', req: true },
      { label: 'Email ID', type: 'text', placeholder: 'abc@gmail.com', req: true },
      { label: 'Application Mode', type: 'dropdown', opts: 'EKYC,Physical', req: true },
      { label: 'Application Type', type: 'dropdown', opts: 'PAN - Indian Citizen (Form 49A),PAN Correction / Reprint', req: true }
    ],
    instructions: ['Poora naam, mobile aur email sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0012', name: 'PAN Find', price: 30, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 12, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/find',
    desc: 'Reference / ID daalein, linked PAN turant milega', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'ID / Reference Number', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
    instructions: ['Charge sirf PAN milne par kattega.', 'Fail hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 13, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/details',
    desc: 'PAN number daalein - naam, pita ka naam, DOB, gender turant', on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'PAN Number', type: 'text', placeholder: 'ABCDE1234F', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'Haan - Customer samne hai aur sahmati di hai', req: true }
    ],
    instructions: ['Record na mile to auto-refund.', 'Customer ki sahmati zaroori hai.']
  },
  {
    id: 'SRV0014', name: 'PAN Card Print', price: 10, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 14, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/print',
    desc: 'PAN number daalein aur apna PAN Card turant print karein', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', type: 'text', placeholder: 'Enter PAN Number', req: true }],
    instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke liye uplabdh hoga.']
  },
  {
    id: 'SRV0015', name: 'Farmer Card PDF', price: 30, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Agri API', badge: 'API LIVE', sortOrder: 15, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/farmer/card-pdf',
    desc: 'Farmer Card PDF download. Fail hone par paisa wallet me auto-refund.', on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Applicant / ID Number', type: 'text', placeholder: 'Enter ID / Reference Number', req: true },
      { label: 'Select State', type: 'dropdown', opts: '-- Select State --,Bihar,Jharkhand,Uttar Pradesh,Delhi,West Bengal,Madhya Pradesh,Rajasthan,Maharashtra,Other', req: true }
    ],
    instructions: ['Sahi ID / Reference number aur State chunein.', 'Fail hone par paisa wallet me auto-refund hoga.']
  }
];

const HUB_TILES = [
  { id: 'exam', label: 'LL Exam VIP', tone: 'hub-exm', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png' },
  { id: 'pan', label: 'PAN Card', tone: 'hub-pan', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png' },
  { id: 'farmer', label: 'Farmer', tone: 'hub-frm', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png' },
  { id: 'vehicle', label: 'Vehical', tone: 'hub-veh', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png' },
  { id: 'voter', label: 'Voter', tone: 'hub-vot', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png' },
  { id: 'print', label: 'Print', tone: 'hub-prt', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png' },
  { id: 'pdf', label: 'PDF', tone: 'hub-pdf', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png' },
  { id: 'all', label: 'All Services', tone: 'hub-all', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' }
];

const CARD_COLORS = ['#2563eb', '#16a34a', '#f97316', '#8b5cf6', '#06b6d4', '#ec4899'];

const ADMIN_TABS = [
  { id: 'control_center', label: '🎛️ Control Center' },
  { id: 'users_track', label: '👥 Users & KYC' },
  { id: 'wallet_suite', label: '🏦 Wallet & Refunds' },
  { id: 'orders_suite', label: '📦 Orders Pro' },
  { id: 'api_suite', label: '🔌 API & Failover' },
  { id: 'gateway_suite', label: '💳 Gateways & Limits' },
  { id: 'pricing_suite', label: '💹 Pricing & Coupons' },
  { id: 'staff_suite', label: '🪪 Staff & Roles' },
  { id: 'cms_notify_suite', label: '📝 CMS & Broadcast' },
  { id: 'finance_fraud_suite', label: '🛡️ Finance & Fraud' },
  { id: 'security_sys_suite', label: '🔐 Security & System' },
  { id: 'partner_auto_suite', label: '🤖 Partners & Auto' }
];

let D = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [],
  categories: DEFAULT_CATEGORIES.slice(),
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'PDF PRINT PORTAL',
    sub: 'India ka sabse tez Print Portal — Fast, safe aur sasti document delivery.',
    logoUrl: '', contact: '', bannerText: '',
    notice: 'Welcome! Razorpay Instant Wallet Add ab LIVE hai. Kisi bhi issue ke liye Support Desk use karein.',
    popupActive: true, popupTitle: '📢 Zaroori Soochna', popupMsg: 'Sabhi document services live working hain.',
    upi: 'merchant@upi', qr: '', tgBotToken: '', tgChatId: '', waLink: '',
    waWebhookUrl: '', smsWebhookUrl: '',
    alertCfg: { orders: true, payments: true, users: true, status: true },
    loginTag: 'INDIA - NO 1 PRINT PORTAL', loginWelcome: 'Welcome back to',
    loginHeading: '👤 Member Login', loginSub: 'Apne Customer Account me Login Karein',
    loginPills: '⚡ Instant Download\n💰 Lowest Price\n🛡️ 100% Secure\n↩ Fail par Auto Refund'
  }
};

let me = null, view = 'dash', activeTab = 'in', searchKw = '', userFilterKw = '', activeHub = 'all', hubOpen = true, rzpReady = false, quizellaReady = false;
let secretModal = false, secretRole = 'admin', selectedService = null;
let editingSvcId = null, svcFormFields = [], svcFormIconData = '', showArchivedSvc = false;
let cap = {};
const newCap = () => { cap = { a: 1 + Math.floor(Math.random() * 9), b: 1 + Math.floor(Math.random() * 9) }; };
newCap();

const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => {
  const t = $('#toast'); if (!t) return;
  t.textContent = m; t.style.display = 'block';
  clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200);
};

async function sendDirectAlert(type, message) {
  const S = D.settings || {};
  const cfg = S.alertCfg || { orders: true, payments: true, users: true, status: true };
  if (type && cfg[type] === false) return;
  const plain = String(message || '').replace(/<[^>]+>/g, '');
  const tasks = [];
  if (S.tgBotToken && S.tgChatId) {
    tasks.push(
      fetch(`https://api.telegram.org/bot${encodeURIComponent(S.tgBotToken.trim())}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: String(S.tgChatId).trim(),
          text: String(message || '').slice(0, 4000),
          parse_mode: 'HTML',
          disable_web_page_preview: true
        })
      }).then(async r => { if (!r.ok) throw new Error('Telegram HTTP ' + r.status); return true; })
    );
  }
  if (S.waWebhookUrl) {
    tasks.push(fetch(S.waWebhookUrl.trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ channel: 'whatsapp', text: plain }) }));
  }
  if (S.smsWebhookUrl) {
    tasks.push(fetch(S.smsWebhookUrl.trim(), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ channel: 'sms', text: plain }) }));
  }
  if (!tasks.length) return { ok: false, reason: 'Token / Chat ID set nahi hai' };
  const results = await Promise.allSettled(tasks);
  const failed = results.filter(x => x.status === 'rejected');
  return { ok: failed.length === 0, failedCount: failed.length };
}

function ensureEnterpriseState() {
  D.apiProviders = Array.isArray(D.apiProviders) ? D.apiProviders : [
    { id: 'API1', name: 'Quizella API', endpoint: 'https://api.quizella.in', active: true, priority: 'Primary', balance: 0, costPerCall: 0 }
  ];
  D.gateways = Array.isArray(D.gateways) ? D.gateways : [
    { id: 'GW_RZP', name: 'Razorpay', enabled: true, chargePct: 2, minDeposit: 10, maxDeposit: 50000, autoVerify: true },
    { id: 'GW_UPI', name: 'Manual QR / UTR', enabled: true, chargePct: 0, minDeposit: 1, maxDeposit: 100000, autoVerify: false }
  ];
  D.coupons = Array.isArray(D.coupons) ? D.coupons : [{ code: 'FAST10', discount: 10, active: true, uses: 0 }];
  D.cmsPages = D.cmsPages || { about: 'Fast Print Portal citizen & cyber cafe service desk.', refund: 'Rejected orders auto-refund to customer wallet.' };
  D.security = D.security || { twoFA: true, maintenanceMode: false, autoRefundReject: true, blacklistMobiles: [] };
  D.partners = Array.isArray(D.partners) ? D.partners : [];
  D.backups = Array.isArray(D.backups) ? D.backups : [];
  D.auditTrail = Array.isArray(D.auditTrail) ? D.auditTrail : [];
  D.notifications = Array.isArray(D.notifications) ? D.notifications : [];
  D.walletTxns = Array.isArray(D.walletTxns) ? D.walletTxns : [];
  if (D.settings) D.settings.alertCfg = D.settings.alertCfg || { orders: true, payments: true, users: true, status: true };
}

function logActivity(action) {
  if (!D.logs) D.logs = [];
  D.logs.unshift({ t: now(), by: me ? `${me.name} (${me.role})` : 'System', action });
  if (D.logs.length > 150) D.logs.length = 150;
}

function recordAudit(moduleName, action, oldVal = '', newVal = '') {
  ensureEnterpriseState();
  const actor = me ? `${me.name} (${me.id})` : 'Admin';
  D.auditTrail.unshift({ t: now(), by: actor, module: moduleName, action, oldVal: String(oldVal ?? '').slice(0, 120), newVal: String(newVal ?? '').slice(0, 120) });
  if (D.auditTrail.length > 300) D.auditTrail.length = 300;
  logActivity(`[${moduleName}] ${action}`);
}

function exportCsv(filename, headers, rows) {
  const escCell = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(escCell).join(','), ...rows.map(r => r.map(escCell).join(','))].join('\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
  a.download = filename;
  a.click();
  toast(`Exported ${filename}`);
}

function applyTheme() { document.documentElement.classList.toggle('dark', localStorage.getItem('pp_theme') === 'dark'); }
function toggleTheme() { localStorage.setItem('pp_theme', localStorage.getItem('pp_theme') === 'dark' ? 'light' : 'dark'); applyTheme(); render(); }
applyTheme();

async function hash(p) {
  const t = 'pp:' + p;
  if (window.crypto && crypto.subtle) {
    return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return t;
}

// Merge & Replace Matching Services (Zero Duplicates)
function ensureSeedServices() {
  if (!Array.isArray(D.services)) D.services = [];
  // Remove old auto-generated duplicate mirror variants
  D.services = D.services.filter(s => s && !s._dupVariant && !String(s.id || '').startsWith('DUP_'));

  const norm = str => String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  SEED_SERVICES.forEach(seed => {
    const byId = D.services.findIndex(s => s && s.id === seed.id);
    const byName = D.services.findIndex(s => s && norm(s.name) === norm(seed.name));
    if (byId > -1) {
      D.services[byId] = { ...D.services[byId], ...seed, isApi: !!seed.isApi, provider: seed.provider || D.services[byId].provider || 'manual' };
    } else if (byName > -1) {
      D.services[byName] = { ...D.services[byName], ...seed, isApi: !!seed.isApi, provider: seed.provider || D.services[byName].provider || 'manual' };
    } else {
      D.services.push(JSON.parse(JSON.stringify(seed)));
    }
  });
  const ll = D.services.find(s => s && s.id === 'SRV0009');
  if (ll) { ll.sortOrder = -100; ll.premiumDark = true; ll.badge = 'VIP'; }
}

function adoptState(data, r) {
  D = data; D.rev = r;
  if (!Array.isArray(D.users)) D.users = [];
  if (!Array.isArray(D.services)) D.services = [];
  if (!Array.isArray(D.orders)) D.orders = [];
  if (!Array.isArray(D.pays)) D.pays = [];
  if (!D.patches)
