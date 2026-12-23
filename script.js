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
  // ==== QUIZELLA API SERVICES (isApi: true, 3D Icon Box Section) ====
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
  // ==== QUIZELLA LIVE API SERVICES (Added from exact docs) ====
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
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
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
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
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
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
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
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true },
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
    { id: 'API1', name: 'Quizella API', endpoint: 'https://quizella.org', active: true, priority: 'Primary', balance: 0, costPerCall: 0 }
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

function ensureSeedServices() {
  if (!Array.isArray(D.services)) D.services = [];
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

  const seen = new Set();
  D.services = D.services.filter(s => {
    const key = norm(s.name);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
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
  if (!D.patches) D.patches = [];
  if (!D.complaints) D.complaints = [];
  if (!D.logs) D.logs = [];
  if (!D.categories || !D.categories.length) D.categories = DEFAULT_CATEGORIES.slice();
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();
  ensureEnterpriseState();
  if (me) me = D.users.find(u => u.id === me.id) || me;
}

async function syncRemote(push = false) {
  try {
    if (push) {
      const res = await fetch('/api/state', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseRev: D.rev || 0, data: D })
      });
      const j = await res.json();
      if (res.status === 409) { await syncRemote(false); toast('Data purana tha, refresh kar diya.'); return false; }
      if (!res.ok) return false;
      if (j.merged && j.data) adoptState(j.data, j.rev);
      else if (j.rev) D.rev = j.rev;
      return true;
    } else {
      const res = await fetch('/api/state', { cache: 'no-store' });
      const j = await res.json();
      rzpReady = !!j.rzpReady;
      quizellaReady = !!j.quizellaReady;
      if (j.data) adoptState(j.data, j.rev);
    }
  } catch (e) { return false; }
  return true;
}

function applyAllPatches() {
  const list = (D.patches || []).filter(p => p.enabled !== false);
  let cssOut = '', topHtml = '', botHtml = '';
  document.querySelectorAll('script[data-patch="1"]').forEach(el => el.remove());
  list.forEach(p => {
    if (p.type === 'css') cssOut += `\n/* ${p.name} */\n${p.code || ''}\n`;
    if (p.type === 'html') {
      if (p.placement === 'bottom') botHtml += (p.code || '') + '\n';
      else topHtml += (p.code || '') + '\n';
    }
  });
  const cs = $('#adminLiveCustomCss'); if (cs) cs.textContent = cssOut;
  const th = $('#patchTopHtml'); if (th) th.innerHTML = topHtml;
  const bh = $('#patchBottomHtml'); if (bh) bh.innerHTML = botHtml;
  list.filter(p => p.type === 'js').forEach(p => {
    if (!p.code || !p.code.trim()) return;
    const sc = document.createElement('script');
    sc.setAttribute('data-patch', '1');
    sc.textContent = `try{\n${p.code}\n}catch(e){console.error("Patch [${esc(p.name)}]:", e);}`;
    document.body.appendChild(sc);
  });
}

const nextId = (prefix, pad = 4) => {
  if (!D.seq) D.seq = {};
  const num = D.seq[prefix] || 1;
  D.seq[prefix] = num + 1;
  return prefix + String(num).padStart(pad, '0');
};

async function init() {
  await syncRemote(false);
  const sid = sessionStorage.getItem('pp_me');
  if (sid && Array.isArray(D.users)) me = D.users.find(u => u.id === sid) || null;
  render();
  checkPopup();
}

function checkPopup() {
  if (!me || !D.settings || !D.settings.popupActive || sessionStorage.getItem('pp_popup_seen')) return;
  $('#noticePopup').innerHTML = `
  <div class="overlay" onclick="if(event.target===this){sessionStorage.setItem('pp_popup_seen','1');$('#noticePopup').innerHTML=''}">
    <div class="modal-box" style="text-align:center">
      <div style="font-size:34px">📢</div>
      <h3 style="margin:6px 0">${esc(D.settings.popupTitle || 'Notice')}</h3>
      <p style="color:var(--mut);margin-bottom:14px">${esc(D.settings.popupMsg || '')}</p>
      <button class="btn g" style="width:100%" onclick="sessionStorage.setItem('pp_popup_seen','1');$('#noticePopup').innerHTML=''">OK, Samajh Gaya</button>
    </div>
  </div>`;
}

window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me) openSearchModal(); }
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') { secretModal = true; render(); }
  if (e.key === 'Escape') {
    const sm = $('#searchModal'); if (sm) sm.innerHTML = '';
    const am = $('#appModal'); if (am) am.innerHTML = '';
  }
});

function openSearchModal() {
  const list = D.services.filter(s => s.on && !s.archived);
  $('#searchModal').innerHTML = `
  <div class="overlay" onclick="if(event.target===this)$('#searchModal').innerHTML=''">
    <div class="modal-box">
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input id="sm_q" placeholder="Service search karein..." oninput="filterSearchModal(this.value)">
        <button class="btn s r" onclick="$('#searchModal').innerHTML=''">✕</button>
      </div>
      <div id="sm_list" style="max-height:55vh;overflow-y:auto">
        ${list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:${s.isApi?'#0284c7':'#16a34a'};font-weight:800">${s.isApi?'API ⚡':'Open →'}</span></div>`).join('')}
      </div>
    </div>
  </div>`;
  setTimeout(() => { const el = $('#sm_q'); if (el) el.focus(); }, 40);
}
function filterSearchModal(q) {
  const k = (q || '').toLowerCase().trim();
  const list = D.services.filter(s => s.on && !s.archived && s.name.toLowerCase().includes(k));
  const box = $('#sm_list');
  if (box) box.innerHTML = list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:${s.isApi?'#0284c7':'#16a34a'};font-weight:800">${s.isApi?'API ⚡':'Open →'}</span></div>`).join('') || '<p style="padding:12px;color:var(--mut);text-align:center">Koi service nahi mili</p>';
}

const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));

function render() {
  const root = $('#root');
  if (!root) return;
  try {
    root.innerHTML = me ? shell(getViewContent()) : authView();
    applyAllPatches();
  } catch (err) {
    console.error('Render crash:', err);
    root.innerHTML = `<div class="card" style="max-width:520px;margin:40px auto;text-align:center"><h3>⚠️ Portal Load Issue</h3><p style="color:var(--mut);margin:8px 0 14px">${esc(err && err.message ? err.message : 'Unexpected UI error')}</p><button class="btn g" onclick="location.reload()">Reload</button></div>`;
  }
}

function authView() {
  const S = D.settings || {};
  const pills = (S.loginPills || '⚡ Instant Download\n💰 Lowest Price\n🛡️ 100% Secure\n↩ Fail par Auto Refund').split('\n').filter(Boolean);
  const waHref = S.waLink ? esc(S.waLink) : 'https://whatsapp.com';
  const tgHref = S.tgChatId && String(S.tgChatId).startsWith('http') ? esc(S.tgChatId) : 'https://t.me';
  const hostLabel = window.location.hostname || 'radha-tl7d.onrender.com';

  return `
  <div class="auth-wrap">
    <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
    <div class="auth-topbar"><div>🛡️ ${esc(S.title || 'PDF PRINT PORTAL')}</div><button class="auth-home-pill" onclick="location.reload()">🏠 Home</button></div>
    <div class="auth-center">
      <div class="login-card-3d">
        <div class="stage-left">
          <div style="text-align:center">
            <div class="brand-badge-3d">${S.logoUrl ? `<img src="${esc(S.logoUrl)}" alt="Logo">` : 'FAST<br>PRINT'}</div>
            <div class="hero-tag">${esc(S.loginTag || 'INDIA - NO 1 PRINT PORTAL')}</div>
            <div style="opacity:.88;font-size:13px">${esc(S.loginWelcome || 'Welcome back to')}</div>
            <h1 style="font-size:24px;margin:4px 0 6px">${esc(S.title || 'PDF PRINT PORTAL')}</h1>
            <p style="opacity:.9;font-size:12.5px">${esc(S.sub || '')}</p>
          </div>
          <div>${pills.map(p => `<div class="feature-pill">${esc(p)}</div>`).join('')}</div>
          <div class="stats-3d-row">
            <div class="stats-3d-box"><b>${D.users.filter(u => u.role === 'customer').length}+</b><small>Members</small></div>
            <div class="stats-3d-box"><b>${D.orders.length}+</b><small>Orders</small></div>
            <div class="stats-3d-box"><b>24×7</b><small>Support</small></div>
          </div>
        </div>
        <div class="stage-right">
          <div style="text-align:center"><h2 style="margin-bottom:2px">${esc(S.loginHeading || '👤 Member Login')}</h2><p style="color:#64748b;font-size:12px">${esc(S.loginSub || 'Apne account me Login karein')}</p></div>
          <div class="warn-note-3d"><b>⚠️ Zaroori Soochna:</b> Password bhool gaye to Admin / Support Desk se sampark karein. Reject hone par paisa wallet me auto-refund hota hai.</div>
          <div class="sub-tabs">
            <button class="${activeTab === 'in' ? 'on' : ''}" onclick="activeTab='in';render()">➔ Login</button>
            <button class="${activeTab === 'up' ? 'on' : ''}" onclick="activeTab='up';render()">+ Naya Account</button>
          </div>
          ${activeTab === 'in' ? `
            <label>Mobile / Username</label><input id="u_name" placeholder="Mobile Number ya Username">
            <label>Password</label><input id="u_pass" type="password" placeholder="Password" onkeydown="if(event.key==='Enter')custLogin()">
            <div class="captcha-3d-box"><div class="captcha-math-3d">${cap.a} + ${cap.b} = ?</div><input id="u_cap" inputmode="numeric" placeholder="Answer"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
            <button class="btn-3d-primary" onclick="custLogin()">➔ Login Karein</button>
          ` : `
            <label>Full Name</label><input id="reg_n" placeholder="Poora Naam">
            <label>Mobile (10 Digit)</label><input id="reg_m" inputmode="numeric" placeholder="Mobile Number">
            <label>Username</label><input id="reg_u" placeholder="Unique username">
            <label>Password (min 8)</label><input id="reg_p" type="password" placeholder="Password">
            <div class="captcha-3d-box"><div class="captcha-math-3d">${cap.a} + ${cap.b} = ?</div><input id="u_cap" inputmode="numeric" placeholder="Answer"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
            <button class="btn-3d-primary" style="background:linear-gradient(135deg,#16a34a,#15803d);box-shadow:0 5px 0 #166534" onclick="custReg()">+ Naya Account Banayein</button>
          `}
          <div class="social-stack-3d">
            <a class="wa-btn-3d" href="${waHref}" target="_blank" rel="noopener">💬 WhatsApp Channel Join Karein</a>
            <a class="tg-btn-3d" href="${tgHref}" target="_blank" rel="noopener">✈️ Telegram Bot — Official Portal Bot</a>
          </div>
          <div class="portal-link-card-3d"><small>🌐 Aapka Official Portal Link</small><b>${esc(hostLabel)}</b><small>Bookmark karke rakhein — Fast & Secure</small></div>
          <div style="text-align:center;margin-top:4px"><a onclick="secretModal=true;render()" style="font-size:11px;color:#64748b">⚡ System Gateway</a></div>
        </div>
      </div>
    </div>
  </div>
  ${secretDeskView()}`;
}

