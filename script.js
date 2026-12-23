const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const DEFAULT_CATEGORIES = [
  { id: 'exam', name: 'LL Exam & Cert', icon: '📜' },
  { id: 'pan', name: 'PAN Card', icon: '💳' },
  { id: 'vehicle', name: 'Vehicle / RC / DL', icon: '🚗' },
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
    price: 50, discount: 0, commission: 0,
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
    cat: 'pan', placement: 'main', serverLabel: 'Get Instant API', badge: 'API LIVE', sortOrder: 10, deliveryTime: 'Instant',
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
    cat: 'pan', placement: 'main', serverLabel: 'Find PAN Details', badge: 'API LIVE', sortOrder: 12, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/find',
    desc: 'Reference / ID daalein, linked PAN turant milega', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'ID / Reference Number', param: 'id', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
    instructions: ['Charge sirf PAN milne par kattega.', 'Fail hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Get PAN Details', badge: 'API LIVE', sortOrder: 13, deliveryTime: 'Instant',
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
    cat: 'pan', placement: 'main', serverLabel: 'Print PAN Card', badge: 'API LIVE', sortOrder: 14, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/v1/pan/print',
    desc: 'PAN number daalein aur apna PAN Card turant print karein', on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'Enter PAN Number', req: true }],
    instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke liye uplabdh hoga.']
  },
  {
    id: 'SRV0015', name: 'Farmer Card PDF', price: 30, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Download PDF', badge: 'API LIVE', sortOrder: 15, deliveryTime: 'Instant',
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
    cat: 'farmer', placement: 'main', serverLabel: 'Get eShram No.', badge: 'API LIVE', sortOrder: 21, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/EshramNumberUpdate.php',
    desc: 'Step 1: send=1 se OTP bhejein. Step 2: go=1 aur OTP daal kar mobile update karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Step', param: 'send', type: 'dropdown', opts: '1,0', req: false },
      { label: 'Verify Step (go=1 for OTP verify)', param: 'go', type: 'dropdown', opts: ',1', req: false },
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
      { label: 'Date of Birth (YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '1996-01-01', req: true },
      { label: 'New Mobile Number (10 digits)', param: 'mobile', type: 'text', placeholder: '9876543210', req: true },
      { label: 'OTP (only when go=1)', param: 'otp', type: 'text', placeholder: 'OTP received on mobile', req: false }
    ],
    instructions: ['Step 1 me sirf send=1 chunein (OTP bhejne ke liye).', 'Step 2 me go=1 aur OTP daal kar submit karein.']
  },
  {
    id: 'SRV0022', name: 'ID to UAN Find', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Find UAN No.', badge: 'API LIVE', sortOrder: 22, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToUanFind.php',
    desc: 'Aadhaar number aur DOB se 12-digit UAN / e-Shram number turant nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
      { label: 'Date of Birth (YYYY-MM-DD / DD-MM-YYYY)', param: 'dob', type: 'text', placeholder: '1996-01-01', req: true }
    ],
    instructions: ['Sahi 12-digit Aadhaar aur DOB darj karein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0023', name: 'UAN to e-Shram', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Convert UAN', badge: 'API LIVE', sortOrder: 23, deliveryTime: 'Instant',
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
    id: 'SRV0024', name: 'ID to e-Shram PDF', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Download PDF', badge: 'API LIVE', sortOrder: 24, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToEshramPdf.php',
    desc: 'Aadhaar number aur DOB se seedha photo wala e-Shram Card PDF download karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
      { label: 'Date of Birth (DD-MM-YYYY / YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '01-01-1995', req: true }
    ],
    instructions: ['Sahi Aadhaar number aur DOB dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0025', name: 'Aadhaar to e-Shram Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Get Details', badge: 'API LIVE', sortOrder: 25, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/AadhaarToEshramDetails.php',
    desc: 'Aadhaar aur DOB se e-Shram poori profile (naam, mobile, address, photo) nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
      { label: 'Date of Birth (DD-MM-YYYY / YYYY-MM-DD)', param: 'dob', type: 'text', placeholder: '01-01-1995', req: true }
    ],
    instructions: ['Sahi Aadhaar number aur DOB dalein.', 'Fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0026', name: 'UAN to e-Shram Details', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Get Details', badge: 'API LIVE', sortOrder: 26, deliveryTime: 'Instant',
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
    id: 'SRV0027', name: 'Ayushman Card Info', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Hospital/3D/hospital_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'PM-JAY', badge: 'API LIVE', sortOrder: 27, deliveryTime: 'Instant',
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
    id: 'SRV0028', name: 'e-Shram Card PDF', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png',
    cat: 'print', placement: 'main', serverLabel: 'UAN', badge: 'API LIVE', sortOrder: 28, deliveryTime: 'Instant',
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
  { id: 'vehicle', label: 'Vehicle', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png' },
  { id: 'print', label: 'Print', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png' },
  { id: 'pdf', label: 'PDF', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png' },
  { id: 'all', label: 'All Services', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' }
];

const CARD_COLORS = ['#2563eb', '#16a34a', '#f97316', '#7c3aed', '#0891b2', '#db2777'];

let D = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [],
  categories: DEFAULT_CATEGORIES.slice(),
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'Print Portal',
    sub: 'All Services • One Platform',
    notice: 'Welcome! Razorpay Instant Wallet Add ab LIVE hai. Sabhi Instant API aur Manual services working hain.',
    upi: 'merchant@upi',
    loginTag: 'INDIA - NO 1 PRINT PORTAL',
    loginWelcome: 'Welcome back to',
    loginHeading: '👤 Member Login',
    loginSub: 'Apne Customer Account me Login Karein',
    loginPills: '⚡ Instant Download\n💰 Lowest Price\n🛡️ 100% Secure\n↩ Fail par Auto Refund'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', hubOpen = true, rzpReady = false, quizellaReady = false;
let secretModal = false, selectedService = null, adminTab = 'services';
let cap = {};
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
      if (!res.ok) return false;
      if (j.rev) D.rev = j.rev;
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

window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me) openSearchModal(); }
  if (e.key === 'Escape') { const sm = $('#searchModal'); if (sm) sm.innerHTML = ''; }
});

function openSearchModal() {
  const list = D.services.filter(s => s.on !== false && !s.archived);
  $('#searchModal').innerHTML = `
  <div class="overlay" onclick="if(event.target===this)$('#searchModal').innerHTML=''">
    <div class="modal-box">
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input id="sm_q" placeholder="Yahan service ka naam dhoondhein..." oninput="filterSearchModal(this.value)">
        <button class="btn s dark" onclick="$('#searchModal').innerHTML=''">✕</button>
      </div>
      <div id="sm_list" style="max-height:55vh;overflow-y:auto">
        ${list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:${s.isApi?'#2563eb':'#16a34a'};font-weight:800">${rupee(finalPrice(s))}</span></div>`).join('')}
      </div>
    </div>
  </div>`;
  setTimeout(() => { const el = $('#sm_q'); if (el) el.focus(); }, 30);
}
function filterSearchModal(q) {
  const k = (q || '').toLowerCase().trim();
  const list = D.services.filter(s => s.on !== false && !s.archived && s.name.toLowerCase().includes(k));
  const box = $('#sm_list');
  if (box) box.innerHTML = list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:${s.isApi?'#2563eb':'#16a34a'};font-weight:800">${rupee(finalPrice(s))}</span></div>`).join('') || '<p style="padding:12px;color:var(--mut);text-align:center">Koi service nahi mili</p>';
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
  me = user; sessionStorage.setItem('pp_me', me.id); secretModal = false; view = 'dash'; adminTab = 'services'; render();
}

