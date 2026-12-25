const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const DEFAULT_CATEGORIES = [
  { id: 'exam', name: 'LL Exam & Cert', icon: '📜' },
  { id: 'pan', name: 'PAN Card', icon: '💳' },
  { id: 'voter', name: 'Voter', icon: '🗳️' },
  { id: 'farmer', name: 'Farmer / DBT', icon: '🌾' },
  { id: 'print', name: 'Print', icon: '🖨️' },
  { id: 'pdf', name: 'PDF', icon: '📄' },
  { id: 'form', name: 'Online Form', icon: '📝' },
  { id: 'manual', name: 'Manual', icon: '🛠️' }
];

const SEED_SERVICES = [
  {
    id: 'SRV0009', name: 'LL EXAM ADVANCE — 10 MINUTE KE ANDAR', price: 40, discount: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam', serverLabel: 'MANUAL VIP', isApi: false, on: true, archived: false,
    fields: [
      { label: 'Application Number', type: 'text', placeholder: '5031618526', req: true },
      { label: 'Password', type: 'password', placeholder: 'AB12CD', req: true },
      { label: 'Date Of Birth', type: 'text', placeholder: 'DD-MM-YYYY', req: true },
      { label: 'Photo', type: 'file', req: true }
    ]
  },
  { id: 'SRV0010', name: 'PAN Card Info', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png', cat: 'pan', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/pan_info.php', on: true, archived: false, fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true }] },
  { id: 'SRV0011', name: 'PAN Apply Correction', price: 150, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png', cat: 'pan', serverLabel: 'MANUAL', isApi: false, on: true, archived: false, fields: [{ label: 'Full Name', type: 'text', req: true }, { label: 'Mobile', type: 'text', req: true }] },
  { id: 'SRV0012', name: 'PAN Find', price: 30, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png', cat: 'pan', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/pan_find.php', on: true, archived: false, fields: [{ label: 'ID / Reference', param: 'id', type: 'text', req: true }] },
  { id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png', cat: 'pan', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/pan_details.php', on: true, archived: false, fields: [{ label: 'PAN Number', param: 'pan', type: 'text', req: true }] },
  { id: 'SRV0014', name: 'PAN Card Print', price: 10, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png', cat: 'pan', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/pan_print.php', on: true, archived: false, fields: [{ label: 'PAN Number', param: 'pan', type: 'text', req: true }] },
  { id: 'SRV0015', name: 'Farmer Card PDF', price: 30, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png', cat: 'farmer', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/farmer_card_pdf.php', on: true, archived: false, fields: [{ label: 'Applicant ID', param: 'id', type: 'text', req: true }, { label: 'State', param: 'state', type: 'text', placeholder: 'Bihar', req: true }] },
  { id: 'SRV0021', name: 'e-Shram Number Update', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Mobile%20phone/3D/mobile_phone_3d.png', cat: 'farmer', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/EshramNumberUpdate.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }, { label: 'DOB', param: 'dob', type: 'text', placeholder: '1996-01-01', req: true }, { label: 'Mobile', param: 'mobile', type: 'text', req: true }] },
  { id: 'SRV0022', name: 'ID to UAN Find', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png', cat: 'farmer', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/AadhaarToUanFind.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }, { label: 'DOB', param: 'dob', type: 'text', req: true }] },
  { id: 'SRV0023', name: 'UAN to e-Shram', price: 25, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png', cat: 'pdf', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/UanToEshramPdf.php', on: true, archived: false, fields: [{ label: 'UAN', param: 'uan', type: 'text', req: true }, { label: 'DOB', param: 'dob', type: 'text', req: true }] },
  { id: 'SRV0024', name: 'ID to e-Shram PDF', price: 25, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png', cat: 'pdf', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/AadhaarToEshramPdf.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }, { label: 'DOB', param: 'dob', type: 'text', req: true }] },
  { id: 'SRV0025', name: 'Aadhaar to e-Shram Details', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png', cat: 'farmer', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/AadhaarToEshramDetails.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }, { label: 'DOB', param: 'dob', type: 'text', req: true }] },
  { id: 'SRV0026', name: 'UAN to e-Shram Details', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png', cat: 'farmer', serverLabel: 'GET • Instant API', isApi: true, apiEndpoint: '/api/v1/UanToEshramDetails.php', on: true, archived: false, fields: [{ label: 'UAN', param: 'uan', type: 'text', req: true }, { label: 'DOB', param: 'dob', type: 'text', req: true }] },
  { id: 'SRV0027', name: 'Ayushman Card Info', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Hospital/3D/hospital_3d.png', cat: 'pdf', serverLabel: 'GET • PM-JAY', isApi: true, apiEndpoint: '/api/v1/AayushmanInfo.php', on: true, archived: false, fields: [{ label: 'ID Type', param: 'id_type', type: 'dropdown', opts: 'ration,aadhaar,abha,pmjay', req: true }, { label: 'Value', param: 'value', type: 'text', req: true }, { label: 'State', param: 'state', type: 'text', placeholder: '10', req: true }] },
  { id: 'SRV0028', name: 'e-Shram Card PDF', price: 20, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png', cat: 'print', serverLabel: 'GET • UAN', isApi: true, apiEndpoint: '/api/v1/eshram_card_pdf.php', on: true, archived: false, fields: [{ label: 'UAN Number', param: 'uan_no', type: 'text', req: true }] },
  { id: 'SRV0029', name: 'Voter Mobile Link (Form 8)', price: 2, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ballot%20box%20with%20ballot/3D/ballot_box_with_ballot_3d.png', cat: 'voter', serverLabel: 'GET • Form 8 API', isApi: true, apiEndpoint: '/api/v1/VoterMobileLink.php', on: true, archived: false, fields: [{ label: 'EPIC Number', param: 'epic', type: 'text', placeholder: 'ABC1234567', req: true }, { label: 'Mobile (10 digits)', param: 'mobile', type: 'text', placeholder: '9876543210', req: true }] },
  { id: 'SRV0030', name: 'Pincode Verification', price: 0.5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Round%20pushpin/3D/round_pushpin_3d.png', cat: 'form', serverLabel: 'GET • PIN Lookup', isApi: true, apiEndpoint: '/api/v1/pincode-verify.php', on: true, archived: false, fields: [{ label: 'PIN Code', param: 'pincode', type: 'text', placeholder: '110001', req: true }] },
  { id: 'SRV0031', name: 'IFSC Verification', price: 0.5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bank/3D/bank_3d.png', cat: 'manual', serverLabel: 'GET • Bank IFSC', isApi: true, apiEndpoint: '/api/v1/ifsc-verify.php', on: true, archived: false, fields: [{ label: 'IFSC Code', param: 'ifsc', type: 'text', placeholder: 'SBIN0000001', req: true }] },
  { id: 'SRV0032', name: 'UPI to Full Info', price: 5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Money%20with%20wings/3D/money_with_wings_3d.png', cat: 'manual', serverLabel: 'GET • UPI Lookup', isApi: true, apiEndpoint: '/api/v1/upi_to_full_info.php', on: true, archived: false, fields: [{ label: 'UPI ID', param: 'upi_id', type: 'text', placeholder: 'sampleuser@upi', req: true }] },
  { id: 'SRV0033', name: 'Mobile to Account Info', price: 7, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Mobile%20phone/3D/mobile_phone_3d.png', cat: 'manual', serverLabel: 'GET • Bank/UPI Info', isApi: true, apiEndpoint: '/api/v1/Mobile_To_Account_Info.php', on: true, archived: false, fields: [{ label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: '9876543210', req: true }] },
  { id: 'SRV0034', name: 'UID to Name Lookup', price: 3, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png', cat: 'form', serverLabel: 'GET • UID Lookup', isApi: true, apiEndpoint: '/api/v1/uid_to_name.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar_no', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] },
  { id: 'SRV0035', name: 'Check Aadhaar Validity', price: 0.9, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Check%20mark%20button/3D/check_mark_button_3d.png', cat: 'form', serverLabel: 'GET • Status Check', isApi: true, apiEndpoint: '/api/v1/check_aadhaar_validity.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhaar_no', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] },
  { id: 'SRV0036', name: 'Aadhaar to Ration Details', price: 5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Memo/3D/memo_3d.png', cat: 'farmer', serverLabel: 'GET • Ration Info', isApi: true, apiEndpoint: '/api/v1/aadhar_to_ration.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'adharfamily', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] },
  { id: 'SRV0037', name: 'Aadhaar to Ration PDF', price: 5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png', cat: 'pdf', serverLabel: 'GET • Ration PDF', isApi: true, apiEndpoint: '/api/v1/aadhar_to_ration_pdf.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'ad2rcpdf', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] },
  { id: 'SRV0038', name: 'Aadhar to Details', price: 5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ledger/3D/ledger_3d.png', cat: 'print', serverLabel: 'GET • Details', isApi: true, apiEndpoint: '/api/v1/aadhar_to_details.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] },
  { id: 'SRV0039', name: 'NPCI Seeding Status', price: 5, discount: 0, icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bank/3D/bank_3d.png', cat: 'print', serverLabel: 'GET • NPCI Active', isApi: true, apiEndpoint: '/api/v1/npci.php', on: true, archived: false, fields: [{ label: 'UID Number', param: 'aadhar_number', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }] }
];

const HUB_TILES = [
  { id: 'all', label: 'All Services', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' },
  { id: 'exam', label: 'LL Exam VIP', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png' },
  { id: 'pan', label: 'PAN Card', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png' },
  { id: 'farmer', label: 'Farmer', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png' },
  { id: 'voter', label: 'Voter', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ballot%20box%20with%20ballot/3D/ballot_box_with_ballot_3d.png' },
  { id: 'print', label: 'Print', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png' },
  { id: 'pdf', label: 'PDF', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png' }
];

const CARD_COLORS = ['#2563eb', '#16a34a', '#f97316', '#7c3aed', '#0891b2', '#db2777'];

let D = {
  users: [], services: [], orders: [], pays: [], complaints: [], logs: [], notifications: [], walletTxns: [],
  categories: DEFAULT_CATEGORIES.slice(),
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1 },
  settings: {
    title: 'FAST PRINT PORTAL', sub: 'All Services • One Platform',
    notice: 'Welcome! Razorpay & UPI Wallet Add LIVE hai. Fail par auto-refund.',
    upi: 'merchant@upi',
    welcomePopupEnabled: true,
    welcomePopupTitle: 'Welcome to FAST PRINT PORTAL!',
    welcomePopupMsg: 'Sabhi API aur Manual services live hain. Reject hone par paisa wallet me auto-refund hota hai.'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', quizellaReady = false;
let secretModal = false, selectedService = null, adminTab = 'orders';
let lastSubmitMsg = '', lastSubmitErr = '', isSubmitting = false, welcomeShownThisSession = false;

const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200); };
const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));
const nextId = (prefix, pad = 4) => { const n = (D.seq[prefix] || 1); D.seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };

function applyTheme() { document.documentElement.classList.toggle('dark', localStorage.getItem('pp_theme') === 'dark'); }
function toggleTheme() { localStorage.setItem('pp_theme', localStorage.getItem('pp_theme') === 'dark' ? 'light' : 'dark'); applyTheme(); render(); }
applyTheme();

function saveRoute() {
  const params = new URLSearchParams({ v: view || 'dash', t: adminTab || 'orders', s: (view === 'service_detail' && selectedService) ? selectedService.id : '' });
  history.replaceState(null, '', '#' + params.toString());
}
function restoreRoute() {
  const raw = (location.hash || '').replace(/^#/, '');
  if (!raw) return;
  const p = new URLSearchParams(raw);
  if (p.get('t')) adminTab = p.get('t');
  if (p.get('v')) view = p.get('v');
  const sid = p.get('s');
  if (sid && view === 'service_detail') selectedService = (D.services || []).find(s => s.id === sid) || selectedService;
}

async function hash(p) {
  const t = 'pp:' + p;
  if (window.crypto && crypto.subtle) return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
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
  D = Object.assign({}, D, data || {});
  D.rev = r;
  ensureSeedServices();
  if (me && me.id) { const found = (D.users || []).find(u => u.id === me.id); if (found) me = found; }
}

async function fetchWithTimeout(url, opts = {}, ms = 6000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); }
  finally { clearTimeout(t); }
}

async function syncRemote(push = false, opts = {}) {
  try {
    if (push) {
      try { localStorage.setItem('pp_local_backup', JSON.stringify({ t: Date.now(), data: D })); } catch (e) {}
      const res = await fetchWithTimeout('/api/state', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ baseRev: D.rev || 0, data: D, __adminWalletAdjust: !!opts.adminWalletAdjust }) }, 12000);
      const j = await res.json().catch(() => ({}));
      if (!res.ok) return false;
      if (j.rev) D.rev = j.rev;
      return true;
    }
    const res = await fetchWithTimeout('/api/state', { cache: 'no-store' }, 5000);
    const j = await res.json();
    quizellaReady = !!j.quizellaReady;
    if (j.data) adoptState(j.data, j.rev);
    return true;
  } catch (e) { return false; }
}

function openPopupModal(html) { const sm = $('#searchModal'); if (sm) sm.innerHTML = `<div class="overlay" onclick="if(event.target===this)closePopupModal()"><div class="modal-box">${html}</div></div>`; }
function closePopupModal() { const sm = $('#searchModal'); if (sm) sm.innerHTML = ''; }
function showSubmitWaitPopup(title, sub) { openPopupModal(`<div style="text-align:center;padding:8px 0"><div style="font-size:42px;margin-bottom:10px">⏳</div><h3>${esc(title)}</h3><p style="font-size:13px;color:var(--mut)">${esc(sub)}</p></div>`); }

function maybeShowWelcomePopup() {
  if (!me || me.role !== 'customer' || welcomeShownThisSession) return;
  const S = D.settings || {};
  if (S.welcomePopupEnabled === false) return;
  welcomeShownThisSession = true;
  openPopupModal(`<div style="text-align:center"><div style="font-size:40px;margin-bottom:8px">🎉</div><h3>${esc(S.welcomePopupTitle || 'Welcome!')}</h3><p style="margin:10px 0 14px;color:var(--mut)">${esc(S.welcomePopupMsg || '')}</p><button class="btn g" style="width:100%" onclick="closePopupModal()">Shuru Karein →</button></div>`);
}

async function init() {
  restoreRoute();
  try { const bk = JSON.parse(localStorage.getItem('pp_local_backup') || 'null'); if (bk && bk.data) adoptState(bk.data, bk.data.rev || 1); } catch (e) {}
  ensureSeedServices();
  const sid = sessionStorage.getItem('pp_me');
  if (sid) me = (D.users || []).find(u => u.id === sid) || { id: sid, role: sessionStorage.getItem('pp_role') || 'customer', name: sessionStorage.getItem('pp_name') || 'Member', wallet: 0 };
  restoreRoute();
  render();
  await syncRemote(false);
  if (sid) { const f = (D.users || []).find(u => u.id === sid); if (f) me = f; }
  restoreRoute();
  render();
  maybeShowWelcomePopup();
}

function saveSessionUser(u) { me = u; sessionStorage.setItem('pp_me', u.id); sessionStorage.setItem('pp_role', u.role || 'customer'); sessionStorage.setItem('pp_name', u.name || 'Member'); }

async function custLogin() {
  const u = ($('#u_name').value || '').trim();
  const h = await hash($('#u_pass').value || '');
  await syncRemote(false);
  const user = (D.users || []).find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
  if (!user) return toast('Galat login details');
  saveSessionUser(user); welcomeShownThisSession = false; view = 'dash'; render(); maybeShowWelcomePopup();
}

async function custReg() {
  await syncRemote(false);
  const n = $('#reg_n').value.trim(), m = $('#reg_m').value.trim(), u = $('#reg_u').value.trim(), p = $('#reg_p').value;
  if (!n || !m || !u || p.length < 8) return toast('Sabhi field bharein');
  D.users.push({ id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer', hash: await hash(p), wallet: 0, created: now() });
  await syncRemote(true); activeTab = 'in'; toast('Account created'); render();
}

async function secretLogin() {
  const u = ($('#sec_u').value || '').trim(), rawPass = $('#sec_p').value || '', h = await hash(rawPass);
  await syncRemote(false);
  let user = (D.users || []).find(x => (x.role === 'admin' || x.role === 'staff') && x.u === u && x.hash === h);
  if (!user && !(D.users || []).length && u === 'admin' && rawPass) { user = { id: 'ADM0001', u: 'admin', name: 'Super Admin', role: 'admin', hash: h, wallet: 0, created: now() }; D.users.push(user); }
  if (!user) return toast('Galat credentials');
  saveSessionUser(user); secretModal = false; view = 'dash'; adminTab = 'orders'; render(); await syncRemote(true);
}

function logout() { me = null; welcomeShownThisSession = false; sessionStorage.clear(); history.replaceState(null, '', location.pathname); render(); }

function authView() {
  const S = D.settings || {};
  return `<div class="auth-wrap v4"><div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div><div class="auth-topbar"><div>📍 ${esc(S.title)}</div><button class="auth-home-pill" onclick="location.reload()">🏠 Home</button></div><div class="auth-center"><div class="login-shell-v4"><div class="login-left-v4"><div><div class="login-logo-box">F</div><h1>${esc(S.title)}</h1><p>${esc(S.sub)}</p></div><div class="login-printer-art">🖨️</div><div class="login-stats-v4"><div class="login-stat-v4"><b>20k+</b><small>Members</small></div><div class="login-stat-v4"><b>60k+</b><small>Orders</small></div><div class="login-stat-v4"><b>24×7</b><small>Support</small></div></div></div><div class="login-right-v4"><div class="login-warn-v4">⚠️ Reject hone par paisa wallet me auto-refund hota hai.</div><div class="login-tabs-v4"><button class="${activeTab==='in'?'on':''}" onclick="activeTab='in';render()">+ Login</button><button class="${activeTab==='up'?'on':''}" onclick="activeTab='up';render()">+ Naya Account</button></div>${activeTab==='in'?`<label>Mobile / Username</label><input id="u_name" placeholder="9279871975"><label>Password</label><input id="u_pass" type="password" onkeydown="if(event.key==='Enter')custLogin()"><button class="login-submit-v4" onclick="custLogin()">➔ Login Karein</button>`:`<label>Full Name</label><input id="reg_n"><label>Mobile</label><input id="reg_m"><label>Username</label><input id="reg_u"><label>Password (min 8)</label><input id="reg_p" type="password"><button class="login-submit-v4" style="background:#16a34a" onclick="custReg()">+ Account Banayein</button>`}<div class="login-gateway-v4"><a onclick="secretModal=true;render()">⚡ Admin / Staff Gateway</a></div></div></div></div></div>${secretModal?`<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}"><div class="modal-box" style="max-width:400px"><h3>🔐 Master Terminal</h3><label>Username</label><input id="sec_u" value="admin"><label>Password</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()"><button class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Login</button></div></div>`:''}`;
}

function shell(body) {
  const isAdmin = me.role === 'admin';
  return `<div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(D.settings.notice)}</span></div></div><header class="pp-topbar"><div class="pp-brand" onclick="view='dash';activeHub='all';render()"><div class="pp-brand-ico">🖨️</div><div class="pp-brand-txt"><b>${esc(D.settings.title)}</b><small>${esc(D.settings.sub)}</small></div></div><div class="pp-top-actions"><button class="pp-top-btn" onclick="toggleTheme()">🌓 Theme</button><div class="pp-user-pill">👤 ${esc(me.name)}</div></div></header><div class="main-layout"><aside class="left-bar"><button class="sb-dash" onclick="view='dash';render()">${isAdmin?'🎛️ Admin Panel':'⊞ Dashboard'}</button>${!isAdmin?`<div class="sb-wal-card" onclick="view='wallet';render()"><div><small>Balance</small><b>${rupee(me.wallet)}</b></div><span class="sb-wal-add">+ Add</span></div><a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard</a><a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders</a><a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet</a>`:`<a class="side-menu-link" onclick="view='dash';adminTab='orders';render()">📦 Orders (${(D.orders||[]).filter(o=>o.status==='Pending').length})</a><a class="side-menu-link" onclick="view='dash';adminTab='web_settings';render()">⚙️ Welcome Popup & Settings</a><a class="side-menu-link" onclick="view='cust_preview';render()">👁️ Customer View</a>`}<a class="side-menu-link" onclick="logout()" style="color:#dc2626">🚪 Logout</a><div class="sb-promo-box"><b>Digital India</b><small>Instant API & Manual</small></div></aside><main class="content-area">${body}</main></div><footer class="pp-footer"><span>🛡️ Secure</span><span>⚡ Fast</span><span>🇮🇳 Digital India</span></footer>`;
}

function render() {
  const root = $('#root');
  if (!root) return;
  if (me) saveRoute();
  if (!me) { root.innerHTML = authView(); return; }
  let body = dashView();
  if ((me.role === 'admin' || me.role === 'staff') && view === 'dash') body = adminPanelView();
  else if (view === 'service_detail') body = serviceDetailView();
  else if (view === 'orders') body = `<div class="sec-panel"><div class="sec-hdr orders"><span>🕒 Orders</span></div><div style="padding:12px">${ordersTable((D.orders||[]).filter(o => me.role === 'admin' || o.uid === me.id))}</div></div>`;
  else if (view === 'wallet') body = walletView();
  root.innerHTML = shell(body);
}

function dashView() {
  const myOrds = (D.orders || []).filter(o => me.role === 'admin' || o.uid === me.id);
  const vis = (D.services || []).filter(s => !s.archived && s.on !== false && (activeHub === 'all' || s.cat === activeHub));
  const apiList = vis.filter(s => s.isApi);
  const manualList = vis.filter(s => !s.isApi);
  return `
  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">💳</div><div><small>Wallet</small><b>${rupee(me.wallet)}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Orders</small><b>${myOrds.length}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending</small><b>${myOrds.filter(o=>o.status==='Pending').length}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">✅</div><div><small>Completed</small><b>${myOrds.filter(o=>o.status==='Completed').length}</b></div></div>
  </div>
  <div class="hub-row-v2">${HUB_TILES.map(t=>`<button class="hub-tile-v2 ${activeHub===t.id?'on':''}" onclick="activeHub='${t.id}';render()"><img src="${t.icon}"><span>${esc(t.label)}</span></button>`).join('')}</div>
  <section class="sec-panel"><div class="sec-hdr api"><span>⚡ Instant API Services (${apiList.length})</span></div><div class="api-body-wrap"><div class="api-grid-v2">${apiList.map(s=>`<div class="api-card-v2" onclick="selectedService=D.services.find(x=>x.id==='${s.id}');view='service_detail';render()"><div class="svc-row-v2"><div class="svc-ico-v2"><img src="${esc(s.icon)}"></div><div><b>${esc(s.name)}</b><small>${esc(s.serverLabel||'')}</small></div></div><div class="svc-foot-v2"><span class="badge-api-live">${rupee(finalPrice(s))}</span><button class="btn-apply-green">Apply →</button></div></div>`).join('')}</div><div class="api-promo-side"><div class="api-promo-check">✓</div><b>Instant API</b><span class="api-promo-pill">Auto-Refund</span></div></div></section>
  <section class="sec-panel"><div class="sec-hdr manual"><span>🛠️ Manual Services (${manualList.length})</span></div><div class="manual-grid-v2">${manualList.map((s,i)=>`<div class="manual-card-v2" style="--card-c:${CARD_COLORS[i%6]}" onclick="selectedService=D.services.find(x=>x.id==='${s.id}');view='service_detail';render()"><div class="svc-row-v2"><div class="svc-ico-v2"><img src="${esc(s.icon)}"></div><div><b>${esc(s.name)}</b><small>Admin Slip</small></div></div><div class="svc-foot-v2"><span class="tap-rate-lbl">${rupee(finalPrice(s))}</span><button class="btn-apply-col">Apply →</button></div></div>`).join('')}</div></section>`;
}

function serviceDetailView() {
  const s = selectedService; if (!s) return '';
  const fp = finalPrice(s);
  const low = me.role !== 'admin' && Number(me.wallet || 0) < fp;
  return `<div class="sd-layout"><div class="sd-panel"><div class="sd-hdr plum"><span>${esc(s.name)}</span><button class="sd-back-btn" onclick="view='dash';render()">← Back</button></div><div class="sd-body">${lastSubmitErr?`<div class="svc-err-box">❌ ${esc(lastSubmitErr)}</div>`:''}${lastSubmitMsg?`<div class="svc-ok-box">✅ ${esc(lastSubmitMsg)}</div>`:''}<div class="sd-form-grid">${(s.fields||[]).map((f,i)=>`<div class="sd-field"><label>${esc(f.label)}</label>${f.type==='dropdown'?`<select id="sf_${i}" class="sd-fill-select">${(f.opts||'').split(',').map(o=>`<option value="${esc(o)}">${esc(o)}</option>`).join('')}</select>`:`<input id="sf_${i}" class="sd-fill-input" type="${f.type||'text'}" placeholder="${esc(f.placeholder||'')}">`}</div>`).join('')}</div><div class="sd-action-bar"><div class="sd-price-cell">${rupee(fp)}</div><button id="sd_submit_btn" class="sd-submit-cell" onclick="submitOrder('${s.id}')" ${(low||isSubmitting)?'disabled':''}>${s.isApi?'⚡ Run API':'✈ Submit Order'}</button></div></div></div><div class="sd-panel"><div class="sd-hdr teal"><span>ⓘ Info</span></div><div class="sd-body"><div class="sd-warn-box">⚠️ Fail hone par paisa wallet me auto-refund hoga.</div></div></div></div>`;
}

async function submitOrder(id) {
  if (isSubmitting) return; isSubmitting = true; lastSubmitErr = ''; lastSubmitMsg = '';
  const s = D.services.find(x => x.id === id); const fp = finalPrice(s);
  const formData = {}, apiPayload = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    const val = f.type === 'file' ? (el.files && el.files[0] ? el.files[0].name : '') : String(el.value || '').trim();
    if (f.req && !val) { isSubmitting = false; lastSubmitErr = `${f.label} zaroori hai.`; return render(); }
    if (f.type === 'file' && el.files && el.files[0]) {
      formData[f.label] = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(el.files[0]); });
    } else formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }
  showSubmitWaitPopup('Aapka data submit ho gaya', 'Thoda wait kijiye, request process ho raha hai...');
  const ordId = nextId('ORD', 6);
  if (s.isApi && s.apiEndpoint) {
    const res = await fetchWithTimeout('/api/orders/api', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ uid: me.id, serviceId: s.id, serviceName: s.name, endpoint: s.apiEndpoint, payload: apiPayload, formData, orderId: ordId, price: fp }) }, 28000);
    const aj = await res.json().catch(() => ({ ok: false, error: 'API error' }));
    await syncRemote(false);
    if (res.ok && aj.ok) lastSubmitMsg = `Order #${ordId} API Completed.`;
    else lastSubmitErr = `API Error: ${aj.error || 'Failed'} — Auto-refunded.`;
  } else {
    const u = D.users.find(x => x.id === me.id) || me;
    u.wallet = Math.max(0, Number(u.wallet || 0) - fp); me.wallet = u.wallet;
    D.orders.unshift({ id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price: fp, formData, isApi: false, status: 'Pending', t: now() });
    await syncRemote(true, { adminWalletAdjust: true });
    lastSubmitMsg = `Order #${ordId} Admin queue me bhej diya gaya hai.`;
  }
  closePopupModal(); isSubmitting = false; view = 'orders'; render();
}

function adminPanelView() {
  const S = D.settings || {};
  const tabs = [['orders', 'Orders'], ['web_settings', 'Welcome Popup & Settings']];
  return `<div class="admin-tabs">${tabs.map(([id,l])=>`<button class="admin-tab-btn ${adminTab===id?'on':''}" onclick="adminTab='${id}';render()">${l}</button>`).join('')}</div>` + (adminTab === 'web_settings' ? `<div class="card"><h3>Welcome Popup Settings</h3><label>Title</label><input id="wp_t" value="${esc(S.welcomePopupTitle||'')}"><label>Message</label><textarea id="wp_m">${esc(S.welcomePopupMsg||'')}</textarea><label>Enabled</label><select id="wp_e"><option value="1" ${S.welcomePopupEnabled!==false?'selected':''}>ON</option><option value="0" ${S.welcomePopupEnabled===false?'selected':''}>OFF</option></select><button class="btn g" style="margin-top:10px" onclick="saveWelcomeCfg()">Save</button></div>` : `<div class="sec-panel"><div class="sec-hdr orders"><span>Orders Queue</span></div><div class="tw"><table><tr><th>ID</th><th>User</th><th>Service</th><th>Type</th><th>Status</th><th>Action</th></tr>${(D.orders||[]).map(o=>`<tr><td>#${esc(o.id)}</td><td>${esc(o.uname)}</td><td>${esc(o.sname)}</td><td>${o.isApi?'API':'Manual'}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td><td>${!o.isApi?`<button class="btn s g" onclick="openSlipModal('${o.id}')">Success + Slip</button> <button class="btn s r" onclick="rejectOrderModal('${o.id}')">Reject</button>`:'-'}</td></tr>`).join('')}</table></div></div>`);
}

async function saveWelcomeCfg() {
  await syncRemote(false);
  D.settings.welcomePopupTitle = $('#wp_t').value.trim();
  D.settings.welcomePopupMsg = $('#wp_m').value.trim();
  D.settings.welcomePopupEnabled = $('#wp_e').value === '1';
  await syncRemote(true); toast('Saved'); render();
}

function openSlipModal(id) {
  openPopupModal(`<h3>Slip / PDF Upload (#${esc(id)})</h3><input id="slip_f" type="file" accept=".jpg,.jpeg,.png,.pdf"><button class="btn g" style="width:100%;margin-top:10px" onclick="saveSlip('${esc(id)}')">Complete & Send</button>`);
}
async function saveSlip(id) {
  const f = $('#slip_f').files && $('#slip_f').files[0];
  let data = '';
  if (f) data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); });
  await syncRemote(false);
  const o = D.orders.find(x => x.id === id);
  if (o) { o.status = 'Completed'; if (data) { o.resultImage = data; o.resultFileName = f.name; } }
  await syncRemote(true); closePopupModal(); render();
}
async function rejectOrderModal(id) {
  const reason = prompt('Reject reason:'); if (reason === null) return;
  await syncRemote(false);
  const o = D.orders.find(x => x.id === id);
  if (o && o.status !== 'Rejected') {
    const u = D.users.find(x => x.id === o.uid);
    if (u) u.wallet = Number(u.wallet || 0) + Number(o.price || 0);
    o.status = 'Rejected'; o.rejectReason = reason || 'Rejected';
  }
  await syncRemote(true, { adminWalletAdjust: true }); render();
}

function walletView() {
  return `<div class="card"><h3>Wallet: ${rupee(me.wallet)}</h3><label>Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="margin-top:8px" onclick="startRazorpayPayment()">⚡ Razorpay Add</button><div id="wal_err" class="svc-err-box" style="display:none"></div><hr style="margin:12px 0"><label>UPI ID: <b>${esc(D.settings.upi||'merchant@upi')}</b> — UTR</label><input id="upi_utr" placeholder="UTR number"><button class="btn" style="margin-top:8px" onclick="submitUtr()">Submit UTR</button></div>`;
}
async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0));
  if (amt < 1) return toast('Amount dalein');
  const res = await fetch('/api/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: amt, uid: me.id }) });
  const order = await res.json().catch(() => ({}));
  if (!res.ok || !order.orderId) { const b = $('#wal_err'); b.style.display = 'block'; b.textContent = '❌ ' + (order.error || 'Razorpay error'); return; }
  new window.Razorpay({
    key: order.keyId, amount: order.amount, currency: 'INR', name: D.settings.title, order_id: order.orderId,
    handler: async resp => {
      const vr = await fetch('/api/verify-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...resp, uid: me.id }) });
      const vj = await vr.json().catch(() => ({}));
      if (vr.ok && vj.ok) { await syncRemote(false); toast('Added!'); render(); }
    }
  }).open();
}
async function submitUtr() {
  const amt = Math.round(Number($('#rzp_amt').value || 0)), utr = ($('#upi_utr').value || '').trim();
  if (amt < 1 || !utr) return toast('Amount aur UTR dalein');
  await syncRemote(false);
  D.pays.unshift({ id: nextId('PAY', 5), uid: me.id, uname: me.u, amt, utr, status: 'Pending', t: now() });
  await syncRemote(true); toast('UTR sent'); render();
}

function ordersTable(list) {
  return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Type</th><th>Price</th><th>Status</th><th>Slip / Reason</th></tr>${list.map(o => {
    const safe = (o.resultImage && /^(data:image\/|data:application\/pdf;)/i.test(o.resultImage)) ? o.resultImage : '';
    const extra = o.status === 'Rejected' ? `<span style="color:#dc2626">${esc(o.rejectReason||o.errorMsg||'Rejected')}</span>` : safe ? `<a href="${safe}" download="${esc(o.resultFileName||'slip.png')}" class="btn s g">⬇ Download</a>` : '-';
    return `<tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td>${o.isApi?'API':'Manual'}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td><td>${extra}</td></tr>`;
  }).join('')}</table></div>` : '<p style="padding:12px">No orders</p>';
}

window.addEventListener('DOMContentLoaded', init);