function secretDeskView() {
  if (!secretModal) return '';
  return `<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}">
    <div class="modal-box" style="max-width:380px">
      <h3 style="text-align:center;margin-bottom:10px">🔐 Master Terminal</h3>
      <div class="sub-tabs">
        <button class="${secretRole === 'operator' ? 'on' : ''}" onclick="secretRole='operator';render()">Staff</button>
        <button class="${secretRole === 'admin' ? 'on' : ''}" onclick="secretRole='admin';render()">Super Admin</button>
      </div>
      <label>USERNAME</label><input id="sec_u" value="${secretRole === 'admin' ? 'admin' : ''}">
      <label>PASSWORD</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()">
      <button class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Login Master Desk</button>
    </div>
  </div>`;
}

async function custLogin() {
  if (+$('#u_cap').value !== cap.a + cap.b) { newCap(); render(); return toast('Captcha galat hai'); }
  await syncRemote(false);
  const u = $('#u_name').value.trim(), h = await hash($('#u_pass').value);
  const user = D.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
  if (!user) return toast('Galat username ya password');
  if (user.locked) return toast('Account locked hai');
  user.loginCount = (user.loginCount || 0) + 1; user.lastLogin = now();
  await syncRemote(true);
  me = D.users.find(x => x.id === user.id) || user; sessionStorage.setItem('pp_me', me.id); view = 'dash'; render(); checkPopup();
}
async function custReg() {
  if (+$('#u_cap').value !== cap.a + cap.b) { newCap(); render(); return toast('Captcha galat hai'); }
  await syncRemote(false);
  const n = $('#reg_n').value.trim(), m = $('#reg_m').value.trim(), u = $('#reg_u').value.trim(), p = $('#reg_p').value;
  if (!n || !m || !u || p.length < 8) return toast('Sabhi field bharein (password min 8)');
  if (D.users.some(x => x.u === u || x.mobile === m)) return toast('Mobile/Username pehle se registered hai');
  const nc = { id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer', hash: await hash(p), wallet: 0, kycStatus: 'Pending', loginCount: 1, lastLogin: now(), created: now() };
  D.users.push(nc); logActivity('New customer registered: ' + nc.u); await syncRemote(true);
  sendDirectAlert('users', `👤 <b>Naya Customer</b>\nName: ${esc(n)}\nUser: ${esc(u)} (${nc.id})\nMobile: ${esc(m)}`);
  activeTab = 'in'; toast('Account ban gaya! Login karein: ' + nc.id); render();
}
async function secretLogin() {
  await syncRemote(false);
  const u = $('#sec_u').value.trim(), h = await hash($('#sec_p').value);
  const tr = secretRole === 'operator' ? 'staff' : 'admin';
  const user = D.users.find(x => x.role === tr && x.u === u && x.hash === h);
  if (!user) return toast('Galat Username ya Password');
  user.loginCount = (user.loginCount || 0) + 1; user.lastLogin = now();
  await syncRemote(true);
  me = D.users.find(x => x.id === user.id) || user; sessionStorage.setItem('pp_me', me.id); secretModal = false; view = 'dash'; render();
}
function logout() { me = null; sessionStorage.removeItem('pp_me'); sessionStorage.removeItem('pp_popup_seen'); newCap(); render(); }

function shell(body) {
  const isAdmin = me.role === 'admin', isCust = me.role === 'customer', S = D.settings || {};
  const isDark = localStorage.getItem('pp_theme') === 'dark';
  const panCount = D.services.filter(s => !s.archived && s.cat === 'pan').length;
  const allCount = D.services.filter(s => !s.archived).length;
  const apiCount = D.services.filter(s => !s.archived && s.isApi).length;
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="portal-top-strip">
    <nav class="jkhm">
      <button class="jkhm-b" style="--c1:#0f172a;--c2:#312e81" onclick="const x=D.services.find(s=>s.id==='SRV0009');if(x)openServiceDetail(x.id)">⚡ LL Exam VIP</button>
      <button class="jkhm-b" style="--c1:#f97316;--c2:#ea580c" onclick="activeHub='voter';hubOpen=true;view='dash';render()">Voter</button>
      <button class="jkhm-b" style="--c1:#0891b2;--c2:#0e7490" onclick="activeHub='vehicle';hubOpen=true;view='dash';render()">Vehical</button>
      <button class="jkhm-b" style="--c1:#2563eb;--c2:#1d4ed8" onclick="activeHub='pan';hubOpen=true;view='dash';render()">PAN Card</button>
      <button class="jkhm-b" style="--c1:#16a34a;--c2:#15803d" onclick="activeHub='farmer';hubOpen=true;view='dash';render()">Farmer</button>
    </nav>
    <div class="head-right">
      ${isCust ? `<span class="wal-pill" onclick="view='wallet';render()">💳 ${rupee(me.wallet)}</span>` : ''}
      <button class="btn s dark" onclick="toggleTheme()">${isDark ? '☀️ Light' : '🌙 Dark'}</button>
      <div class="user-head-tag">👤 ${esc(me.name)} (${esc(me.id)})</div>
    </div>
  </div>
  <div class="main-layout">
    <aside class="left-bar">
      <div class="sb-row"><button class="sb-dash" onclick="view='dash';activeHub='all';hubOpen=true;render()">⊞ Dashboard</button></div>
      ${isCust ? `<div class="sb-wal" onclick="view='wallet';render()"><div><small style="opacity:.8">Balance</small><br><b style="font-size:16px">${rupee(me.wallet)}</b></div><span class="btn s" style="background:#fff;color:#059669">+ Add</span></div>` : ''}
      <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard <span class="side-mini-badge g">${allCount}</span></a>
      <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders Queue</a>
      ${isCust ? `<a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet / Add Money</a>` : ''}

      ${!isAdmin ? `
        <div class="sb-hdr">VIP PREMIUM</div>
        <a class="side-menu-link" onclick="const x=D.services.find(s=>s.id==='SRV0009');if(x)openServiceDetail(x.id)" style="background:#0f172a;color:#facc15;border-left-color:#facc15">⚡ LL Exam Advance <span class="side-mini-badge p">VIP</span></a>
        <div class="sb-hdr">API INSTANT SERVICES</div>
        <a class="side-menu-link" onclick="activeHub='all';hubOpen=true;view='dash';render()" style="border-left-color:#0ea5e9">⚡ All API Services <span class="side-mini-badge">${apiCount}</span></a>
        <div class="sb-hdr">PAN CARD SERVICES</div>
        <a class="side-menu-link" onclick="activeHub='pan';hubOpen=true;view='dash';render()" style="border-left-color:#2563eb">💳 All PAN Services <span class="side-mini-badge">${panCount}</span></a>
        ${D.services.filter(s => !s.archived && s.cat === 'pan').map(s => `<a class="side-menu-link" onclick="openServiceDetail('${s.id}')" style="font-size:12px;padding-left:16px">• ${esc(s.name)}</a>`).join('')}
      ` : ''}

      ${isAdmin ? `
        <div class="sb-hdr">MASTER CONTROL</div>
        <a class="side-menu-link ${view==='manage_services'?'on':''}" onclick="view='manage_services';render()">⚙️ Services & Layout Builder</a>
        <a class="side-menu-link ${view==='categories'?'on':''}" onclick="view='categories';render()">🗂️ Categories & Subcat</a>
        <a class="side-menu-link ${view==='staff'?'on':''}" onclick="view='staff';render()">🪪 Staff & Permissions</a>
        <a class="side-menu-link ${view==='payments'?'on':''}" onclick="view='payments';render()">💰 UTR Verification (${D.pays.filter(p=>p.status==='Pending').length})</a>
        <a class="side-menu-link ${view==='portal_settings'?'on':''}" onclick="view='portal_settings';render()">💳 Portal & Payment</a>
        <a class="side-menu-link ${view==='notice_settings'?'on':''}" onclick="view='notice_settings';render()">📢 Ticker & Popup</a>
        <a class="side-menu-link ${view==='alerts_settings'?'on':''}" onclick="view='alerts_settings';render()">🔔 Alerts (Direct Bot)</a>
        <a class="side-menu-link ${view==='patches'?'on':''}" onclick="view='patches';render()">💻 Live Code (${(D.patches||[]).length})</a>
        <a class="side-menu-link ${view==='reports'?'on':''}" onclick="view='reports';render()">📊 Reports & Backup</a>
        <a class="side-menu-link ${view==='logs'?'on':''}" onclick="view='logs';render()">🧾 Activity Logs</a>
        <div class="sb-hdr">ENTERPRISE SUITE</div>
        ${ADMIN_TABS.map(t => `<a class="side-menu-link ${view===t.id?'on':''}" onclick="view='${t.id}';render()">${t.label}</a>`).join('')}
      ` : ''}
      <a class="side-menu-link ${view==='complaints'?'on':''}" onclick="view='complaints';render()">🎧 Complaints (${D.complaints.filter(c=>c.status==='Open').length})</a>
      <a class="side-menu-link ${view==='profile'?'on':''}" onclick="view='profile';render()">🔑 Profile / Password</a>
      <a class="side-menu-link" onclick="logout()" style="color:#f87171;margin-top:10px">🚪 Logout</a>
    </aside>
    <main class="content-area">${body}</main>
  </div>`;
}

const ADMIN_ONLY_VIEWS = ['manage_services', 'categories', 'staff', 'users_track', 'payments', 'portal_settings', 'notice_settings', 'alerts_settings', 'patches', 'reports', 'logs', ...ADMIN_TABS.map(t => t.id)];

function getViewContent() {
  if (ADMIN_ONLY_VIEWS.includes(view) && me.role !== 'admin') return dashView();
  if (me.role === 'admin' && ADMIN_TABS.some(t => t.id === view)) return renderEnterpriseView(view);
  switch (view) {
    case 'dash': return dashView();
    case 'orders': return ordersView();
    case 'service_detail': return serviceDetailView();
    case 'wallet': return walletView();
    case 'manage_services': return manageServicesView();
    case 'categories': return categoriesView();
    case 'staff': return staffView();
    case 'payments': return paymentsView();
    case 'portal_settings': return portalSettingsView();
    case 'notice_settings': return noticeSettingsView();
    case 'alerts_settings': return alertsSettingsView();
    case 'patches': return patchesView();
    case 'reports': return reportsView();
    case 'logs': return logsView();
    case 'complaints': return complaintsView();
    case 'profile': return profileView();
    default: return dashView();
  }
}

function alertsSettingsView() {
  const S = D.settings || {};
  const cfg = S.alertCfg || { orders: true, payments: true, users: true, status: true };
  const connected = !!(S.tgBotToken && S.tgChatId);
  return `
  <div class="card" style="border-color:#2563eb">
    <div class="hub-panel-head" style="margin-bottom:10px">
      <h3>🔔 Direct Telegram / WhatsApp / SMS Alerts</h3>
      <span class="tag ${connected ? 'ON' : 'OFF'}">${connected ? 'Bot Connected' : 'Not Connected'}</span>
    </div>
    <label>Telegram Bot Token (BotFather)</label>
    <input id="a_tok" value="${esc(S.tgBotToken || '')}" placeholder="123456:ABC-DEF...">
    <label>Telegram Chat ID</label>
    <input id="a_cid" value="${esc(S.tgChatId || '')}" placeholder="-1001234567890 ya user chat id">
    <div class="two">
      <div><label>WhatsApp Webhook URL (Optional)</label><input id="a_wa" value="${esc(S.waWebhookUrl || '')}" placeholder="https://..."></div>
      <div><label>SMS Webhook URL (Optional)</label><input id="a_sms" value="${esc(S.smsWebhookUrl || '')}" placeholder="https://..."></div>
    </div>
    <div style="display:flex;gap:14px;flex-wrap:wrap;margin:12px 0">
      <label><input type="checkbox" id="ac_ord" ${cfg.orders ? 'checked' : ''} style="width:auto"> New Order</label>
      <label><input type="checkbox" id="ac_pay" ${cfg.payments ? 'checked' : ''} style="width:auto"> UTR / Payment</label>
      <label><input type="checkbox" id="ac_usr" ${cfg.users ? 'checked' : ''} style="width:auto"> New User</label>
      <label><input type="checkbox" id="ac_st" ${cfg.status ? 'checked' : ''} style="width:auto"> Order Status</label>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn g" onclick="saveDirectAlerts(false)">💾 Save Bot Settings</button>
      <button class="btn" onclick="saveDirectAlerts(true)">✈ Save & Send Test Alert</button>
    </div>
  </div>`;
}

async function saveDirectAlerts(sendTest) {
  await syncRemote(false);
  D.settings.tgBotToken = $('#a_tok').value.trim();
  D.settings.tgChatId = $('#a_cid').value.trim();
  D.settings.waWebhookUrl = $('#a_wa').value.trim();
  D.settings.smsWebhookUrl = $('#a_sms').value.trim();
  D.settings.alertCfg = { orders: !!$('#ac_ord').checked, payments: !!$('#ac_pay').checked, users: !!$('#ac_usr').checked, status: !!$('#ac_st').checked };
  recordAudit('Alerts', 'Updated direct Telegram/webhook config');
  await syncRemote(true);
  if (sendTest) {
    const res = await sendDirectAlert(null, `✅ <b>Test Alert</b>\n${esc(D.settings.title || 'Portal')} direct bot connected!`);
    toast(res.ok ? 'Test alert sent!' : (res.reason || 'Alert failed — token/chat ID check karein'));
  } else toast('Alerts saved');
  render();
}

function visibleServices() {
  const isAdmin = me.role === 'admin', isStaff = me.role === 'staff';
  return D.services.filter(s => {
    if (s.archived) return false;
    if (!isAdmin && s.on === false) return false;
    if (isStaff && (s.visStaff === false || (!(me.services||[]).includes('ALL') && !(me.services||[]).includes(s.id)))) return false;
    if (me.role === 'customer' && s.visCust === false) return false;
    if (searchKw && !s.name.toLowerCase().includes(searchKw.toLowerCase())) return false;
    return true;
  }).sort((a, b) => (a.sortOrder || 100) - (b.sortOrder || 100));
}

function dashView() {
  const isAdmin = me.role === 'admin';
  const allVis = visibleServices();
  const vipService = allVis.find(s => s.id === 'SRV0009');
  const apiServices = allVis.filter(s => !!s.isApi && s.id !== (vipService && vipService.id));
  const manualServices = allVis.filter(s => !s.isApi && s.id !== (vipService && vipService.id));
  const hubServices = activeHub === 'all' ? allVis : allVis.filter(s => (s.cat || '').toLowerCase() === activeHub);
  const currentHubObj = HUB_TILES.find(x => x.id === activeHub) || HUB_TILES[0];
  const hubTitle = currentHubObj.label.replace(/\s+services$/i, '');

  if (isAdmin) {
    return `${dashStats()}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
      <button class="btn" onclick="view='manage_services';render()">⚙️ Services & Layout</button>
      <button class="btn" style="background:#4f46e5" onclick="view='control_center';render()">🎛️ Control Center</button>
      <button class="btn o" onclick="view='payments';render()">💰 UTR Queue</button>
      <button class="btn g" onclick="view='alerts_settings';render()">🔔 Alerts</button>
      <button class="btn dark" onclick="view='portal_settings';render()">✏️ Portal Settings</button>
    </div>
    <div class="card"><h3 style="margin-bottom:10px">⏳ Pending Orders</h3>${ordersTable(D.orders.filter(o => o.status === 'Pending'))}</div>
    <div class="card"><h3 style="margin-bottom:10px">💰 UTR Payments Waiting</h3>${D.pays.filter(p => p.status === 'Pending').map(p => `<div style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between"><span><b>₹${p.amt}</b> — ${esc(p.uname)} (${esc(p.utr)})</span><button class="btn s g" onclick="verifyPay('${p.id}',1)">Approve</button></div>`).join('') || '<p style="color:var(--mut)">Koi payment pending nahi</p>'}</div>`;
  }

  return `${dashStats()}
  ${vipService ? `
    <div class="card" style="background:linear-gradient(135deg,#090d24 0%,#1e1b4b 55%,#312e81 100%);color:#fff;border:2px solid #facc15;box-shadow:0 14px 34px rgba(15,23,42,.35);cursor:pointer" onclick="openServiceDetail('${vipService.id}')">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="api-3d-icon-box" style="background:linear-gradient(145deg,#ca8a04,#facc15)"><img src="${esc(vipService.icon)}" alt="LL Exam"></div>
          <div>
            <span class="tag" style="background:#facc15;color:#0f172a;border-color:#facc15">👑 TOP PREMIUM SERVICE</span>
            <h3 style="margin-top:5px">${esc(vipService.name)} — ${rupee(finalPrice(vipService))}</h3>
            <small style="opacity:.88">${esc(vipService.desc || '')}</small>
          </div>
        </div>
        <button class="btn" style="background:#facc15;color:#0f172a">⚡ Open VIP Desk →</button>
      </div>
    </div>
  ` : ''}
  <div class="jkt-row"><div class="jkt-lab">🔍 SEARCH</div><div class="jss-box" onclick="openSearchModal()"><span>Yahan service ka naam dhoondhein...</span><kbd>Ctrl K</kbd></div></div>
  <div class="hub-3d-grid">${HUB_TILES.map(t => `<button class="hub-3d-tile ${t.tone} ${activeHub===t.id?'on':''}" onclick="activeHub='${t.id}';hubOpen=true;render()"><span class="hub-3d-ico"><img src="${t.icon}" alt="${esc(t.label)}"></span><span class="hub-3d-lbl">${esc(t.label)}</span></button>`).join('')}</div>
  ${hubOpen ? `<div class="card hub-panel-card"><div class="hub-panel-head"><div><span class="tag CODE-TAG">CATEGORY FILTER</span><h3 style="display:inline-block;margin-left:8px">${esc(hubTitle)} (${hubServices.length})</h3></div><button class="btn s dark" onclick="hubOpen=false;render()">Hide Hub Box</button></div><div class="hub-sub-row">${hubServices.map(s => `<button class="hub-sub-chip" onclick="openServiceDetail('${s.id}')"><span>${esc(s.name)}</span><small>${s.isApi?'⚡ API':'🛠️ Staff'}</small></button>`).join('') || '<span style="color:var(--mut)">Is hub me koi service nahi hai</span>'}</div></div>` : ''}

  <div class="api-section-wrap">
    <div class="hub-panel-head" style="margin-bottom:14px">
      <div>
        <span class="api-badge-glow">⚡ 3D API SERVER</span>
        <h3 style="display:inline-block;margin-left:8px">Instant API Services (${apiServices.length})</h3>
      </div>
      <small style="color:var(--mut)">Fail hone par turant auto-refund</small>
    </div>
    <div class="gdsd-grid" style="margin-bottom:0">
      ${apiServices.map(s => `
        <div class="api-card-3d" onclick="openServiceDetail('${s.id}')">
          <div class="gdsd-row">
            <div class="api-3d-icon-box">${s.icon && (s.icon.startsWith('http') || s.icon.startsWith('data:')) ? `<img src="${s.icon}">` : `<span style="font-size:24px">${esc(s.icon || '⚡')}</span>`}</div>
            <div>
              <b style="font-size:13.5px">${esc(s.name)}</b><br>
              <small style="color:var(--mut)">${esc(s.serverLabel || 'Instant Auto API')}</small>
            </div>
          </div>
          <div class="gdsd-foot">
            <span class="api-badge-glow">${esc(s.badge || 'API LIVE')}</span>
            <span class="btn s" style="background:linear-gradient(135deg,#2563eb,#4f46e5)">Apply →</span>
          </div>
        </div>
      `).join('') || '<p style="color:var(--mut)">Koi API service active nahi hai.</p>'}
    </div>
  </div>

  <div class="card">
    <div class="hub-panel-head" style="margin-bottom:12px"><h3>🛠️ Manual & Staff Services (${manualServices.length})</h3><small style="color:var(--mut)">Admin / Staff team dwara fast processing</small></div>
    <div class="gdsd-grid" style="margin-bottom:0">${manualServices.map((s, idx) => { const col = CARD_COLORS[idx % CARD_COLORS.length]; return `<div class="gdsd-card" style="--card-c:${col}" onclick="openServiceDetail('${s.id}')"><div class="gdsd-row"><div class="gdsd-ico">${s.icon && (s.icon.startsWith('http') || s.icon.startsWith('data:')) ? `<img src="${s.icon}">` : esc(s.icon || '📄')}</div><div><b style="font-size:13.5px">${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.serverLabel || s.deliveryTime || 'Tap for rate')}</small></div></div><div class="gdsd-foot"><span style="color:${col};font-size:11.5px;font-weight:800">Tap to view rate</span><span class="btn s" style="background:${col}">Apply →</span></div></div>`; }).join('')}</div>
  </div>
  <div class="card"><h3 style="margin-bottom:10px">Recent Orders</h3>${ordersTable(myOrders().slice(0, 6))}</div>`;
}

function dashStats() {
  const o = myOrders(), cnt = s => o.filter(x => x.status === s).length, today = new Date().toLocaleDateString('en-IN');
  if (me.role === 'customer') return `<div class="stat-grid"><div class="stat ok"><small>Wallet Balance</small><b>${rupee(me.wallet)}</b></div><div class="stat inf"><small>Total Orders</small><b>${o.length}</b></div><div class="stat warn"><small>Pending</small><b>${cnt('Pending')}</b></div><div class="stat ok"><small>Completed</small><b>${cnt('Completed')}</b></div></div>`;
  const rev = D.orders.filter(x => x.status === 'Completed').reduce((a, x) => a + Number(x.price || 0), 0);
  const totalBal = D.users.filter(u => u.role === 'customer').reduce((a, u) => a + Number(u.wallet || 0), 0);
  return `<div class="stat-grid"><div class="stat ok"><small>Revenue</small><b>${rupee(rev)}</b></div><div class="stat inf"><small>Orders Today</small><b>${D.orders.filter(x => String(x.t).startsWith(today)).length}</b></div><div class="stat warn"><small>Pending Orders</small><b>${cnt('Pending')}</b></div><div class="stat inf"><small>Customers</small><b>${D.users.filter(u => u.role === 'customer').length}</b></div><div class="stat warn"><small>Payments Pending</small><b>${D.pays.filter(p => p.status === 'Pending').length}</b></div><div class="stat bad"><small>Open Complaints</small><b>${D.complaints.filter(c => c.status === 'Open').length}</b></div><div class="stat ok"><small>Total Wallets</small><b>${rupee(totalBal)}</b></div></div>`;
}

const myOrders = () => me.role === 'admin' ? D.orders : me.role === 'staff' ? ((me.services||[]).includes('ALL') ? D.orders : D.orders.filter(o => (me.services||[]).includes(o.sid))) : D.orders.filter(o => o.uid === me.id);
function openServiceDetail(id) { selectedService = D.services.find(x => x.id === id); if (me && me.role === 'admin') { openSvcEditor(id); return; } view = 'service_detail'; render(); }

function downloadBase64Pdf(base64Str, filename = 'document.pdf') {
  if (!base64Str) return toast('PDF available nahi hai');
  const clean = String(base64Str).replace(/^data:application\/pdf;base64,/, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function serviceDetailView() {
  const s = selectedService;
  if (!s) return '<div class="card">Service nahi mili</div>';

  const fp = finalPrice(s);
  const low = Number(me.wallet || 0) < fp;
  const fields = s.fields || [];
  const catSiblings = D.services.filter(x => x.on !== false && !x.archived && x.cat === s.cat);
  const recentOrders = (D.orders || []).filter(o => o.uid === me.id && o.sid === s.id).slice(0, 8);
  const isUpperField = lbl => /number|pan|uan|aadhaar|vehicle|rc|dl|epic|otp|code/i.test(String(lbl || ''));

  const fieldHtml = (f, i) => {
    const labelText = esc(f.label);
    const star = f.req ? '<span class="req-star">*</span>' : '';
    let control = '';
    if (f.type === 'dropdown') {
      const opts = (f.opts || '').split(',').map(o => o.trim()).filter(Boolean);
      control = `<select id="sf_${i}" class="sd-fill-select">${opts.map(o => {
        const val = o.startsWith('--') ? '' : o;
        return `<option value="${esc(val)}">${esc(o)}</option>`;
      }).join('')}</select>`;
    } else if (f.type === 'file') {
      control = `<input id="sf_${i}" class="sd-fill-input" type="file" accept=".jpg,.jpeg,.png,.gif,.pdf">`;
    } else {
      const upperClass = isUpperField(f.label) ? 'uppercase' : '';
      control = `<input id="sf_${i}" class="sd-fill-input ${upperClass}" type="${f.type || 'text'}" placeholder="${esc(f.placeholder || '')}">`;
    }
    const hint = f.placeholder ? `<div class="sd-hint">Example: ${esc(f.placeholder)}</div>` : '';
    return `<div class="sd-field"><label>${labelText} ${star}</label>${control}${hint}</div>`;
  };

  const hasRateBox = fields.length % 2 === 1;
  const pairedFields = fields.map((f, i) => fieldHtml(f, i));
  if (hasRateBox) {
    pairedFields.push(`
      <div class="sd-field">
        <label>&nbsp;</label>
        <div class="sd-rate-box">
          <div><b>ⓘ Rate:</b> ${rupee(fp)} per ${s.isApi ? 'API Request' : 'Order'}</div>
          <div><b>Balance:</b> ${rupee(me.wallet)}</div>
        </div>
      </div>
    `);
  }

  const features = (s.features && s.features.length) ? s.features : [
    s.isApi ? 'Instant API response & auto-refund on failure' : 'Fast processing by portal team',
    `Delivery time: ${s.deliveryTime || 'Instant'}`,
    '1-click download from Recent Downloads history',
    'Wallet balance protected against failed requests'
  ];

  const steps = (s.instructions && s.instructions.length) ? s.instructions : [
    'Required details fill box me darj karein.',
    'Optional options (agar hon) chunein.',
    'Generate / Submit par click karein — wallet se charge katega.',
    'Result / PDF history se download karein.'
  ];

  const noteText = s.note || (fields.some(x => !x.req)
    ? '⚠️ Required fields zaroori hain; optional fields zaroorat ke hisaab se bharein.'
    : '⚠️ Sahi details fill karein; fail hone par paisa wallet me auto-refund hoga.');

  return `
  ${catSiblings.length > 1 ? `
    <div class="hub-sub-row" style="margin-bottom:12px">
      ${catSiblings.map(x => `<button class="hub-sub-chip ${x.id === s.id ? 'on' : ''}" onclick="openServiceDetail('${x.id}')"><span>${esc(x.name)}</span></button>`).join('')}
    </div>
  ` : ''}

  <div class="sd-layout">
    <div class="sd-panel">
      <div class="sd-hdr plum">
        <span>📄 ${esc(s.name)}</span>
        <button class="sd-back-btn" onclick="view='dash';render()">← Back</button>
      </div>
      <div class="sd-body">
        <div class="sd-form-grid">${pairedFields.join('')}</div>

        ${!hasRateBox ? `
          <div class="sd-rate-box" style="margin-top:16px">
            <div><b>ⓘ Rate:</b> ${rupee(fp)} per ${s.isApi ? 'API Request' : 'Order'}</div>
            <div><b>Balance:</b> ${rupee(me.wallet)}</div>
          </div>
        ` : ''}

        <div class="sd-action-bar">
          <div class="sd-price-cell">${rupee(fp)}</div>
          <button class="sd-submit-cell" onclick="submitOrder('${s.id}')" ${low ? 'disabled' : ''}>
            ${s.isApi ? '⚡ Generate / Run API' : '✈ Submit Order'}
          </button>
        </div>

        <div class="sd-recent-title">🕒 Recent Downloads</div>
        <div class="tw">
          <table class="sd-table">
            <thead>
              <tr><th>#</th><th>Details</th><th>Status</th><th>Date</th><th>₹</th><th>Action</th></tr>
            </thead>
            <tbody>
              ${recentOrders.length ? recentOrders.map((o, idx) => {
                const firstVal = Object.values(o.formData || {}).find(v => typeof v === 'string' && !v.startsWith('data:')) || o.id;
                const pdfB64 = o.apiResult && (o.apiResult.pdf_base64 || (o.apiResult.data && o.apiResult.data.pdf_base64));
                const fname = (o.apiResult && o.apiResult.filename) || `${o.id}.pdf`;
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><b>${esc(String(firstVal).slice(0, 22))}</b></td>
                    <td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td>
                    <td><small>${esc(o.t || '')}</small></td>
                    <td>${rupee(o.price)}</td>
                    <td>${pdfB64 ? `<button class="sd-dl-btn" onclick="downloadBase64Pdf('${esc(pdfB64)}','${esc(fname)}')">⬇</button>` : '-'}</td>
                  </tr>
                `;
              }).join('') : '<tr><td colspan="6" style="text-align:center;color:var(--mut)">Is service ka koi recent record nahi hai</td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="sd-panel">
      <div class="sd-hdr teal"><span>ⓘ About This Service</span></div>
      <div class="sd-body">
        <div class="sd-sec-title">✔ Features:</div>
        <ul class="sd-list">${features.map(x => `<li>✅ ${esc(x)}</li>`).join('')}</ul>

        <div class="sd-sec-title">⚙ How It Works:</div>
        <ol class="sd-steps">${steps.map(x => `<li>${esc(x)}</li>`).join('')}</ol>

        <div class="sd-warn-box">${esc(noteText)}</div>
      </div>
    </div>
  </div>`;
}

async function submitOrder(id) {
  await syncRemote(false); const s = D.services.find(x => x.id === id); if (!s || s.on === false || s.archived) return toast('Unavailable');
  const fp = finalPrice(s); if (me.wallet < fp) return toast('Balance kam hai');
  const formData = {};
  const apiPayload = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (f.req && (f.type === 'file' ? !el.files[0] : !el.value.trim())) return toast(f.label + ' zaroori hai');
    const val = f.type === 'file' && el.files[0]
      ? await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(el.files[0]); })
      : (el.value || '').trim();
    formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }

  me.wallet -= fp; const ordId = nextId('ORD', 6);
  const newOrder = { id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price: fp, commission: Number(s.commission || 0), formData, isApi: !!s.isApi, provider: s.provider || 'manual', status: 'Pending', assignedTo: '', t: now() };

  if (s.isApi && s.apiEndpoint) {
    try {
      const apiRes = await fetch('/api/quizella-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: s.apiEndpoint, payload: apiPayload })
      });
      const aj = await apiRes.json();
      if (apiRes.ok && aj.ok) {
        newOrder.status = 'Completed';
        newOrder.apiResult = aj.data;
        toast('API Success! Order Completed: #' + ordId);
      } else {
        me.wallet += fp;
        newOrder.status = 'Rejected';
        newOrder.rejectReason = aj.error || 'API failed (auto-refunded)';
        toast('API fail hua — ₹' + fp + ' wallet me auto-refund ho gaya.');
      }
    } catch (err) {
      me.wallet += fp;
      newOrder.status = 'Rejected';
      newOrder.rejectReason = 'API connection error (auto-refunded)';
      toast('API error — ₹' + fp + ' wallet me auto-refund ho gaya.');
    }
  } else {
    toast('Order submitted: #' + ordId);
  }

  D.orders.unshift(newOrder);
  logActivity(`${s.isApi?'API':'Manual'} Order #${ordId} (${newOrder.status})`);
  if (!(await syncRemote(true))) { await syncRemote(false); render(); return toast('Save failed'); }
  sendDirectAlert('orders', `⚡ <b>New ${s.isApi?'API':'Manual'} Order #${ordId}</b>\n${esc(s.name)} — ₹${fp}\nStatus: ${newOrder.status}\nBy: ${esc(me.u)}`);
  view = 'orders'; render();
}

