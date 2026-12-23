const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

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
    instructions: [
      '9, 10 ya 11 digit ka Application Number sahi dalein.',
      'SMS me aaya 6 character ka Password dalein.',
      'Reject hone par poora paisa turant wallet me wapas aa jayega.'
    ]
  },
  {
    id: 'SRV0010', name: 'PAN Card Info', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 10, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/info',
    desc: 'Instant name, DOB aur PAN status verify', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true }],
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
    fields: [{ label: 'ID / Reference Number', param: 'id', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
    instructions: ['Charge sirf PAN milne par kattega.', 'Fail hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 13, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/details',
    desc: 'PAN number daalein - naam, pita ka naam, DOB, gender turant', on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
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
    fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'Enter PAN Number', req: true }],
    instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke liye uplabdh hoga.']
  },
  {
    id: 'SRV0015', name: 'Farmer Card PDF', price: 30, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Agri API', badge: 'API LIVE', sortOrder: 15, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/farmer/card-pdf',
    desc: 'Farmer Card PDF download. Fail hone par paisa wallet me auto-refund.', on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Applicant / ID Number', param: 'id', type: 'text', placeholder: 'Enter ID / Reference Number', req: true },
      { label: 'Select State', param: 'state', type: 'dropdown', opts: '-- Select State --,Bihar,Jharkhand,Uttar Pradesh,Delhi,West Bengal,Madhya Pradesh,Rajasthan,Maharashtra,Other', req: true }
    ],
    instructions: ['Sahi ID / Reference number aur State chunein.', 'Fail hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0021', name: 'e-Shram Number Update', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Mobile%20phone/3D/mobile_phone_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 21, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/EshramNumberUpdate.php',
    desc: 'Step 1: send=1 se OTP bhejein. Step 2: go=1 aur OTP daal kar mobile update karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Step', param: 'send', type: 'dropdown', opts: '1,0', req: false },
      { label: 'Verify Step (go=1 for OTP verify)', param: 'go', type: 'dropdown', opts: ',1', req: false },
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '12-digit Aadhaar', req: true },
      { label: 'Date of Birth (YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '1996-01-01', req: true },
      { label: 'New Mobile Number (10 digits)', param: 'mobile', type: 'text', placeholder: '9876543210', req: true },
      { label: 'OTP (only when go=1)', param: 'otp', type: 'text', placeholder: 'OTP received on mobile', req: false }
    ],
    instructions: ['Step 1 me sirf send=1 chunein (OTP bhejne ke liye).', 'Step 2 me go=1 aur OTP daal kar submit karein.']
  },
  {
    id: 'SRV0022', name: 'Aadhaar to UAN Find', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 22, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToUanFind.php',
    desc: 'Aadhaar number aur DOB se 12-digit UAN / e-Shram number turant nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '12-digit Aadhaar', req: true },
      { label: 'Date of Birth (YYYY-MM-DD / DD-MM-YYYY)', param: 'dob', type: 'text', placeholder: '1996-01-01', req: true }
    ],
    instructions: ['Sahi 12-digit Aadhaar aur DOB darj karein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0023', name: 'UAN to e-Shram PDF', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 23, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/UanToEshramPdf.php',
    desc: '12-digit UAN number aur DOB se photo wala e-Shram Card PDF download karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'UAN Number (12 digits)', param: 'uan', type: 'text', placeholder: '123456789012', req: true },
      { label: 'Date of Birth (YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '2000-01-01', req: true }
    ],
    instructions: ['12-digit UAN number aur DOB sahi dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0024', name: 'Aadhaar to e-Shram PDF', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 24, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToEshramPdf.php',
    desc: 'Aadhaar number aur DOB se seedha photo wala e-Shram Card PDF download karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '12-digit Aadhaar', req: true },
      { label: 'Date of Birth (DD-MM-YYYY / YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '01-01-1995', req: true }
    ],
    instructions: ['Sahi Aadhaar number aur DOB dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0025', name: 'Aadhaar to e-Shram Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 25, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToEshramDetails.php',
    desc: 'Aadhaar aur DOB se e-Shram poori profile (naam, mobile, address, photo) nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '12-digit Aadhaar', req: true },
      { label: 'Date of Birth (DD-MM-YYYY / YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '01-01-1995', req: true }
    ],
    instructions: ['Sahi Aadhaar number aur DOB dalein.', 'Fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0026', name: 'UAN to e-Shram Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 26, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/UanToEshramDetails.php',
    desc: '12-digit UAN number aur DOB se poori e-Shram profile aur photo nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'UAN Number (12 digits)', param: 'uan', type: 'text', placeholder: '123456789012', req: true },
      { label: 'Date of Birth (YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '2000-01-01', req: true }
    ],
    instructions: ['12-digit UAN number aur DOB sahi dalein.', 'Fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0027', name: 'Ayushman Card Info (PM-JAY)', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Hospital/3D/hospital_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 27, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AayushmanInfo.php',
    desc: 'Ration, Aadhaar, ABHA ya PM-JAY ID aur State se Ayushman beneficiary info check karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'ID Type', param: 'id_type', type: 'dropdown', opts: 'ration,aadhaar,abha,pmjay', req: true },
      { label: 'ID / Ration / ABHA / PMJAY Value', param: 'value', type: 'text', placeholder: 'Enter selected ID value', req: true },
      { label: 'State Code or Name (e.g. 10 or bihar)', param: 'state', type: 'text', placeholder: '10', req: true }
    ],
    instructions: ['ID type ke hisaab se value aur state code (jaise Bihar = 10) dalein.', 'Fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0028', name: 'e-Shram Card PDF (By UAN)', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png',
    cat: 'print', placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 28, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/eshram_card_pdf.php',
    desc: 'Sirf 12-digit UAN number se e-Shram Card PDF turant generate karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'UAN Number (12 digits)', param: 'uan_no', type: 'text', placeholder: '123456789012', req: true }
    ],
    instructions: ['12-digit UAN number sahi darj karein.', 'API fail hone par auto-refund hoga.']
  }
];

const HUB_TILES = [
  { id: 'exam', label: 'LL Exam VIP', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png' },
  { id: 'pan', label: 'PAN Card', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png' },
  { id: 'farmer', label: 'Farmer', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png' },
  { id: 'vehicle', label: 'Vehical', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png' },
  { id: 'voter', label: 'Voter', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png' },
  { id: 'print', label: 'Print', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png' },
  { id: 'pdf', label: 'PDF', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png' },
  { id: 'all', label: 'All Services', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' }
];

const CARD_COLORS = ['#2563eb', '#16a34a', '#f97316', '#8b5cf6', '#06b6d4', '#ec4899'];

let D = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [],
  categories: DEFAULT_CATEGORIES.slice(),
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'PDF PRINT PORTAL',
    sub: 'India ka sabse tez Print Portal — Fast, safe aur sasti document delivery.',
    notice: 'Welcome! Razorpay Instant Wallet Add ab LIVE hai.',
    upi: 'merchant@upi',
    loginTag: 'INDIA - NO 1 PRINT PORTAL', loginWelcome: 'Welcome back to',
    loginHeading: '👤 Member Login', loginSub: 'Apne Customer Account me Login Karein',
    loginPills: '⚡ Instant Download\n💰 Lowest Price\n🛡️ 100% Secure\n↩ Fail par Auto Refund'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', rzpReady = false, quizellaReady = false;
let secretModal = false, selectedService = null, cap = {};
const newCap = () => { cap = { a: 1 + Math.floor(Math.random() * 9), b: 1 + Math.floor(Math.random() * 9) }; };
newCap();

const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200); };
const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));
const nextId = (prefix, pad = 4) => { const n = (D.seq[prefix] || 1); D.seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };

function applyTheme() { document.documentElement.classList.toggle('dark', localStorage.getItem('pp_theme') === 'dark'); }
function toggleTheme() { localStorage.setItem('pp_theme', localStorage.getItem('pp_theme') === 'dark' ? 'light' : 'dark'); applyTheme(); render(); }
applyTheme();

async function hash(p) {
  const t = 'pp:' + p;
  if (window.crypto && crypto.subtle) {
    return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return t;
}

function ensureSeedServices() {
  if (!Array.isArray(D.services)) D.services = [];
  const norm = str => String(str || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  SEED_SERVICES.forEach(seed => {
    const idx = D.services.findIndex(s => s && (s.id === seed.id || norm(s.name) === norm(seed.name)));
    if (idx > -1) D.services[idx] = { ...D.services[idx], ...seed };
    else D.services.push(JSON.parse(JSON.stringify(seed)));
  });
}

function adoptState(data, r) {
  D = data; D.rev = r;
  if (!Array.isArray(D.users)) D.users = [];
  if (!Array.isArray(D.services)) D.services = [];
  if (!Array.isArray(D.orders)) D.orders = [];
  if (!Array.isArray(D.pays)) D.pays = [];
  if (!D.logs) D.logs = [];
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();
  if (me) me = D.users.find(u => u.id === me.id) || me;
}

async function syncRemote(push = false) {
  try {
    if (push) {
      const res = await fetch('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ baseRev: D.rev || 0, data: D }) });
      const j = await res.json();
      if (res.status === 409) { await syncRemote(false); return false; }
      if (!res.ok) return false;
      if (j.merged && j.data) adoptState(j.data, j.rev);
      else if (j.rev) D.rev = j.rev;
      return true;
    }
    const res = await fetch('/api/state', { cache: 'no-store' });
    const j = await res.json();
    rzpReady = !!j.rzpReady; quizellaReady = !!j.quizellaReady;
    if (j.data) adoptState(j.data, j.rev);
    return true;
  } catch (e) { return false; }
}

async function init() {
  await syncRemote(false);
  const sid = sessionStorage.getItem('pp_me');
  if (sid) me = D.users.find(u => u.id === sid) || null;
  render();
}

function render() {
  const root = $('#root');
  if (!root) return;
  root.innerHTML = me ? shell(getViewContent()) : authView();
}

function authView() {
  const S = D.settings || {};
  const pills = (S.loginPills || '').split('\n').filter(Boolean);
  return `
  <div class="auth-wrap">
    <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
    <div class="auth-topbar"><div>🛡️ ${esc(S.title)}</div><button class="auth-home-pill" onclick="location.reload()">🏠 Home</button></div>
    <div class="auth-center">
      <div class="login-card-3d">
        <div class="stage-left">
          <div style="text-align:center">
            <div class="brand-badge-3d">FAST<br>PRINT</div>
            <div class="hero-tag">${esc(S.loginTag)}</div>
            <div style="opacity:.88;font-size:13px">${esc(S.loginWelcome)}</div>
            <h1 style="font-size:24px;margin:4px 0 6px">${esc(S.title)}</h1>
            <p style="opacity:.9;font-size:12.5px">${esc(S.sub)}</p>
          </div>
          <div>${pills.map(p => `<div class="feature-pill">${esc(p)}</div>`).join('')}</div>
          <div class="stats-3d-row">
            <div class="stats-3d-box"><b>${D.users.filter(u => u.role === 'customer').length}+</b><small>Members</small></div>
            <div class="stats-3d-box"><b>${D.orders.length}+</b><small>Orders</small></div>
            <div class="stats-3d-box"><b>24×7</b><small>Support</small></div>
          </div>
        </div>
        <div class="stage-right">
          <div style="text-align:center"><h2>${esc(S.loginHeading)}</h2><p style="color:#64748b;font-size:12px">${esc(S.loginSub)}</p></div>
          <div class="warn-note-3d"><b>⚠️ Zaroori Soochna:</b> Reject hone par paisa wallet me auto-refund hota hai.</div>
          <div class="sub-tabs">
            <button class="${activeTab === 'in' ? 'on' : ''}" onclick="activeTab='in';render()">➔ Login</button>
            <button class="${activeTab === 'up' ? 'on' : ''}" onclick="activeTab='up';render()">+ Naya Account</button>
          </div>
          ${activeTab === 'in' ? `
            <label>Mobile / Username</label><input id="u_name">
            <label>Password</label><input id="u_pass" type="password" onkeydown="if(event.key==='Enter')custLogin()">
            <div class="captcha-3d-box"><div class="captcha-math-3d">${cap.a} + ${cap.b} = ?</div><input id="u_cap" inputmode="numeric"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
            <button class="btn-3d-primary" onclick="custLogin()">➔ Login Karein</button>
          ` : `
            <label>Full Name</label><input id="reg_n"><label>Mobile</label><input id="reg_m"><label>Username</label><input id="reg_u"><label>Password</label><input id="reg_p" type="password">
            <div class="captcha-3d-box"><div class="captcha-math-3d">${cap.a} + ${cap.b} = ?</div><input id="u_cap" inputmode="numeric"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
            <button class="btn-3d-primary" onclick="custReg()">+ Naya Account Banayein</button>
          `}
          <div style="text-align:center;margin-top:6px"><a onclick="secretModal=true;render()" style="font-size:11px;color:#64748b">⚡ System Gateway</a></div>
        </div>
      </div>
    </div>
  </div>${secretDeskView()}`;
}

function secretDeskView() {
  if (!secretModal) return '';
  return `<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}"><div class="modal-box" style="max-width:380px"><h3 style="text-align:center;margin-bottom:10px">🔐 Master Terminal</h3><label>USERNAME</label><input id="sec_u" value="admin"><label>PASSWORD</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()"><button class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Login</button></div></div>`;
}

async function custLogin() {
  if (+$('#u_cap').value !== cap.a + cap.b) { newCap(); render(); return toast('Captcha galat hai'); }
  await syncRemote(false);
  const u = $('#u_name').value.trim(), h = await hash($('#u_pass').value);
  const user = D.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
  if (!user) return toast('Galat login details');
  me = user; sessionStorage.setItem('pp_me', me.id); view = 'dash'; render();
}

async function custReg() {
  if (+$('#u_cap').value !== cap.a + cap.b) { newCap(); render(); return toast('Captcha galat hai'); }
  await syncRemote(false);
  const n = $('#reg_n').value.trim(), m = $('#reg_m').value.trim(), u = $('#reg_u').value.trim(), p = $('#reg_p').value;
  if (!n || !m || !u || p.length < 8) return toast('Sabhi field bharein');
  const nc = { id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer', hash: await hash(p), wallet: 0, created: now() };
  D.users.push(nc); await syncRemote(true); activeTab = 'in'; toast('Account created'); render();
}

async function secretLogin() {
  await syncRemote(false);
  const u = $('#sec_u').value.trim(), h = await hash($('#sec_p').value);
  const user = D.users.find(x => x.role === 'admin' && x.u === u && x.hash === h);
  if (!user) return toast('Galat admin credentials');
  me = user; sessionStorage.setItem('pp_me', me.id); secretModal = false; view = 'dash'; render();
}

function logout() { me = null; sessionStorage.removeItem('pp_me'); newCap(); render(); }

function shell(body) {
  const isCust = me.role === 'customer', S = D.settings || {};
  const apiCount = D.services.filter(s => !s.archived && s.isApi).length;
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="portal-top-strip">
    <nav class="jkhm">
      <button class="jkhm-b" style="--c1:#0f172a;--c2:#312e81" onclick="openServiceDetail('SRV0009')">⚡ LL Exam VIP</button>
      <button class="jkhm-b" style="--c1:#2563eb;--c2:#1d4ed8" onclick="activeHub='pan';view='dash';render()">PAN Card</button>
      <button class="jkhm-b" style="--c1:#16a34a;--c2:#15803d" onclick="activeHub='farmer';view='dash';render()">Farmer</button>
    </nav>
    <div class="head-right">
      ${isCust ? `<span class="wal-pill" onclick="view='wallet';render()">💳 ${rupee(me.wallet)}</span>` : ''}
      <button class="btn s dark" onclick="toggleTheme()">🌓 Theme</button>
      <div class="user-head-tag">👤 ${esc(me.name)}</div>
    </div>
  </div>
  <div class="main-layout">
    <aside class="left-bar">
      <button class="sb-dash" onclick="view='dash';activeHub='all';render()">⊞ Dashboard</button>
      <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard <span class="side-mini-badge g">${D.services.length}</span></a>
      <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders Queue</a>
      ${isCust ? `<a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet</a>` : ''}
      <a class="side-menu-link" onclick="activeHub='all';view='dash';render()">⚡ API Services <span class="side-mini-badge">${apiCount}</span></a>
      <a class="side-menu-link" onclick="logout()" style="color:#f87171;margin-top:10px">🚪 Logout</a>
    </aside>
    <main class="content-area">${body}</main>
  </div>`;
}

function getViewContent() {
  if (view === 'service_detail') return serviceDetailView();
  if (view === 'orders') return `<div class="card"><h3>Orders</h3>${ordersTable(D.orders.filter(o => me.role === 'admin' || o.uid === me.id))}</div>`;
  if (view === 'wallet') return walletView();
  return dashView();
}

function dashView() {
  const vis = D.services.filter(s => !s.archived && (activeHub === 'all' || s.cat === activeHub));
  const apiList = vis.filter(s => s.isApi);
  const manualList = vis.filter(s => !s.isApi);
  return `
  <div class="hub-3d-grid">${HUB_TILES.map(t => `<button class="hub-3d-tile ${activeHub===t.id?'on':''}" onclick="activeHub='${t.id}';render()"><span class="hub-3d-ico"><img src="${t.icon}"></span><span class="hub-3d-lbl">${esc(t.label)}</span></button>`).join('')}</div>
  <div class="api-section-wrap">
    <h3 style="margin-bottom:12px">⚡ Instant API Services (${apiList.length})</h3>
    <div class="gdsd-grid">${apiList.map(s => `<div class="api-card-3d" onclick="openServiceDetail('${s.id}')"><div class="gdsd-row"><div class="api-3d-icon-box"><img src="${esc(s.icon)}"></div><div><b>${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.serverLabel)}</small></div></div><div class="gdsd-foot"><span class="api-badge-glow">${rupee(finalPrice(s))}</span><span class="btn s">Apply →</span></div></div>`).join('')}</div>
  </div>
  <div class="card">
    <h3 style="margin-bottom:12px">🛠️ Manual & VIP Services (${manualList.length})</h3>
    <div class="gdsd-grid">${manualList.map((s, i) => `<div class="gdsd-card" onclick="openServiceDetail('${s.id}')"><div class="gdsd-row"><div class="gdsd-ico"><img src="${esc(s.icon)}"></div><div><b>${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.deliveryTime || 'Fast')}</small></div></div><div class="gdsd-foot"><span style="color:${CARD_COLORS[i%CARD_COLORS.length]};font-weight:800">${rupee(finalPrice(s))}</span><span class="btn s">Apply →</span></div></div>`).join('')}</div>
  </div>`;
}

function openServiceDetail(id) {
  selectedService = D.services.find(s => s.id === id);
  view = 'service_detail';
  render();
}

function downloadBase64Pdf(base64Str, filename = 'document.pdf') {
  if (!base64Str) return toast('PDF available nahi hai');
  const clean = String(base64Str).replace(/^data:application\/pdf;base64,/, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function serviceDetailView() {
  const s = selectedService;
  if (!s) return '<div class="card">Service nahi mili</div>';
  const fp = finalPrice(s);
  const low = Number(me.wallet || 0) < fp;
  const fields = s.fields || [];
  const recentOrders = (D.orders || []).filter(o => o.uid === me.id && o.sid === s.id).slice(0, 8);
  const isUpperField = lbl => /number|pan|uan|aadhaar|vehicle|rc|dl|epic|otp|code/i.test(String(lbl || ''));

  const fieldHtml = (f, i) => {
    const star = f.req ? '<span class="req-star">*</span>' : '';
    let control = '';
    if (f.type === 'dropdown') {
      const opts = (f.opts || '').split(',').map(o => o.trim()).filter(Boolean);
      control = `<select id="sf_${i}" class="sd-fill-select">${opts.map(o => `<option value="${esc(o.startsWith('--')?'':o)}">${esc(o)}</option>`).join('')}</select>`;
    } else if (f.type === 'file') {
      control = `<input id="sf_${i}" class="sd-fill-input" type="file" accept=".jpg,.jpeg,.png,.gif,.pdf">`;
    } else {
      control = `<input id="sf_${i}" class="sd-fill-input ${isUpperField(f.label)?'uppercase':''}" type="${f.type||'text'}" placeholder="${esc(f.placeholder||'')}">`;
    }
    return `<div class="sd-field"><label>${esc(f.label)} ${star}</label>${control}${f.placeholder?`<div class="sd-hint">Example: ${esc(f.placeholder)}</div>`:''}</div>`;
  };

  const hasRateBox = fields.length % 2 === 1;
  const pairedFields = fields.map((f, i) => fieldHtml(f, i));
  if (hasRateBox) {
    pairedFields.push(`<div class="sd-field"><label>&nbsp;</label><div class="sd-rate-box"><div><b>ⓘ Rate:</b> ${rupee(fp)}</div><div><b>Balance:</b> ${rupee(me.wallet)}</div></div></div>`);
  }

  return `
  <div class="sd-layout">
    <div class="sd-panel">
      <div class="sd-hdr plum"><span>📄 ${esc(s.name)}</span><button class="sd-back-btn" onclick="view='dash';render()">← Back</button></div>
      <div class="sd-body">
        <div class="sd-form-grid">${pairedFields.join('')}</div>
        ${!hasRateBox ? `<div class="sd-rate-box" style="margin-top:16px"><div><b>ⓘ Rate:</b> ${rupee(fp)}</div><div><b>Balance:</b> ${rupee(me.wallet)}</div></div>` : ''}
        <div class="sd-action-bar">
          <div class="sd-price-cell">${rupee(fp)}</div>
          <button class="sd-submit-cell" onclick="submitOrder('${s.id}')" ${low?'disabled':''}>${s.isApi?'⚡ Generate / Run API':'✈ Submit Order'}</button>
        </div>
        <div class="sd-recent-title">🕒 Recent Downloads</div>
        <div class="tw"><table class="sd-table"><thead><tr><th>#</th><th>Details</th><th>Status</th><th>Date</th><th>₹</th><th>Action</th></tr></thead><tbody>
          ${recentOrders.length ? recentOrders.map((o, idx) => {
            const firstVal = Object.values(o.formData || {}).find(v => typeof v === 'string' && !v.startsWith('data:')) || o.id;
            const pdfB64 = o.apiResult && (o.apiResult.pdf_base64 || (o.apiResult.data && o.apiResult.data.pdf_base64));
            return `<tr><td>${idx+1}</td><td><b>${esc(String(firstVal).slice(0,22))}</b></td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td><td><small>${esc(o.t||'')}</small></td><td>${rupee(o.price)}</td><td>${pdfB64?`<button class="sd-dl-btn" onclick="downloadBase64Pdf('${esc(pdfB64)}','${o.id}.pdf')">⬇</button>`:'-'}</td></tr>`;
          }).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--mut)">Koi recent record nahi hai</td></tr>'}
        </tbody></table></div>
      </div>
    </div>
    <div class="sd-panel">
      <div class="sd-hdr teal"><span>ⓘ About This Service</span></div>
      <div class="sd-body">
        <div class="sd-sec-title">✔ Features:</div>
        <ul class="sd-list"><li>✅ Instant processing & auto-refund on failure</li><li>✅ 1-click download from Recent Downloads</li></ul>
        <div class="sd-sec-title">⚙ How It Works:</div>
        <ol class="sd-steps">${(s.instructions||['Details bharein aur submit karein.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
        <div class="sd-warn-box">⚠️ Sahi details fill karein; fail hone par paisa wallet me auto-refund hoga.</div>
      </div>
    </div>
  </div>`;
}

async function submitOrder(id) {
  await syncRemote(false);
  const s = D.services.find(x => x.id === id);
  if (!s) return toast('Unavailable');
  const fp = finalPrice(s);
  if (Number(me.wallet || 0) < fp) return toast('Balance kam hai');

  const formData = {}, apiPayload = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (f.req && (f.type === 'file' ? !el.files[0] : !el.value.trim())) return toast(f.label + ' zaroori hai');
    const val = f.type === 'file' && el.files[0]
      ? await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(el.files[0]); })
      : (el.value || '').trim();
    formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }

  me.wallet = Number(me.wallet || 0) - fp;
  const ordId = nextId('ORD', 6);
  const newOrder = { id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price: fp, formData, isApi: !!s.isApi, status: 'Pending', t: now() };

  if (s.isApi && s.apiEndpoint) {
    try {
      const res = await fetch('/api/quizella-proxy', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ endpoint: s.apiEndpoint, payload: apiPayload }) });
      const aj = await res.json();
      if (res.ok && aj.ok) { newOrder.status = 'Completed'; newOrder.apiResult = aj.data; }
      else { me.wallet += fp; newOrder.status = 'Rejected'; newOrder.rejectReason = aj.error || 'Auto-refunded'; }
    } catch (e) { me.wallet += fp; newOrder.status = 'Rejected'; newOrder.rejectReason = 'Auto-refunded'; }
  }

  D.orders.unshift(newOrder);
  await syncRemote(true);
  view = 'orders';
  render();
}

function walletView() {
  return `<div class="card"><h3>Wallet Balance: ${rupee(me.wallet)}</h3><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="margin-top:8px" onclick="startRazorpayPayment()">💳 Add Money</button></div>`;
}

async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0));
  if (amt < 1) return toast('Amount dalein');
  const res = await fetch('/api/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: amt }) });
  const order = await res.json();
  if (!res.ok) return toast(order.error || 'Error');
  new Razorpay({
    key: order.keyId, amount: order.amount, currency: 'INR', name: D.settings.title, order_id: order.orderId,
    handler: async resp => {
      const vr = await fetch('/api/verify-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...resp, uid: me.id, amount: amt }) });
      const vj = await vr.json();
      if (vr.ok && vj.ok) { await syncRemote(false); toast('Added!'); render(); }
    }
  }).open();
}

function ordersTable(list) {
  return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Price</th><th>Status</th></tr>${list.map(o => `<tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td></tr>`).join('')}</table></div>` : '<p style="color:var(--mut)">No orders</p>';
}

window.addEventListener('DOMContentLoaded', init);