function logout() { me = null; sessionStorage.removeItem('pp_me'); newCap(); render(); }

function shell(body) {
  const S = D.settings || {};
  const isAdmin = me.role === 'admin';
  const isCust = me.role === 'customer';
  const panList = D.services.filter(s => !s.archived && s.cat === 'pan');
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <header class="pp-topbar">
    <div class="pp-brand" onclick="view='dash';activeHub='all';render()">
      <div class="pp-brand-ico">🖨️</div>
      <div class="pp-brand-txt"><b>${esc(S.title || 'Print Portal')} ${isAdmin ? '• ADMIN' : ''}</b><small>${esc(S.sub || 'All Services • One Platform')}</small></div>
    </div>
    <div class="pp-top-actions">
      <button class="pp-top-btn" onclick="openSearchModal()">🔔</button>
      <button class="pp-top-btn" onclick="toggleTheme()">🌓 Theme</button>
      <button class="pp-top-btn" onclick="toast('Support Desk: Portal Notice check karein')">🎧 Support</button>
      <div class="pp-user-pill">👤 ${esc(me.name)} (${esc(me.id)})</div>
    </div>
  </header>

  <div class="main-layout">
    <aside class="left-bar">
      <button class="sb-dash" onclick="view='dash';activeHub='all';render()">${isAdmin ? '🎛️ Admin Panel' : '⊞ Dashboard'}</button>
      ${isCust ? `
        <div class="sb-wal-card" onclick="view='wallet';render()">
          <div><small>Balance</small><b>${rupee(me.wallet)}</b></div>
          <span class="sb-wal-add">+ Add</span>
        </div>
      ` : ''}

      ${isAdmin ? `
        <div class="sb-hdr">ADMIN CONTROL</div>
        <a class="side-menu-link ${view==='dash'&&adminTab==='services'?'on':''}" onclick="view='dash';adminTab='services';render()">⚡ Add API & Manual Service</a>
        <a class="side-menu-link ${view==='dash'&&adminTab==='orders'?'on':''}" onclick="view='dash';adminTab='orders';render()">📦 Orders Queue (${D.orders.filter(o=>o.status==='Pending').length})</a>
        <a class="side-menu-link ${view==='dash'&&adminTab==='users'?'on':''}" onclick="view='dash';adminTab='users';render()">👥 Users & Wallet (${D.users.length})</a>
        <a class="side-menu-link ${view==='dash'&&adminTab==='settings'?'on':''}" onclick="view='dash';adminTab='settings';render()">⚙️ Portal Settings</a>
        <div class="sb-hdr">PREVIEW</div>
        <a class="side-menu-link ${view==='cust_preview'?'on':''}" onclick="view='cust_preview';render()">👁️ Customer Dashboard View</a>
      ` : `
        <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard</a>
        <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders Queue</a>
        <a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet / Add Money</a>
        <div class="sb-hdr">API INSTANT SERVICES</div>
        <a class="side-menu-link" onclick="activeHub='farmer';view='dash';render()">⚡ e-Shram & UAN <span>›</span></a>
        <div class="sb-hdr">PAN CARD SERVICES</div>
        <a class="side-menu-link pan-hl" onclick="activeHub='pan';view='dash';render()">💳 PAN Services <span>›</span></a>
        ${panList.map(s => `<div class="side-sub-link" onclick="openServiceDetail('${s.id}')">→ ${esc(s.name)}</div>`).join('')}
        <a class="side-menu-link" onclick="view='orders';render()" style="margin-top:6px">💬 Complaints</a>
        <a class="side-menu-link" onclick="view='wallet';render()">🔑 Profile / Password</a>
      `}

      <a class="side-menu-link" onclick="logout()" style="color:#dc2626">🚪 Logout</a>

      <div class="sb-promo-box">
        <b>Digital India<br>Digital Seva</b>
        <small>Har Service Ab<br>Aapke Paas</small>
      </div>
    </aside>
    <main class="content-area">${body}</main>
  </div>

  <footer class="pp-footer">
    <span>🛡️ Secure Payment</span>
    <span>🎧 24×7 Support</span>
    <span>⚡ Fast Service</span>
    <span>🇮🇳 Digital India</span>
  </footer>`;
}

function getViewContent() {
  if (me.role === 'admin' && view === 'dash') return adminPanelView();
  if (view === 'cust_preview') return dashView();
  if (view === 'service_detail') return serviceDetailView();
  if (view === 'orders') return `<div class="sec-panel"><div class="sec-hdr orders"><span>🕒 All Orders</span></div><div style="padding:12px">${ordersTable(D.orders.filter(o => me.role === 'admin' || o.uid === me.id))}</div></div>`;
  if (view === 'wallet') return walletView();
  return dashView();
}

// ==================== DEDICATED ADMIN PANEL (SEPARATE FROM CUSTOMER) ====================
function adminPanelView() {
  const apiServices = D.services.filter(s => !s.archived && !!s.isApi);
  const manualServices = D.services.filter(s => !s.archived && !s.isApi);
  const pendingOrds = D.orders.filter(o => o.status === 'Pending');
  const totalRev = D.orders.filter(o => o.status === 'Completed').reduce((a, b) => a + Number(b.price || 0), 0);

  return `
  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">⚡</div><div><small>API Services</small><b>${apiServices.length}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">🛠️</div><div><small>Manual Services</small><b>${manualServices.length}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">💰</div><div><small>Total Revenue</small><b>${rupee(totalRev)}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">⏳</div><div><small>Pending Orders</small><b>${pendingOrds.length}</b></div></div>
  </div>

  <div class="admin-tabs">
    <button class="admin-tab-btn ${adminTab==='services'?'on':''}" onclick="adminTab='services';render()">⚡ Add API & Manual Services</button>
    <button class="admin-tab-btn ${adminTab==='orders'?'on':''}" onclick="adminTab='orders';render()">📦 Orders Queue (${pendingOrds.length})</button>
    <button class="admin-tab-btn ${adminTab==='users'?'on':''}" onclick="adminTab='users';render()">👥 Users & Wallet (${D.users.length})</button>
    <button class="admin-tab-btn ${adminTab==='settings'?'on':''}" onclick="adminTab='settings';render()">⚙️ Settings</button>
  </div>

  ${adminTab === 'services' ? adminServicesTab(apiServices, manualServices) : ''}
  ${adminTab === 'orders' ? adminOrdersTab() : ''}
  ${adminTab === 'users' ? adminUsersTab() : ''}
  ${adminTab === 'settings' ? adminSettingsTab() : ''}
  `;
}

function adminServicesTab(apiServices, manualServices) {
  const catOpts = (D.categories || DEFAULT_CATEGORIES).map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
  return `
  <div class="admin-split-2">
    <div class="admin-col-card">
      <div class="admin-col-hdr api"><span>⚡ Special API Service Add (Docs JSON Paste)</span><small>Auto → API Column</small></div>
      <div class="admin-col-body">
        <label>Quizella JSON Docs Paste Karein (method, service_code, parameters, request_url)</label>
        <textarea id="adm_api_json" class="json-box" placeholder='{\n  "method": "GET",\n  "service_code": "rc_pdf",\n  "parameters": [{ "name": "rc", "required": true }],\n  "request_url": "https://quizella.org/api/v1/rc.php?rc=..."\n}'></textarea>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
          <div><label>Service Name (Optional override)</label><input id="adm_api_name" placeholder="Auto from service_code"></div>
          <div><label>Price (₹)</label><input id="adm_api_price" type="number" value="20"></div>
          <div><label>Category</label><select id="adm_api_cat">${catOpts}</select></div>
          <div><label>Icon URL (Optional)</label><input id="adm_api_icon" placeholder="https://..."></div>
        </div>
        <button class="btn g" style="width:100%;margin-top:10px" onclick="adminAddApiFromJson()">⚡ Add to API Services Column</button>
      </div>
    </div>

    <div class="admin-col-card">
      <div class="admin-col-hdr manual"><span>🛠️ Manual Service Add</span><small>Auto → Manual Column</small></div>
      <div class="admin-col-body">
        <label>Service Name *</label><input id="adm_man_name" placeholder="e.g. Voter Correction">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <div><label>Price (₹)</label><input id="adm_man_price" type="number" value="50"></div>
          <div><label>Category</label><select id="adm_man_cat">${catOpts}</select></div>
        </div>
        <label>Form Fields (comma separated labels)</label>
        <input id="adm_man_fields" placeholder="Full Name, Mobile Number, DOB">
        <label>Description</label>
        <input id="adm_man_desc" placeholder="Short description">
        <label>Icon URL (Optional)</label>
        <input id="adm_man_icon" placeholder="https://...">
        <button class="btn" style="width:100%;margin-top:10px;background:#7c3aed" onclick="adminAddManualService()">🛠️ Add to Manual Services Column</button>
      </div>
    </div>
  </div>

  <div class="admin-split-2" style="margin-top:14px">
    <div class="admin-col-card">
      <div class="admin-col-hdr api"><span>⚡ API Services Column (${apiServices.length})</span></div>
      <div class="tw"><table><tr><th>ID</th><th>Name</th><th>Price</th><th>Action</th></tr>
        ${apiServices.map(s => `<tr><td>${s.id}</td><td><b>${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.apiEndpoint||'')}</small></td><td>${rupee(s.price)}</td><td><button class="btn s o" onclick="adminEditPrice('${s.id}')">₹</button> <button class="btn s r" onclick="adminDeleteService('${s.id}')">✕</button></td></tr>`).join('')}
      </table></div>
    </div>
    <div class="admin-col-card">
      <div class="admin-col-hdr manual"><span>🛠️ Manual Services Column (${manualServices.length})</span></div>
      <div class="tw"><table><tr><th>ID</th><th>Name</th><th>Price</th><th>Action</th></tr>
        ${manualServices.map(s => `<tr><td>${s.id}</td><td><b>${esc(s.name)}</b></td><td>${rupee(s.price)}</td><td><button class="btn s o" onclick="adminEditPrice('${s.id}')">₹</button> <button class="btn s r" onclick="adminDeleteService('${s.id}')">✕</button></td></tr>`).join('')}
      </table></div>
    </div>
  </div>`;
}

async function adminAddApiFromJson() {
  const raw = ($('#adm_api_json').value || '').trim();
  if (!raw) return toast('JSON docs paste karein');
  let doc;
  try { doc = JSON.parse(raw); } catch (e) { return toast('Invalid JSON format'); }

  let endpoint = '';
  if (doc.request_url) {
    try { endpoint = new URL(doc.request_url).pathname; } catch (e) { endpoint = String(doc.request_url).split('?')[0]; }
  } else if (doc.endpoint) {
    endpoint = doc.endpoint;
  }
  if (!endpoint) return toast('JSON me request_url ya endpoint nahi mila');

  const rawCode = String(doc.service_code || 'API Service').replace(/[_-]+/g, ' ');
  const name = ($('#adm_api_name').value || '').trim() || rawCode.replace(/\b\w/g, c => c.toUpperCase());
  const price = Number($('#adm_api_price').value || 20);
  const cat = $('#adm_api_cat').value || 'manual';
  const icon = ($('#adm_api_icon').value || '').trim() || 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Zap/3D/zap_3d.png';

  const fields = (Array.isArray(doc.parameters) ? doc.parameters : [])
    .filter(p => p && p.name && String(p.name).toLowerCase() !== 'api_key')
    .map(p => ({
      label: String(p.desc || p.name).slice(0, 48),
      param: String(p.name),
      type: 'text',
      placeholder: String(p.value || p.name),
      req: !!p.required
    }));

  const newSvc = {
    id: nextId('SRV', 4),
    name, price, discount: 0, commission: 0,
    icon, cat, placement: 'main',
    serverLabel: 'Quizella Instant API',
    badge: 'API LIVE',
    sortOrder: 50,
    deliveryTime: 'Instant',
    isApi: true,
    provider: 'quizella',
    apiEndpoint: endpoint,
    desc: `${name} — instant API service.`,
    on: true, visCust: true, visStaff: true, archived: false,
    fields: fields.length ? fields : [{ label: 'Input Value', param: 'value', type: 'text', placeholder: 'Enter value', req: true }],
    instructions: ['Sahi details darj karein.', 'API fail hone par auto-refund hoga.']
  };

  D.services.push(newSvc);
  await syncRemote(true);
  toast(`API Service added: ${newSvc.name}`);
  render();
}

async function adminAddManualService() {
  const name = ($('#adm_man_name').value || '').trim();
  if (!name) return toast('Service name zaroori hai');
  const price = Number($('#adm_man_price').value || 0);
  const cat = $('#adm_man_cat').value || 'manual';
  const desc = ($('#adm_man_desc').value || '').trim() || 'Manual processing service';
  const icon = ($('#adm_man_icon').value || '').trim() || 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png';
  const fieldNames = ($('#adm_man_fields').value || 'Full Name, Mobile Number').split(',').map(x => x.trim()).filter(Boolean);

  const newSvc = {
    id: nextId('SRV', 4),
    name, price, discount: 0, commission: 0,
    icon, cat, placement: 'main',
    serverLabel: 'Manual / Staff Team',
    badge: 'MANUAL',
    sortOrder: 60,
    deliveryTime: 'Fast',
    isApi: false,
    provider: 'manual',
    desc, on: true, visCust: true, visStaff: true, archived: false,
    fields: fieldNames.map(lbl => ({ label: lbl, type: 'text', placeholder: `Enter ${lbl}`, req: true })),
    instructions: ['Sahi details darj karein.', 'Reject hone par paisa wallet me wapas hoga.']
  };

  D.services.push(newSvc);
  await syncRemote(true);
  toast(`Manual Service added: ${newSvc.name}`);
  render();
}

async function adminEditPrice(id) {
  const s = D.services.find(x => x.id === id);
  if (!s) return;
  const p = prompt(`Naya price dalein (${s.name}):`, s.price);
  if (p === null) return;
  s.price = Math.max(0, Number(p || 0));
  await syncRemote(true);
  toast('Price updated');
  render();
}

async function adminDeleteService(id) {
  if (!confirm('Is service ko delete karein?')) return;
  D.services = D.services.filter(x => x.id !== id);
  await syncRemote(true);
  toast('Deleted');
  render();
}

function adminOrdersTab() {
  return `<div class="sec-panel"><div class="sec-hdr orders"><span>📦 All Orders Queue (${D.orders.length})</span></div><div class="tw"><table>
    <tr><th>ID</th><th>User</th><th>Service</th><th>Type</th><th>Price</th><th>Status</th><th>Action</th></tr>
    ${D.orders.map(o => `<tr>
      <td><b>#${esc(o.id)}</b></td><td>${esc(o.uname)}</td><td>${esc(o.sname)}</td>
      <td>${o.isApi?'⚡ API':'🛠️ Manual'}</td><td>${rupee(o.price)}</td>
      <td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td>
      <td style="white-space:nowrap">${o.status==='Pending'?`<button class="btn s g" onclick="adminOrderStatus('${o.id}','Completed')">Done</button> <button class="btn s r" onclick="adminOrderStatus('${o.id}','Rejected')">Reject</button>`:'-'}</td>
    </tr>`).join('') || '<tr><td colspan="7" style="text-align:center;color:var(--mut)">No orders</td></tr>'}
  </table></div></div>`;
}

async function adminOrderStatus(id, status) {
  await syncRemote(false);
  const o = D.orders.find(x => x.id === id);
  if (!o) return;
  if (status === 'Rejected' && o.status !== 'Rejected') {
    const u = D.users.find(x => x.id === o.uid);
    if (u) u.wallet = Number(u.wallet || 0) + Number(o.price || 0);
  }
  o.status = status;
  await syncRemote(true);
  toast(`Order #${id} → ${status}`);
  render();
}