function openSvcEditor(id = null) {
  editingSvcId = id; const s = id ? D.services.find(x => x.id === id) : null;
  svcFormFields = s ? JSON.parse(JSON.stringify(s.fields || [])) : []; window.svcFormFields = svcFormFields; svcFormIconData = s ? (s.icon || '📄') : '📄';
  view = 'manage_services'; render();
  if (s) setTimeout(() => { $('#sf_name').value = s.name||''; $('#sf_price').value = s.price||0; $('#sf_cat').value = s.cat||'manual'; $('#sf_iurl').value = (s.icon&&s.icon.startsWith('http'))?s.icon:''; $('#sf_desc').value = s.desc||''; $('#sf_inst').value = (s.instructions||[]).join('\n'); $('#sf_isapi').checked = !!s.isApi; $('#sf_ep').value = s.apiEndpoint||''; renderSvcFormFields(); }, 30);
}
function manageServicesView() {
  const list = D.services.filter(s => showArchivedSvc ? !!s.archived : !s.archived);
  return `<div class="card"><h3>${editingSvcId?'✏️ Edit Service':'➕ Nayi Service'}</h3><div class="two"><div><label>Name *</label><input id="sf_name"></div><div><label>Price (₹)</label><input id="sf_price" type="number" value="0"></div><div><label>Category</label><select id="sf_cat">${(D.categories||[]).map(c=>`<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div><div><label>Icon URL</label><input id="sf_iurl"></div></div><div class="two" style="margin-top:6px"><div><label><input type="checkbox" id="sf_isapi" style="width:auto"> API Service (Auto Quizella Proxy)</label></div><div><label>API Endpoint (if API)</label><input id="sf_ep" placeholder="/api/v1/..."></div></div><label>Description</label><input id="sf_desc"><label>Instructions</label><textarea id="sf_inst" rows="2"></textarea><div id="svc_f_list" style="margin-top:8px"></div><button class="btn s" style="margin-top:6px" onclick="svcFormFields.push({label:'',param:'',type:'text',opts:'',placeholder:'',req:true});renderSvcFormFields()">+ Field</button><button class="btn g" style="margin-left:8px" onclick="saveServiceFull()">💾 Save Service</button></div>
  <div class="card"><h3>Services (${list.length})</h3><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Type</th><th>Price</th><th>Action</th></tr>${list.map(s=>`<tr><td>${s.id}</td><td>${esc(s.name)}</td><td><span class="tag ${s.isApi?'ON':''}">${s.isApi?'API':'Manual'}</span></td><td>${rupee(finalPrice(s))}</td><td><button class="btn s" onclick="openSvcEditor('${s.id}')">Edit</button> <button class="btn s r" onclick="deleteSvcSafe('${s.id}')">Delete</button></td></tr>`).join('')}</table></div></div>`;
}
function renderSvcFormFields() {
  window.svcFormFields = svcFormFields; const box = $('#svc_f_list'); if (!box) return;
  box.innerHTML = svcFormFields.map((f,i)=>`<div style="display:flex;gap:6px;margin-bottom:6px"><input placeholder="Label" value="${esc(f.label)}" oninput="svcFormFields[${i}].label=this.value"><input placeholder="Query param" value="${esc(f.param||'')}" oninput="svcFormFields[${i}].param=this.value"><select onchange="svcFormFields[${i}].type=this.value">${['text','number','password','date','dropdown','file','textarea'].map(t=>`<option value="${t}" ${f.type===t?'selected':''}>${t}</option>`).join('')}</select><input placeholder="Options" value="${esc(f.opts||'')}" oninput="svcFormFields[${i}].opts=this.value"><button class="btn s r" onclick="svcFormFields.splice(${i},1);renderSvcFormFields()">✕</button></div>`).join('');
}
window.renderSvcFormFields = renderSvcFormFields; window.svcFormFields = svcFormFields;
async function saveServiceFull() {
  if (!me || me.role !== 'admin') return;
  const name = $('#sf_name').value.trim(); if (!name) return toast('Name required');
  const fieldsSource = Array.isArray(window.svcFormFields) && window.svcFormFields.length ? window.svcFormFields : svcFormFields;
  const isApi = !!$('#sf_isapi').checked;
  const obj = { id: editingSvcId || nextId('SRV',4), name, price: Number($('#sf_price').value||0), discount: 0, commission: 0, placement: 'main', cat: $('#sf_cat').value, icon: $('#sf_iurl').value.trim() || '📄', isApi, provider: isApi ? 'quizella' : 'manual', apiEndpoint: $('#sf_ep').value.trim(), desc: $('#sf_desc').value.trim(), instructions: $('#sf_inst').value.split('\n').map(x=>x.trim()).filter(Boolean), fields: fieldsSource.filter(f=>f&&String(f.label||'').trim()), on: true, visCust: true, visStaff: true, archived: false };
  if (editingSvcId) { const idx = D.services.findIndex(x=>x.id===editingSvcId); if (idx>-1) D.services[idx] = { ...D.services[idx], ...obj }; } else D.services.push(obj);
  editingSvcId = null; svcFormFields = []; window.svcFormFields = svcFormFields; recordAudit('Services', `Saved ${name}`); await syncRemote(true); render();
}
window.saveServiceFull = saveServiceFull;
async function deleteSvcSafe(id) { if (!confirm('Delete?')) return; D.services = D.services.filter(x=>x.id!==id); recordAudit('Services', `Deleted ${id}`); await syncRemote(true); render(); }
function categoriesView() { return `<div class="card"><h3>Categories</h3><div class="tw"><table>${(D.categories||[]).map(c=>`<tr><td>${esc(c.icon)}</td><td>${esc(c.name)}</td></tr>`).join('')}</table></div></div>`; }
function staffView() { return renderEnterpriseView('staff_suite'); }
function paymentsView() { return `<div class="card"><h3>UTR Queue</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Amt</th><th>UTR</th><th>Status</th><th>Action</th></tr>${D.pays.map(p=>`<tr><td>${p.id}</td><td>${esc(p.uname)}</td><td>${rupee(p.amt)}</td><td>${esc(p.utr)}</td><td>${esc(p.status)}</td><td>${p.status==='Pending'?`<button class="btn s g" onclick="verifyPay('${p.id}',1)">Approve</button> <button class="btn s r" onclick="verifyPay('${p.id}',0)">Reject</button>`:'-'}</td></tr>`).join('')}</table></div></div>`; }
async function verifyPay(id, ok) {
  await syncRemote(false); const p = D.pays.find(x=>x.id===id); if (!p||p.status!=='Pending') return;
  if (ok) { const u = D.users.find(x=>x.id===p.uid); if (u) u.wallet += p.amt; p.status='Completed'; } else p.status='Rejected';
  recordAudit('Payments', `${id} ${ok?'Approved':'Rejected'}`); await syncRemote(true);
  sendDirectAlert('payments', `💰 <b>UTR ${ok ? 'Approved' : 'Rejected'}</b>\n${p.id} — ₹${p.amt} (${esc(p.uname)})`);
  render();
}
function portalSettingsView() { const S = D.settings||{}; return `<div class="card"><h3>Portal Settings</h3><label>Title</label><input id="s_tit" value="${esc(S.title||'')}"><label>UPI</label><input id="s_upi" value="${esc(S.upi||'')}"><button class="btn g" style="margin-top:10px" onclick="D.settings.title=$('#s_tit').value;D.settings.upi=$('#s_upi').value;recordAudit('Settings','Portal updated');syncRemote(true);toast('Saved')">Save</button></div>`; }
function noticeSettingsView() { const S = D.settings||{}; return `<div class="card"><h3>Notice</h3><input id="n_tic" value="${esc(S.notice||'')}"><button class="btn g" style="margin-top:10px" onclick="D.settings.notice=$('#n_tic').value;recordAudit('Settings','Notice updated');syncRemote(true);toast('Saved')">Save</button></div>`; }
function patchesView() { return `<div class="card"><h3>Patches (${(D.patches||[]).length})</h3></div>`; }
function reportsView() { return renderEnterpriseView('control_center'); }
function logsView() { const rows = D.logs||[]; return `<div class="card"><h3>🧾 Activity Logs (${rows.length})</h3><div class="tw"><table><tr><th>Time</th><th>User</th><th>Action</th></tr>${rows.map(l=>`<tr><td>${esc(l.t)}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--mut)">No logs</td></tr>'}</table></div></div>`; }
function complaintsView() { return `<div class="card"><h3>Complaints (${(D.complaints||[]).length})</h3></div>`; }
function profileView() { return `<div class="card"><h3>Profile</h3></div>`; }

function walletView() {
  const S = D.settings || {}, myPays = (D.pays || []).filter(p => p.uid === me.id), upiId = S.upi || 'merchant@upi';
  const qrSrc = S.qr || `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=${encodeURIComponent(S.title || 'PDF PRINT PORTAL')}&cu=INR`)}`;
  return `<div class="two">
    <div class="card" style="border-color:#16a34a"><h3>⚡ Razorpay Auto Wallet Add</h3><p style="color:var(--mut);font-size:12.5px;margin-bottom:8px">Current Balance: <b>${rupee(me.wallet)}</b></p><label>Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="width:100%;margin-top:8px" onclick="startRazorpayPayment()">💳 Pay Online (Instant Add)</button>${!rzpReady ? `<p style="color:#d97706;font-size:11.5px;margin-top:8px">⚠️ Razorpay server keys configure nahi hain; neeche Manual QR / UTR use kar sakte hain.</p>` : ''}<div style="margin:14px 0;border-top:1px dashed var(--border)"></div><h4>Manual QR / UTR</h4><div class="qr-box"><img src="${qrSrc}" alt="UPI QR"><br><small style="color:#334155"><b>UPI:</b> ${esc(upiId)}</small></div><label>Amount (₹)</label><input id="p_amt" type="number" min="1" placeholder="Amount ₹"><label>12-Digit UTR</label><input id="p_utr" placeholder="12-Digit UTR"><button class="btn dark" style="width:100%;margin-top:8px" onclick="submitUtrPay()">Submit UTR</button></div>
    <div class="card" style="border-color:#2563eb"><h3 style="margin-bottom:10px">Payment History (${myPays.length})</h3>${myPays.map(p => `<div style="padding:9px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px"><div><b>${rupee(p.amt)}</b> · <small style="color:var(--mut)">${esc(p.utr || '')}</small><br><small style="color:var(--mut)">${esc(p.mode || 'UTR')} · ${esc(p.t || '')}</small></div><span class="tag ${esc(p.status)}">${esc(p.status)}</span></div>`).join('') || '<p style="color:var(--mut)">Abhi koi payment record nahi hai</p>'}</div>
  </div>`;
}

async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0)); if (amt < 1) return toast('Sahi amount dalein');
  const res = await fetch('/api/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: amt }) });
  const order = await res.json(); if (!res.ok) return toast(order.error || 'Error');
  new Razorpay({
    key: order.keyId, amount: order.amount, currency: 'INR', name: D.settings.title, order_id: order.orderId,
    handler: async resp => {
      const vr = await fetch('/api/verify-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...resp, uid: me.id, amount: amt }) });
      const vj = await vr.json();
      if (vr.ok && vj.ok) {
        await syncRemote(false);
        sendDirectAlert('payments', `💳 <b>Razorpay Top-Up</b>\n₹${amt} by ${esc(me.u)}`);
        toast(`₹${amt} added!`); render();
      } else toast(vj.error || 'Failed');
    }
  }).open();
}

async function submitUtrPay() {
  const a = +$('#p_amt').value, u = $('#p_utr').value.trim(); if (!(a > 0) || u.length < 6) return toast('Sahi details dalein');
  await syncRemote(false);
  const pid = nextId('PAY', 4);
  D.pays.unshift({ id: pid, uid: me.id, uname: me.u, amt: a, utr: u, mode: 'Manual UTR', status: 'Pending', t: now() });
  await syncRemote(true);
  sendDirectAlert('payments', `🧾 <b>New UTR Submitted</b>\n${pid} — ₹${a}\nUser: ${esc(me.u)} | UTR: ${esc(u)}`);
  toast('UTR submitted!'); render();
}

function renderEnterpriseView(v) {
  ensureEnterpriseState();
  const completedOrders = (D.orders || []).filter(o => o.status === 'Completed');
  const revenue = completedOrders.reduce((s, o) => s + Number(o.price || 0), 0);
  const cost = completedOrders.reduce((s, o) => s + Number(o.commission || 0), 0);
  const profit = revenue - cost;
  const customers = (D.users || []).filter(u => u.role === 'customer');
  const staffList = (D.users || []).filter(u => u.role === 'staff');

  switch (v) {
    case 'control_center':
      return `<div class="stat-grid"><div class="stat ok"><small>Total Revenue</small><b>${rupee(revenue)}</b></div><div class="stat inf"><small>Net Profit</small><b>${rupee(profit)}</b></div><div class="stat warn"><small>Pending Orders</small><b>${(D.orders||[]).filter(o=>o.status==='Pending').length}</b></div><div class="stat bad"><small>Rejected</small><b>${(D.orders||[]).filter(o=>o.status==='Rejected').length}</b></div><div class="stat ok"><small>Customers</small><b>${customers.length}</b></div><div class="stat inf"><small>Staff</small><b>${staffList.length}</b></div></div><div class="card"><div class="hub-panel-head" style="margin-bottom:10px"><h3>🎛️ Super Admin Control Center</h3><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn s g" onclick="exportCsv('orders.csv',['ID','Service','User','Price','Status'],(D.orders||[]).map(o=>[o.id,o.sname,o.uname,o.price,o.status]))">⬇ Orders CSV</button><button class="btn s dark" onclick="syncRemote(false).then(render)">↻ Sync</button></div></div><div class="tw"><table><tr><th>Time</th><th>Admin</th><th>Module</th><th>Action</th><th>Old → New</th></tr>${D.auditTrail.slice(0,15).map(a=>`<tr><td>${esc(a.t)}</td><td>${esc(a.by)}</td><td>${esc(a.module)}</td><td>${esc(a.action)}</td><td><small>${esc(a.oldVal)} → ${esc(a.newVal)}</small></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--mut)">No audit entries yet</td></tr>'}</table></div></div>`;
    case 'users_track': {
      const k = (userFilterKw || '').toLowerCase().trim();
      const filteredUsers = (D.users || []).filter(u => !k || [u.id, u.name, u.u, u.mobile, u.role].some(x => String(x || '').toLowerCase().includes(k)));
      return `<div class="card"><div class="hub-panel-head" style="margin-bottom:10px"><h3>👥 Users & KYC (${customers.length} Customers)</h3><button class="btn s g" onclick="exportCsv('users.csv',['ID','Name','User','Mobile','Role','Wallet'],(D.users||[]).map(u=>[u.id,u.name,u.u,u.mobile,u.role,u.wallet]))">⬇ Users CSV</button></div><div class="two"><div><label>Name</label><input id="nu_name"></div><div><label>Username</label><input id="nu_user"></div><div><label>Mobile</label><input id="nu_mob"></div><div><label>Password (min 8)</label><input id="nu_pass" type="password" placeholder="Default: 12345678"></div><div><label>Role</label><select id="nu_role"><option value="customer">customer</option><option value="staff">staff</option></select></div></div><button class="btn g" style="margin-top:10px" onclick="entAddUser()">+ Add User</button></div><div class="card"><input placeholder="Search ID, name, username, mobile..." value="${esc(userFilterKw)}" oninput="userFilterKw=this.value;render()" style="margin-bottom:10px"><div class="tw"><table><tr><th>ID</th><th>Name & User</th><th>Mobile</th><th>Wallet</th><th>KYC</th><th>Joined</th><th>Action</th></tr>${filteredUsers.map(u=>`<tr><td><b>${esc(u.id)}</b></td><td><b>${esc(u.name)}</b> <small style="color:var(--mut)">(${esc(u.u)} · ${esc(u.role)})</small></td><td>${esc(u.mobile||'-')}</td><td><b>${rupee(u.wallet)}</b></td><td><span class="tag ${u.kycStatus==='Approved'?'ON':'Pending'}">${esc(u.kycStatus||'Pending')}</span></td><td><small>${esc(u.created||'-')}</small></td><td style="white-space:nowrap"><button class="btn s g" onclick="entAdjustWallet('${u.id}',1)">+₹</button> <button class="btn s" onclick="entApproveKyc('${u.id}')">KYC</button> <button class="btn s r" onclick="entToggleLock('${u.id}')">${u.locked?'Unblock':'Block'}</button></td></tr>`).join('')||'<tr><td colspan="7" style="text-align:center;color:var(--mut)">No users found</td></tr>'}</table></div></div>`;
    }
    case 'wallet_suite': return `<div class="card"><h3>🏦 Wallet & Refunds</h3><div class="two"><div><label>User ID</label><input id="wm_uid" placeholder="CUS0001"></div><div><label>Amount (₹)</label><input id="wm_amt" type="number" min="1"></div><div><label>Type</label><select id="wm_dir"><option value="credit">Credit (+)</option><option value="debit">Debit (-)</option></select></div><div><label>Reason</label><input id="wm_reason" placeholder="Adjustment / refund"></div></div><button class="btn g" style="margin-top:10px" onclick="entWalletForm()">Apply</button></div><div class="card"><div class="tw"><table><tr><th>Time</th><th>User</th><th>Type</th><th>Amt</th><th>Reason</th></tr>${D.walletTxns.map(t=>`<tr><td>${esc(t.t)}</td><td>${esc(t.uid)}</td><td>${esc(t.type)}</td><td>${rupee(t.amt)}</td><td>${esc(t.reason)}</td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--mut)">No entries</td></tr>'}</table></div></div>`;
    case 'orders_suite': return `<div class="card"><h3>📦 Orders Pro (${(D.orders||[]).length})</h3><div class="tw"><table><tr><th>ID</th><th>Service</th><th>Type</th><th>User</th><th>Price</th><th>Status</th><th>Action</th></tr>${(D.orders||[]).map(o=>`<tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td><span class="tag ${o.isApi?'ON':''}">${o.isApi?'API':'Manual'}</span></td><td>${esc(o.uname)}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td><td><button class="btn s g" onclick="entOrderStatus('${o.id}','Completed')">Complete</button> <button class="btn s r" onclick="entOrderStatus('${o.id}','Rejected')">Reject</button></td></tr>`).join('')}</table></div></div>`;
    case 'api_suite': return `<div class="card"><h3>🔌 API Providers & Failover</h3><p style="margin-bottom:8px;color:var(--mut)">Quizella Server Proxy Status: <span class="tag ${quizellaReady?'ON':'OFF'}">${quizellaReady?'CONNECTED (Render Env)':'NOT SET'}</span></p><div class="two"><div><label>Name</label><input id="api_name"></div><div><label>Endpoint</label><input id="api_url"></div><div><label>Priority</label><select id="api_prio"><option value="Primary">Primary</option><option value="Backup">Backup</option></select></div><div><label>Balance (₹)</label><input id="api_bal" type="number" value="1000"></div></div><button class="btn g" style="margin-top:10px" onclick="entAddApi()">+ Add API</button></div><div class="card"><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Priority</th><th>Balance</th><th>Status</th><th>Action</th></tr>${D.apiProviders.map((a,i)=>`<tr><td>${esc(a.id)}</td><td>${esc(a.name)}</td><td>${esc(a.priority)}</td><td>${rupee(a.balance)}</td><td><span class="tag ${a.active?'ON':'OFF'}">${a.active?'ON':'OFF'}</span></td><td><button class="btn s" onclick="entToggleApi(${i})">Toggle</button></td></tr>`).join('')}</table></div></div>`;
    case 'gateway_suite': return `<div class="card"><h3>💳 Gateways</h3><div class="tw"><table><tr><th>Name</th><th>Charge</th><th>Limits</th><th>Status</th><th>Action</th></tr>${D.gateways.map((g,i)=>`<tr><td>${esc(g.name)}</td><td>${g.chargePct}%</td><td>₹${g.minDeposit}–₹${g.maxDeposit}</td><td><span class="tag ${g.enabled?'ON':'OFF'}">${g.enabled?'ON':'OFF'}</span></td><td><button class="btn s" onclick="entToggleGw(${i})">Toggle</button></td></tr>`).join('')}</table></div></div>`;
    case 'pricing_suite': return `<div class="card"><h3>💹 Pricing & Coupons</h3><div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><input id="bulk_pct" type="number" placeholder="% change" style="max-width:180px"><button class="btn o" onclick="entBulkPrice()">Apply Bulk %</button></div><div style="display:flex;gap:8px;flex-wrap:wrap"><input id="cp_code" placeholder="Coupon" style="max-width:160px"><input id="cp_disc" type="number" placeholder="₹ Off" style="max-width:120px"><button class="btn g" onclick="entAddCoupon()">+ Coupon</button></div></div>`;
    case 'staff_suite': {
      const list = (D.users || []).filter(u => u.role === 'staff');
      return `<div class="card"><h3 style="margin-bottom:10px">🪪 Create Staff ID & Permissions</h3><div class="two"><div><label>Name *</label><input id="sn"></div><div><label>Username *</label><input id="su"></div><div><label>Mobile</label><input id="sm"></div><div><label>Password (min 8) *</label><input id="sp" type="password"></div></div><button class="btn g" style="margin-top:10px" onclick="addStaff()">+ Create Staff ID</button></div><div class="card"><h3 style="margin-bottom:10px">Staff Accounts (${list.length})</h3><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Username</th><th>Mobile</th><th>Access</th><th>Action</th></tr>${list.map(s=>`<tr><td><b>${esc(s.id)}</b></td><td>${esc(s.name)}</td><td>${esc(s.u)}</td><td>${esc(s.mobile||'-')}</td><td>${esc((s.services||[]).join(', ')||'ALL')}</td><td><button class="btn s" onclick="entToggleStaffAll('${s.id}')">Toggle ALL</button> <button class="btn s r" onclick="deleteStaff('${s.id}')">Delete</button></td></tr>`).join('')||'<tr><td colspan="6" style="text-align:center;color:var(--mut)">No staff accounts</td></tr>'}</table></div></div>`;
    }
    case 'cms_notify_suite': return `<div class="card"><h3>📝 CMS & Broadcast</h3><label>About</label><textarea id="cms_about" rows="2">${esc(D.cmsPages.about)}</textarea><label>Refund</label><textarea id="cms_refund" rows="2">${esc(D.cmsPages.refund)}</textarea><button class="btn g" style="margin-top:8px" onclick="entSaveCms()">Save CMS</button><label style="margin-top:12px">Broadcast</label><input id="bc_msg"><button class="btn" style="margin-top:8px" onclick="entBroadcast()">Send</button></div>`;
    case 'finance_fraud_suite': return `<div class="card"><h3>🛡️ Finance & Fraud</h3><p>Income: <b>${rupee(revenue)}</b> · Expense: <b>${rupee(cost)}</b> · Margin: <b>${rupee(profit)}</b></p><div style="display:flex;gap:8px;margin-top:10px"><input id="bl_mob" placeholder="Blacklist mobile"><button class="btn r" onclick="entBlacklist()">Add</button></div><p style="margin-top:8px;color:var(--mut)">Blacklist: ${esc((D.security.blacklistMobiles||[]).join(', ')||'None')}</p></div>`;
    case 'security_sys_suite': return `<div class="card"><h3>🔐 Security & Backups</h3><label><input type="checkbox" id="sec_2fa" ${D.security.twoFA?'checked':''} style="width:auto"> 2FA Check</label><label><input type="checkbox" id="sec_maint" ${D.security.maintenanceMode?'checked':''} style="width:auto"> Maintenance Mode</label><div style="display:flex;gap:8px;margin-top:10px"><button class="btn g" onclick="entSaveSec()">Save</button><button class="btn" onclick="entBackup()">Snapshot</button></div><div class="tw" style="margin-top:10px"><table><tr><th>ID</th><th>Time</th><th>Orders</th></tr>${D.backups.map(b=>`<tr><td>${esc(b.id)}</td><td>${esc(b.t)}</td><td>${b.orders}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--mut)">No snapshots</td></tr>'}</table></div></div>`;
    case 'partner_auto_suite': return `<div class="card"><h3>🤖 Partners</h3><div style="display:flex;gap:8px"><input id="pt_name" placeholder="Name"><input id="pt_comm" type="number" placeholder="Comm %"><button class="btn g" onclick="entAddPartner()">Add</button></div><div class="tw" style="margin-top:10px"><table><tr><th>Name</th><th>Comm %</th></tr>${D.partners.map(p=>`<tr><td>${esc(p.name)}</td><td>${p.comm}%</td></tr>`).join('')||'<tr><td colspan="2" style="text-align:center;color:var(--mut)">None</td></tr>'}</table></div></div>`;
    default: return '';
  }
}