function adminUsersTab() {
  return `<div class="sec-panel"><div class="sec-hdr api"><span>👥 Users & Wallet (${D.users.length})</span></div><div class="tw"><table>
    <tr><th>ID</th><th>Name</th><th>Username</th><th>Role</th><th>Wallet</th><th>Action</th></tr>
    ${D.users.map(u => `<tr>
      <td>${esc(u.id)}</td><td><b>${esc(u.name)}</b></td><td>${esc(u.u)}</td><td>${esc(u.role)}</td><td><b>${rupee(u.wallet)}</b></td>
      <td><button class="btn s g" onclick="adminWalletAdd('${u.id}')">+ / - ₹</button></td>
    </tr>`).join('')}
  </table></div></div>`;
}

async function adminWalletAdd(uid) {
  const amt = Number(prompt('Amount add karein (minus ke liye - lagayein):', '100') || 0);
  if (!amt) return;
  await syncRemote(false);
  const u = D.users.find(x => x.id === uid);
  if (!u) return;
  u.wallet = Math.max(0, Number(u.wallet || 0) + amt);
  await syncRemote(true);
  toast('Wallet updated');
  render();
}

function adminSettingsTab() {
  const S = D.settings || {};
  return `<div class="card"><h3>⚙️ Portal Settings</h3>
    <label>Portal Title</label><input id="as_tit" value="${esc(S.title||'')}">
    <label>Top Notice Ticker</label><input id="as_not" value="${esc(S.notice||'')}">
    <button class="btn g" style="margin-top:10px" onclick="D.settings.title=$('#as_tit').value;D.settings.notice=$('#as_not').value;syncRemote(true).then(()=>{toast('Saved');render();})">💾 Save Settings</button>
  </div>`;
}