async function addStaff() {
  await syncRemote(false);
  const n = $('#sn').value.trim(), u = $('#su').value.trim(), m = $('#sm') ? $('#sm').value.trim() : '', p = $('#sp').value;
  if (!n || !u || p.length < 8) return toast('Name, username aur min 8 char password zaroori hai');
  if (D.users.some(x => x.u === u)) return toast('Username pehle se maujood hai');
  const sid = nextId('STF', 4);
  D.users.push({ id: sid, u, name: n, mobile: m, role: 'staff', services: ['ALL'], hash: await hash(p), wallet: 0, created: now() });
  recordAudit('Staff', `Created staff ${u}`, '', sid);
  if (!(await syncRemote(true))) return toast('Staff save nahi hua');
  toast('Staff ID created: ' + sid); render();
}
async function deleteStaff(id) { if (!confirm('Staff delete karein?')) return; await syncRemote(false); D.users = D.users.filter(x => x.id !== id); recordAudit('Staff', `Deleted ${id}`); await syncRemote(true); render(); }
async function entAddUser() {
  await syncRemote(false);
  const name = $('#nu_name').value.trim(), u = $('#nu_user').value.trim(), mobile = $('#nu_mob').value.trim(), pass = ($('#nu_pass')?.value || '12345678'), role = $('#nu_role').value;
  if (!name || !u) return toast('Name & username required');
  if (D.users.some(x => x.u === u)) return toast('Username already exists');
  const id = nextId(role === 'staff' ? 'STF' : 'CUS', 4);
  D.users.push({ id, name, u, mobile, role, services: role === 'staff' ? ['ALL'] : undefined, hash: await hash(pass), wallet: 0, kycStatus: 'Pending', created: now() });
  recordAudit('Users', `Added ${role} ${u}`, '', id); await syncRemote(true); toast('Added: ' + id); render();
}
async function entAdjustWallet(uid, dir) { const amt = Number(prompt('Amount (₹):') || 0); if (!(amt > 0)) return; await syncRemote(false); const u = D.users.find(x => x.id === uid); if (!u) return; const prev = Number(u.wallet || 0); u.wallet = Math.max(0, prev + dir * amt); D.walletTxns.unshift({ t: now(), uid, type: dir > 0 ? 'Credit' : 'Debit', amt, reason: 'Admin adjustment' }); recordAudit('Wallet', `${uid} ${dir > 0 ? '+' : '-'}₹${amt}`, prev, u.wallet); await syncRemote(true); render(); }
async function entWalletForm() { const uid = $('#wm_uid').value.trim(), amt = Number($('#wm_amt').value || 0), dir = $('#wm_dir').value === 'credit' ? 1 : -1, reason = $('#wm_reason').value.trim() || 'Manual'; await syncRemote(false); const u = D.users.find(x => x.id === uid); if (!u || !(amt > 0)) return toast('Valid user & amount required'); const prev = Number(u.wallet || 0); u.wallet = Math.max(0, prev + dir * amt); D.walletTxns.unshift({ t: now(), uid, type: dir > 0 ? 'Credit' : 'Debit', amt, reason }); recordAudit('Wallet', `${reason} (${uid})`, prev, u.wallet); await syncRemote(true); render(); }
async function entApproveKyc(uid) { await syncRemote(false); const u = D.users.find(x => x.id === uid); if (!u) return; u.kycStatus = 'Approved'; recordAudit('KYC', `Approved ${uid}`); await syncRemote(true); render(); }
async function entToggleLock(uid) { await syncRemote(false); const u = D.users.find(x => x.id === uid); if (!u) return; u.locked = !u.locked; recordAudit('Security', `Lock ${uid}`); await syncRemote(true); render(); }
async function entOrderStatus(oid, status) {
  await syncRemote(false); const o = D.orders.find(x => x.id === oid); if (!o) return; const prev = o.status;
  if (status === 'Rejected' && prev !== 'Rejected') { const u = D.users.find(x => x.id === o.uid); if (u) u.wallet = Number(u.wallet || 0) + Number(o.price || 0); }
  o.status = status; recordAudit('Orders', `#${oid} -> ${status}`, prev, status); await syncRemote(true);
  sendDirectAlert('status', `📦 <b>Order #${oid} → ${status}</b>\n${esc(o.sname)} (${esc(o.uname)})`);
  render();
}
async function entAddApi() { const name = $('#api_name').value.trim(), endpoint = $('#api_url').value.trim(); if (!name || !endpoint) return toast('Name & URL required'); D.apiProviders.push({ id: 'API' + (D.apiProviders.length + 1), name, endpoint, priority: $('#api_prio').value, balance: Number($('#api_bal').value || 0), active: true }); recordAudit('API', `Added ${name}`); await syncRemote(true); render(); }
async function entToggleApi(i) { D.apiProviders[i].active = !D.apiProviders[i].active; recordAudit('API', `Toggle ${D.apiProviders[i].name}`); await syncRemote(true); render(); }
async function entToggleGw(i) { D.gateways[i].enabled = !D.gateways[i].enabled; recordAudit('Gateway', `Toggle ${D.gateways[i].name}`); await syncRemote(true); render(); }
async function entBulkPrice() { const pct = Number($('#bulk_pct').value || 0); if (!pct) return toast('Enter %'); D.services.forEach(s => { s.price = Math.max(0, Math.round(Number(s.price || 0) * (1 + pct / 100))); }); recordAudit('Pricing', `Bulk ${pct}%`); await syncRemote(true); render(); }
async function entAddCoupon() { const code = $('#cp_code').value.trim().toUpperCase(), discount = Number($('#cp_disc').value || 0); if (!code || !(discount > 0)) return; D.coupons.push({ code, discount, active: true, uses: 0 }); recordAudit('Coupons', `Added ${code}`); await syncRemote(true); render(); }
async function entToggleStaffAll(sid) { await syncRemote(false); const s = D.users.find(x => x.id === sid); if (!s) return; s.services = (s.services || []).includes('ALL') ? [] : ['ALL']; recordAudit('RBAC', `Staff ${sid}`); await syncRemote(true); render(); }
async function entSaveCms() { D.cmsPages.about = $('#cms_about').value; D.cmsPages.refund = $('#cms_refund').value; recordAudit('CMS', 'Updated'); await syncRemote(true); toast('CMS Saved'); }
async function entBroadcast() { const msg = $('#bc_msg').value.trim(); if (!msg) return; D.notifications.unshift({ t: now(), msg }); D.settings.notice = msg; recordAudit('Notify', msg); await syncRemote(true); sendDirectAlert(null, `📢 <b>Broadcast</b>\n${esc(msg)}`); render(); }
async function entBlacklist() { const m = $('#bl_mob').value.trim(); if (!m) return; D.security.blacklistMobiles.push(m); recordAudit('Fraud', `Blocked ${m}`); await syncRemote(true); render(); }
async function entSaveSec() { D.security.twoFA = $('#sec_2fa').checked; D.security.maintenanceMode = $('#sec_maint').checked; recordAudit('Security', 'Updated'); await syncRemote(true); toast('Saved'); }
async function entBackup() { D.backups.unshift({ id: 'SNP-' + Date.now().toString().slice(-5), t: now(), orders: D.orders.length, users: D.users.length }); recordAudit('Backup', 'Snapshot'); await syncRemote(true); render(); }
async function entAddPartner() { const name = $('#pt_name').value.trim(), comm = Number($('#pt_comm').value || 0); if (!name) return; D.partners.push({ name, comm }); recordAudit('Partners', name); await syncRemote(true); render(); }
function ordersView() { return `<div class="card"><h3>Orders (${myOrders().length})</h3>${ordersTable(myOrders())}</div>`; }
function ordersTable(list) { return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Type</th><th>Price</th><th>Status</th></tr>${list.map(o=>`<tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td><span class="tag ${o.isApi?'ON':''}">${o.isApi?'API':'Manual'}</span></td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td></tr>`).join('')}</table></div>` : '<p style="color:var(--mut)">No orders</p>'; }

window.addEventListener('DOMContentLoaded', init);