// ==================== CUSTOMER DASHBOARD VIEW ====================
function dashView() {
  const myOrds = D.orders.filter(o => me.role === 'admin' || o.uid === me.id);
  const pendingCnt = myOrds.filter(o => o.status === 'Pending').length;
  const doneCnt = myOrds.filter(o => o.status === 'Completed').length;
  const allVis = D.services.filter(s => !s.archived && s.on !== false);
  const vipSvc = allVis.find(s => s.id === 'SRV0009');
  const filtered = allVis.filter(s => activeHub === 'all' || s.cat === activeHub);
  const apiList = filtered.filter(s => s.isApi);
  const manualList = filtered.filter(s => !s.isApi && s.id !== (vipSvc && vipSvc.id));

  return `
  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">💳</div><div><small>Wallet Balance</small><b>${rupee(me.wallet)}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Total Orders</small><b>${myOrds.length}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending</small><b>${pendingCnt}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">✅</div><div><small>Completed</small><b>${doneCnt}</b></div></div>
  </div>

  ${vipSvc ? `
    <div class="vip-banner-v2" onclick="openServiceDetail('${vipSvc.id}')">
      <div class="vip-left">
        <div class="vip-crown">👑</div>
        <div>
          <span class="vip-pill">👑 TOP PREMIUM SERVICE</span>
          <h3>${esc(vipSvc.name)} — ${rupee(finalPrice(vipSvc))}</h3>
          <small>${esc(vipSvc.desc || 'Sabse premium service — Reject par poora paisa turant wallet me wapas.')}</small>
        </div>
      </div>
      <button class="vip-btn">Open VIP Desk →</button>
    </div>
  ` : ''}

  <div class="search-bar-v2" onclick="openSearchModal()">
    <span>🔍 Yahan service ka naam dhoondhein...</span>
    <kbd>Ctrl + K</kbd>
  </div>

  <div class="hub-row-v2">
    ${HUB_TILES.map(t => `<button class="hub-tile-v2 ${activeHub===t.id?'on':''}" onclick="activeHub='${t.id}';render()"><img src="${t.icon}" alt="${esc(t.label)}"><span>${esc(t.label)}</span></button>`).join('')}
    <button class="hub-hide-btn" onclick="hubOpen=!hubOpen;render()">${hubOpen ? 'Hide Sub Box ▲' : 'Show Sub Box ▼'}</button>
  </div>

  ${hubOpen ? `
    <section class="sec-panel">
      <div class="sec-hdr api">
        <span>⚡ Instant API Services (${apiList.length})</span>
        <small>✅ Fast • Secure • Reliable</small>
      </div>
      <div class="api-body-wrap">
        <div class="api-grid-v2">
          ${apiList.map(s => `
            <div class="api-card-v2" onclick="openServiceDetail('${s.id}')">
              <div class="svc-row-v2">
                <div class="svc-ico-v2"><img src="${esc(s.icon)}" alt=""></div>
                <div><b>${esc(s.name)}</b><small>${esc(s.serverLabel || 'Instant API')}</small></div>
              </div>
              <div class="svc-foot-v2">
                <span class="badge-api-live">API LIVE</span>
                <button class="btn-apply-green">Apply →</button>
              </div>
            </div>
          `).join('') || '<p style="color:var(--mut)">Is category me koi API service nahi hai.</p>'}
        </div>
        <div class="api-promo-side">
          <div class="api-promo-check">✓</div>
          <b>Instant<br>API Services</b>
          <span class="api-promo-pill">100% Reliable</span>
          <div style="color:#facc15;font-size:13px;letter-spacing:2px">★★★★★</div>
        </div>
      </div>
    </section>

    <section class="sec-panel">
      <div class="sec-hdr manual">
        <span>🛠️ Manual & Staff Services (${manualList.length})</span>
        <small>👍 Easy Process • Quick Service</small>
      </div>
      <div class="manual-grid-v2">
        ${manualList.map((s, i) => {
          const col = CARD_COLORS[i % CARD_COLORS.length];
          return `
            <div class="manual-card-v2" style="--card-c:${col}" onclick="openServiceDetail('${s.id}')">
              <div class="svc-row-v2">
                <div class="svc-ico-v2" style="background:${col}18"><img src="${esc(s.icon)}" alt=""></div>
                <div><b>${esc(s.name)}</b><small>${esc(s.serverLabel || 'Tap for rate')}</small></div>
              </div>
              <div class="svc-foot-v2">
                <span class="tap-rate-lbl">Tap for rate</span>
                <button class="btn-apply-col">Apply →</button>
              </div>
            </div>
          `;
        }).join('') || '<p style="color:var(--mut)">Is category me koi Manual service nahi hai.</p>'}
      </div>
    </section>
  ` : ''}

  <section class="sec-panel">
    <div class="sec-hdr orders">
      <span>🕒 Recent Orders</span>
      <button class="vip-btn" style="padding:5px 12px;font-size:11.5px" onclick="view='orders';render()">View All Orders →</button>
    </div>
    <div style="padding:0">${ordersTable(myOrds.slice(0, 5))}</div>
  </section>`;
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
  return `<div class="card"><h3>Wallet Balance: ${rupee(me.wallet)}</h3><label>Add Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="margin-top:8px" onclick="startRazorpayPayment()">💳 Add Money</button></div>`;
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
  return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Type</th><th>Price</th><th>Status</th></tr>${list.map(o => `<tr><td><b>#${esc(o.id)}</b></td><td>${esc(o.sname)}</td><td>${o.isApi?'API':'Manual'}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td></tr>`).join('')}</table></div>` : '<p style="padding:14px;color:var(--mut)">No orders</p>';
}

window.addEventListener('DOMContentLoaded', init);
