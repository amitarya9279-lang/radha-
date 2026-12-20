const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const DEFAULT_CATEGORIES = [
  { id: 'pan', name: 'PAN Card', icon: '💳' },
  { id: 'vehicle', name: 'Vehical / RC / DL', icon: '🚗' },
  { id: 'voter', name: 'Voter', icon: '🗳️' },
  { id: 'farmer', name: 'Farmer / DBT', icon: '🌾' },
  { id: 'exam', name: 'LL Exam & Cert', icon: '📜' },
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
    price: 60,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam',
    placement: 'main',
    serverLabel: 'SUPER FAST SERVER — AUTO',
    badge: 'FAST',
    sortOrder: 1,
    deliveryTime: '10 Min',
    desc: 'Data apne aap submit hota hai. Reject par poora paisa turant wallet me wapas.',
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
      '01011990 type karein — apne aap 01-01-1990 ho jayega.',
      'Reject hone par poora paisa turant wallet me wapas aa jayega.'
    ]
  },
  {
    id: 'SRV0010',
    name: 'PAN Card Info',
    price: 20,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan',
    placement: 'main',
    serverLabel: 'Instant PAN Verify',
    badge: 'FAST',
    sortOrder: 10,
    deliveryTime: 'Instant',
    desc: 'Instant name, DOB aur PAN status verify',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', type: 'text', placeholder: 'ABCDE1234F', req: true }],
    instructions: ['5 letters + 4 digits + 1 letter sahi darj karein.', 'Reject hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0011',
    name: 'PAN Apply Correction',
    price: 150,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan',
    placement: 'main',
    serverLabel: 'EKYC / Form 49A',
    badge: 'HOT',
    sortOrder: 11,
    deliveryTime: 'Fast',
    desc: 'Naya PAN ya Correction apply karein (EKYC / Form 49A)',
    on: true, visCust: true, visStaff: true, archived: false,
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
    id: 'SRV0012',
    name: 'PAN Find',
    price: 30,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan',
    placement: 'main',
    serverLabel: 'Server 1, Server 2, Server 3, Server 4',
    badge: 'FAST',
    sortOrder: 12,
    deliveryTime: 'Instant',
    desc: 'Reference / ID daalein, linked PAN turant milega',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'ID / Reference Number', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
    instructions: ['Charge sirf PAN milne par kattega.', 'Reject hone par paisa wallet me auto-refund hoga.']
  },
  {
    id: 'SRV0013',
    name: 'PAN Details',
    price: 20,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan',
    placement: 'main',
    serverLabel: 'Server 1',
    badge: 'FAST',
    sortOrder: 13,
    deliveryTime: 'Instant',
    desc: 'PAN number daalein - naam, pita ka naam, DOB, gender turant',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'PAN Number', type: 'text', placeholder: 'ABCDE1234F', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'Haan - Customer samne hai aur sahmati di hai', req: true }
    ],
    instructions: ['Record na mile to Rs 0.', 'Customer ki sahmati zaroori hai.']
  },
  {
    id: 'SRV0014',
    name: 'PAN Card Print',
    price: 10,
    discount: 0,
    commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan',
    placement: 'main',
    serverLabel: 'Instant PAN Print',
    badge: 'FAST',
    sortOrder: 14,
    deliveryTime: 'Instant',
    desc: 'PAN number daalein aur apna PAN Card turant print karein',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'PAN Number', type: 'text', placeholder: 'Enter PAN Number', req: true }],
    instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke liye uplabdh hoga.']
  }
];

const HUB_TILES = [
  { id: 'pan', label: 'PAN Card', tone: 'hub-pan', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png' },
  { id: 'vehicle', label: 'Vehical', tone: 'hub-veh', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png' },
  { id: 'voter', label: 'Voter', tone: 'hub-vot', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png' },
  { id: 'farmer', label: 'Farmer', tone: 'hub-frm', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png' },
  { id: 'exam', label: 'LL Exam', tone: 'hub-exm', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png' },
  { id: 'print', label: 'Print', tone: 'hub-prt', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Printer/3D/printer_3d.png' },
  { id: 'pdf', label: 'PDF', tone: 'hub-pdf', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png' },
  { id: 'all', label: 'All Services', tone: 'hub-all', icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Sparkles/3D/sparkles_3d.png' }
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
    loginTag: 'INDIA - NO 1 PRINT PORTAL', loginWelcome: 'Welcome back to',
    loginHeading: '👤 Member Login', loginSub: 'Apne Customer Account me Login Karein',
    loginPills: '⚡ Instant Download & Live Tracking\n💳 Razorpay Auto Wallet Top-Up (UPI / QR)\n🛡️ 100% Encrypted Customer Data\n↩ Reject hone par Instant Auto Refund'
  }
};

let me = null, view = 'dash', activeTab = 'in', searchKw = '', curCat = 'all', activeHub = 'pan', rzpReady = false;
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

function logActivity(action) {
  if (!D.logs) D.logs = [];
  D.logs.unshift({ t: now(), by: me ? `${me.name} (${me.role})` : 'System', action });
  if (D.logs.length > 150) D.logs.length = 150;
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
  const existingIds = new Set(D.services.map(s => s && s.id));
  SEED_SERVICES.forEach(seed => {
    if (!existingIds.has(seed.id)) D.services.push(JSON.parse(JSON.stringify(seed)));
  });
}

function adoptState(data, r) {
  D = data; D.rev = r;
  if (!D.patches) D.patches = [];
  if (!D.complaints) D.complaints = [];
  if (!D.logs) D.logs = [];
  if (!D.categories || !D.categories.length) D.categories = DEFAULT_CATEGORIES.slice();
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();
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
        ${list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:#16a34a;font-weight:800">Open →</span></div>`).join('')}
      </div>
    </div>
  </div>`;
  setTimeout(() => { const el = $('#sm_q'); if (el) el.focus(); }, 40);
}
function filterSearchModal(q) {
  const k = (q || '').toLowerCase().trim();
  const list = D.services.filter(s => s.on && !s.archived && s.name.toLowerCase().includes(k));
  const box = $('#sm_list');
  if (box) box.innerHTML = list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:#16a34a;font-weight:800">Open →</span></div>`).join('') || '<p style="padding:12px;color:var(--mut);text-align:center">Koi service nahi mili</p>';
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
  const pills = (S.loginPills || '⚡ Instant Download & Live Tracking\n💳 Razorpay Auto Wallet Top-Up\n🛡️ Secure Data\n↩ Auto Refund on Reject').split('\n').filter(Boolean);
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="login-stage">
    <div class="stage-left">
      <div>
        <div class="hero-tag">${esc(S.loginTag || 'INDIA - NO 1 PRINT PORTAL')}</div>
        <div style="opacity:.85;font-size:14px">${esc(S.loginWelcome || 'Welcome back to')}</div>
        <h1 style="font-size:32px;margin:4px 0 8px">${esc(S.title || 'PDF PRINT PORTAL')}</h1>
        <p style="opacity:.88">${esc(S.sub || '')}</p>
        ${pills.map(p => `<div class="feature-pill">${esc(p)}</div>`).join('')}
      </div>
      <div style="display:flex;gap:14px;font-weight:800;font-size:13px">
        <div>👥 ${D.users.filter(u => u.role === 'customer').length} Members</div>
        <div>📦 ${D.orders.length} Orders</div>
        <div>🟢 24×7 Live</div>
      </div>
    </div>
    <div class="stage-right">
      <h2 style="margin-bottom:4px">${esc(S.loginHeading || '👤 Member Login')}</h2>
      <p style="color:var(--mut);font-size:12px;margin-bottom:10px">${esc(S.loginSub || 'Apne Customer Account me Login Karein')}</p>
      <div class="sub-tabs">
        <button class="${activeTab === 'in' ? 'on' : ''}" onclick="activeTab='in';render()">➔ Login</button>
        <button class="${activeTab === 'up' ? 'on' : ''}" onclick="activeTab='up';render()">+ Naya Account</button>
      </div>
      ${activeTab === 'in' ? `
        <label>Mobile / Username</label><input id="u_name" placeholder="Mobile Number ya Username">
        <label>Password</label><input id="u_pass" type="password" placeholder="Password" onkeydown="if(event.key==='Enter')custLogin()">
        <div class="captcha-container"><span>${cap.a} + ${cap.b} = ?</span><input id="u_cap" inputmode="numeric" placeholder="Answer"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
        <button class="btn" style="width:100%;padding:11px" onclick="custLogin()">🔒 Captcha Verify & Login</button>
      ` : `
        <label>Full Name</label><input id="reg_n" placeholder="Poora Naam">
        <label>Mobile (10 Digit)</label><input id="reg_m" inputmode="numeric" placeholder="Mobile Number">
        <label>Username</label><input id="reg_u" placeholder="Unique username">
        <label>Password (min 8)</label><input id="reg_p" type="password" placeholder="Password">
        <div class="captcha-container"><span>${cap.a} + ${cap.b} = ?</span><input id="u_cap" inputmode="numeric" placeholder="Answer"><button class="btn s dark" onclick="newCap();render()">↻</button></div>
        <button class="btn g" style="width:100%;padding:11px" onclick="custReg()">Naya Account Banayein</button>
      `}
      <div style="text-align:center;margin-top:14px"><a onclick="secretModal=true;render()" style="font-size:11px;color:var(--mut)">⚡ System Gateway</a></div>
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
  const nc = { id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer', hash: await hash(p), wallet: 0, loginCount: 1, lastLogin: now(), created: now() };
  D.users.push(nc); logActivity('New customer registered: ' + nc.u); await syncRemote(true);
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
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="portal-top-strip">
    <nav class="jkhm">
      <button class="jkhm-b" style="--c1:#f97316;--c2:#ea580c" onclick="activeHub='voter';view='dash';render()"><span class="jkhm-i"><i class="fas fa-id-card"></i></span>Voter</button>
      <button class="jkhm-b" style="--c1:#0891b2;--c2:#0e7490" onclick="activeHub='vehicle';view='dash';render()"><span class="jkhm-i"><i class="fas fa-car"></i></span>Vehical</button>
      <button class="jkhm-b" style="--c1:#2563eb;--c2:#1d4ed8" onclick="activeHub='pan';view='dash';render()"><span class="jkhm-i"><i class="fas fa-credit-card"></i></span>PAN Card</button>
      <button class="jkhm-b" style="--c1:#16a34a;--c2:#15803d" onclick="activeHub='farmer';view='dash';render()"><span class="jkhm-i"><i class="fas fa-tractor"></i></span>Farmer</button>
      <button class="jkhm-b" style="--c1:#8b5cf6;--c2:#6d28d9" onclick="activeHub='exam';view='dash';render()"><span class="jkhm-i"><i class="fas fa-scroll"></i></span>LL Exam</button>
    </nav>
    <div class="head-right">
      ${isCust ? `<span class="wal-pill" onclick="view='wallet';render()">💳 ${rupee(me.wallet)}</span>` : ''}
      <button class="btn s dark" onclick="toggleTheme()">${isDark ? '☀️ Light' : '🌙 Dark'}</button>
      <div class="user-head-tag">👤 ${esc(me.name)} (${esc(me.id)})</div>
    </div>
  </div>
  <div class="main-layout">
    <aside class="left-bar">
      <div class="sb-row"><button class="sb-dash" onclick="view='dash';render()">⊞ Dashboard</button></div>
      ${isCust ? `<div class="sb-wal" onclick="view='wallet';render()"><div><small style="opacity:.8">Balance</small><br><b style="font-size:16px">${rupee(me.wallet)}</b></div><span class="btn s" style="background:#fff;color:#059669">+ Add</span></div>` : ''}
      <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard</a>
      <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders Queue</a>
      ${isCust ? `<a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet / Add Money</a>` : ''}
      ${isAdmin ? `
        <div class="sb-hdr">MASTER CONTROL</div>
        <a class="side-menu-link ${view==='manage_services'?'on':''}" onclick="view='manage_services';render()">⚙️ Services & Layout Builder</a>
        <a class="side-menu-link ${view==='categories'?'on':''}" onclick="view='categories';render()">🗂️ Categories & Subcat</a>
        <a class="side-menu-link ${view==='staff'?'on':''}" onclick="view='staff';render()">🪪 Staff & Permissions</a>
        <a class="side-menu-link ${view==='users_track'?'on':''}" onclick="view='users_track';render()">👥 Customers & Wallets</a>
        <a class="side-menu-link ${view==='payments'?'on':''}" onclick="view='payments';render()">💰 UTR Verification Queue (${D.pays.filter(p=>p.status==='Pending').length})</a>
        <a class="side-menu-link ${view==='portal_settings'?'on':''}" onclick="view='portal_settings';render()">💳 Portal, Login & Payment</a>
        <a class="side-menu-link ${view==='notice_settings'?'on':''}" onclick="view='notice_settings';render()">📢 Ticker & Popup Notice</a>
        <a class="side-menu-link ${view==='alerts_settings'?'on':''}" onclick="view='alerts_settings';render()">🔔 Telegram / WhatsApp Alerts</a>
        <a class="side-menu-link ${view==='patches'?'on':''}" onclick="view='patches';render()">💻 Live Code & CSS Customizer (${(D.patches||[]).length})</a>
        <a class="side-menu-link ${view==='reports'?'on':''}" onclick="view='reports';render()">📊 Reports & Backup</a>
        <a class="side-menu-link ${view==='logs'?'on':''}" onclick="view='logs';render()">🧾 Activity Logs</a>
      ` : ''}
      <a class="side-menu-link ${view==='complaints'?'on':''}" onclick="view='complaints';render()">🎧 Complaints Desk (${D.complaints.filter(c=>c.status==='Open').length})</a>
      <a class="side-menu-link ${view==='profile'?'on':''}" onclick="view='profile';render()">🔑 Profile / Password</a>
      <a class="side-menu-link" onclick="logout()" style="color:#f87171;margin-top:10px">🚪 Logout</a>
    </aside>
    <main class="content-area">${body}</main>
  </div>`;
}

const ADMIN_ONLY_VIEWS = ['manage_services', 'categories', 'staff', 'users_track', 'payments', 'portal_settings', 'notice_settings', 'alerts_settings', 'patches', 'reports', 'logs'];
function getViewContent() {
  if (ADMIN_ONLY_VIEWS.includes(view) && me.role !== 'admin') return dashView();
  switch (view) {
    case 'dash': return dashView();
    case 'orders': return ordersView();
    case 'service_detail': return serviceDetailView();
    case 'wallet': return walletView();
    case 'manage_services': return manageServicesView();
    case 'categories': return categoriesView();
    case 'staff': return staffView();
    case 'users_track': return usersTrackingView();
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
  const hubServices = activeHub === 'all'
    ? allVis
    : allVis.filter(s => (s.cat || '').toLowerCase() === activeHub);

  if (isAdmin) {
    return `${dashStats()}
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
      <button class="btn" onclick="view='manage_services';render()">⚙️ Services & Layout</button>
      <button class="btn o" onclick="view='payments';render()">💰 UTR Queue</button>
      <button class="btn g" onclick="view='alerts_settings';render()">🔔 Alerts</button>
      <button class="btn" style="background:#6366f1" onclick="view='notice_settings';render()">📢 Ticker & Popup</button>
      <button class="btn dark" onclick="view='portal_settings';render()">✏️ Edit Login Page</button>
    </div>
    <div class="card"><h3 style="margin-bottom:10px">⏳ Pending Orders</h3>${ordersTable(D.orders.filter(o => o.status === 'Pending'))}</div>
    <div class="card"><h3 style="margin-bottom:10px">💰 UTR Payments Waiting</h3>${D.pays.filter(p => p.status === 'Pending').map(p => `<div style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between"><span><b>₹${p.amt}</b> — ${esc(p.uname)} (${esc(p.utr)})</span><button class="btn s g" onclick="verifyPay('${p.id}',1)">Approve</button></div>`).join('') || '<p style="color:var(--mut)">Koi payment pending nahi</p>'}</div>`;
  }

  return `${dashStats()}
  <div class="jkt-row"><div class="jkt-lab">🔍 SEARCH</div><div class="jss-box" onclick="openSearchModal()"><i class="fas fa-search"></i><span>Yahan service ka naam dhoondhein...</span><kbd>Ctrl K</kbd></div></div>

  <div class="hub-3d-grid">
    ${HUB_TILES.map(t => `
      <button class="hub-3d-tile ${t.tone} ${activeHub === t.id ? 'on' : ''}" onclick="activeHub='${t.id}';render()">
        <span class="hub-3d-ico"><img src="${t.icon}" alt="${esc(t.label)}"></span>
        <span class="hub-3d-lbl">${esc(t.label)}</span>
      </button>
    `).join('')}
  </div>

  <div class="card hub-panel-card">
    <div class="hub-panel-head">
      <div>
        <span class="tag CODE-TAG">3D HUB</span>
        <h3 style="display:inline-block;margin-left:8px">${esc((HUB_TILES.find(x => x.id === activeHub) || HUB_TILES[7]).label)} Services (${hubServices.length})</h3>
      </div>
      <small style="color:var(--mut)">Tap karke rate & form dekhein</small>
    </div>

    <div class="hub-sub-row">
      ${hubServices.map(s => `
        <button class="hub-sub-chip" onclick="openServiceDetail('${s.id}')">
          <span>${esc(s.name)}</span>
          <small>Open →</small>
        </button>
      `).join('') || '<span style="color:var(--mut)">Is hub me koi service nahi hai</span>'}
    </div>

    <div class="gdsd-grid" style="margin-top:12px;margin-bottom:0">
      ${hubServices.map(s => `
        <div class="gdsd-card" onclick="openServiceDetail('${s.id}')">
          <div class="gdsd-row">
            <div class="gdsd-ico">${s.icon && (s.icon.startsWith('http') || s.icon.startsWith('data:')) ? `<img src="${s.icon}">` : esc(s.icon || '📄')}</div>
            <div><b style="font-size:13.5px">${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.serverLabel || s.deliveryTime || 'Tap for rate')}</small></div>
          </div>
          <div class="gdsd-foot">
            <span style="color:var(--mut);font-size:11.5px;font-weight:700">Tap to view rate</span>
            <span class="btn s">Apply →</span>
          </div>
        </div>
      `).join('')}
    </div>
  </div>

  <div class="card"><h3 style="margin-bottom:10px">Recent Orders</h3>${ordersTable(myOrders().slice(0, 6))}</div>`;
}

function dashStats() {
  const o = myOrders(), cnt = s => o.filter(x => x.status === s).length;
  const today = new Date().toLocaleDateString('en-IN');
  if (me.role === 'customer') {
    return `<div class="stat-grid">
      <div class="stat ok"><small>Wallet Balance</small><b>${rupee(me.wallet)}</b></div>
      <div class="stat inf"><small>Total Orders</small><b>${o.length}</b></div>
      <div class="stat warn"><small>Pending</small><b>${cnt('Pending')}</b></div>
      <div class="stat ok"><small>Completed</small><b>${cnt('Completed')}</b></div>
    </div>`;
  }
  const rev = D.orders.filter(x => x.status === 'Completed').reduce((a, x) => a + Number(x.price || 0), 0);
  const totalBal = D.users.filter(u => u.role === 'customer').reduce((a, u) => a + Number(u.wallet || 0), 0);
  return `<div class="stat-grid">
    <div class="stat ok"><small>Revenue (Completed)</small><b>${rupee(rev)}</b></div>
    <div class="stat inf"><small>Orders Today</small><b>${D.orders.filter(x => String(x.t).startsWith(today)).length}</b></div>
    <div class="stat warn"><small>Pending Orders</small><b>${cnt('Pending')}</b></div>
    <div class="stat inf"><small>Customers</small><b>${D.users.filter(u => u.role === 'customer').length}</b></div>
    <div class="stat warn"><small>Payments to Verify</small><b>${D.pays.filter(p => p.status === 'Pending').length}</b></div>
    <div class="stat bad"><small>Open Complaints</small><b>${D.complaints.filter(c => c.status === 'Open').length}</b></div>
    <div class="stat ok"><small>Total Customer Wallets</small><b>${rupee(totalBal)}</b></div>
  </div>`;
}

const myOrders = () => me.role === 'admin' ? D.orders : me.role === 'staff' ? ((me.services||[]).includes('ALL') ? D.orders : D.orders.filter(o => (me.services||[]).includes(o.sid))) : D.orders.filter(o => o.uid === me.id);
function openServiceDetail(id) { selectedService = D.services.find(x => x.id === id); view = 'service_detail'; render(); }

function serviceDetailView() {
  const s = selectedService; if (!s) return '<div class="card">Service nahi mili</div>';
  const fp = finalPrice(s), low = me.wallet < fp;
  const catSiblings = D.services.filter(x => x.on !== false && !x.archived && x.cat === s.cat);

  if (s.id === 'SRV0009') {
    const recent = myOrders().filter(o => o.sid === 'SRV0009').slice(0, 10);
    return `<button class="btn s dark" style="margin-bottom:12px" onclick="view='dash';render()">← Back</button>
    <div style="background:linear-gradient(135deg,#ff4500,#ff8c00);color:#fff;border-radius:20px;padding:22px;margin-bottom:18px;box-shadow:0 12px 28px rgba(255,69,0,.28)">
      <span style="display:inline-block;background:#facc15;color:#422006;font-weight:900;font-size:11px;padding:4px 12px;border-radius:99px;margin-bottom:8px">⚡ ${esc(s.serverLabel || 'SUPER FAST SERVER — AUTO')}</span>
      <h2 style="font-size:24px;margin-bottom:6px">${esc(s.name)} — ${rupee(fp)}</h2>
      <p style="opacity:.95;font-size:13.5px;margin-bottom:10px">${esc(s.desc || '')}</p>
    </div>
    <div class="two" style="align-items:start">
      <div class="card" style="border-radius:18px;padding:20px">
        <h3 style="margin-bottom:10px">⚡ Super Fast — Data Lagaiye</h3>
        ${(s.fields || []).map((f, i) => `
          <label>${esc(f.label)} ${f.req ? '<span style="color:#dc2626">*</span>' : '<span style="background:#fef08a;color:#422006;padding:1px 6px;border-radius:4px;font-size:10px">optional</span>'}</label>
          ${f.type === 'dropdown' ? `<select id="sf_${i}">${(f.opts || '').split(',').map(o => `<option value="${esc(o.trim().startsWith('--')?'':o.trim())}">${esc(o.trim())}</option>`).join('')}</select>`
            : f.type === 'file' ? `<input id="sf_${i}" type="file" accept=".jpg,.jpeg,.png,.gif,.pdf">`
            : f.label.toLowerCase().includes('birth') ? `<input id="sf_${i}" type="text" maxlength="10" placeholder="${esc(f.placeholder || 'DD-MM-YYYY')}" oninput="let v=this.value.replace(/\\D/g,'').slice(0,8);if(v.length>4)v=v.slice(0,2)+'-'+v.slice(2,4)+'-'+v.slice(4);else if(v.length>2)v=v.slice(0,2)+'-'+v.slice(2);this.value=v;">`
            : `<input id="sf_${i}" type="${f.type || 'text'}" placeholder="${esc(f.placeholder || '')}">`}
        `).join('')}
        <div class="two" style="margin:14px 0 10px;gap:10px">
          <div style="background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:12px"><small style="color:var(--mut);font-weight:700">WALLET BALANCE</small><div style="font-size:18px;font-weight:900;margin-top:2px">${rupee(me.wallet)}</div></div>
          <div style="background:var(--surface-2);border:1px solid var(--border);border-radius:12px;padding:12px"><small style="color:var(--mut);font-weight:700">SUPER FAST CHARGE</small><div style="font-size:18px;font-weight:900;color:#dc2626;margin-top:2px">${rupee(fp)}</div></div>
        </div>
        ${low ? `<p style="color:#dc2626;font-weight:700;margin-bottom:8px">Wallet balance kam hai (${rupee(me.wallet)}).</p>` : ''}
        <button class="btn" style="width:100%;padding:13px;font-size:15px;border-radius:12px;background:linear-gradient(135deg,#ea580c,#c2410c)" onclick="submitOrder('${s.id}')" ${low ? 'disabled' : ''}>⚡ Submit — Super Fast (${rupee(fp)})</button>
      </div>
      <div class="card" style="border-radius:18px;padding:20px">
        <h3 style="margin-bottom:10px">⏱ Aapki Recent 10 Advance Requests</h3>
        <div class="tw"><table>
          <tr><th>Date</th><th>App No</th><th>Status</th><th>Receiving / Wajah</th></tr>
          ${recent.map(o => `<tr>
            <td>${esc(String(o.t||'').split(',')[0])}</td>
            <td><b>${esc((o.formData && o.formData['Application Number']) || o.id)}</b></td>
            <td><span class="tag ${o.status}">${o.status}</span></td>
            <td>${o.file ? `<a class="btn s o" href="${o.file}" download="${esc(o.fname||'file')}">⬇ Download</a>` : '-'}</td>
          </tr>`).join('') || '<tr><td colspan="4" style="text-align:center;color:var(--mut);padding:16px">Abhi koi request nahi</td></tr>'}
        </table></div>
      </div>
    </div>`;
  }

  return `<button class="btn s dark" style="margin-bottom:12px" onclick="view='dash';render()">← Back</button>
  ${catSiblings.length > 1 ? `<div class="hub-sub-row" style="margin-bottom:12px">${catSiblings.map(x => `<button class="hub-sub-chip ${x.id===s.id?'on':''}" onclick="openServiceDetail('${x.id}')"><span>${esc(x.name)}</span></button>`).join('')}</div>` : ''}
  <div class="two">
    <div class="card">
      <h3 style="margin-bottom:6px">${esc(s.name)} — <span style="color:#16a34a">${rupee(fp)}</span></h3>
      ${s.desc ? `<p style="color:var(--mut);margin-bottom:8px">${esc(s.desc)}</p>` : ''}
      ${s.deliveryTime ? `<span class="tag ON" style="margin-bottom:8px">⏱ Delivery: ${esc(s.deliveryTime)}</span>` : ''}
      ${(s.fields || []).map((f, i) => `
        <label>${esc(f.label)} ${f.req ? '<span style="color:#dc2626">*</span>' : '(Optional)'}</label>
        ${f.type === 'dropdown' ? `<select id="sf_${i}">${(f.opts || '').split(',').map(o => `<option>${esc(o.trim())}</option>`).join('')}</select>`
          : f.type === 'textarea' ? `<textarea id="sf_${i}" rows="2" placeholder="${esc(f.placeholder || '')}"></textarea>`
          : f.type === 'file' ? `<input id="sf_${i}" type="file">`
          : `<input id="sf_${i}" type="${f.type || 'text'}" placeholder="${esc(f.placeholder || '')}">`}
      `).join('')}
      ${low ? `<p style="color:#dc2626;font-weight:700;margin:8px 0">Wallet balance kam hai (${rupee(me.wallet)}).</p>` : ''}
      <button class="btn" style="width:100%;margin-top:12px" onclick="submitOrder('${s.id}')" ${low ? 'disabled' : ''}>✈ Submit Order (${rupee(fp)})</button>
    </div>
    <div class="card"><h3>⚠️ Instructions</h3><ul style="margin:10px 0 0 18px;line-height:1.7;color:var(--mut)">${(s.instructions || ['Sahi details darj karein.', 'Reject hone par paisa auto-refund hoga.']).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
  </div>`;
}

async function submitOrder(id) {
  await syncRemote(false);
  const s = D.services.find(x => x.id === id);
  if (!s || s.on === false || s.archived) return toast('Ye service abhi available nahi hai');
  const fp = finalPrice(s);
  if (me.wallet < fp) return toast('Balance kam hai');
  const formData = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (f.req && (f.type === 'file' ? !el.files[0] : !el.value.trim())) return toast(f.label + ' zaroori hai');
    formData[f.label] = f.type === 'file' && el.files[0]
      ? await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(el.files[0]); })
      : (el.value || '').trim();
  }
  me.wallet -= fp;
  const ordId = nextId('ORD', 6);
  D.orders.unshift({ id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price: fp, commission: Number(s.commission || 0), formData, status: 'Pending', assignedTo: '', t: now() });
  logActivity('New Order #' + ordId + ' (' + s.name + ')');
  if (!(await syncRemote(true))) { await syncRemote(false); render(); return toast('Order save nahi hua, dobara try karein'); }
  fetch('/api/notify-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `⚡ <b>Order #${ordId}</b>\n${s.name} — ₹${fp}\nBy: ${me.u}` }) });
  toast('Order submitted: #' + ordId); view = 'orders'; render();
}

function openSvcEditor(id = null) {
  editingSvcId = id;
  const s = id ? D.services.find(x => x.id === id) : null;
  svcFormFields = s ? JSON.parse(JSON.stringify(s.fields || [])) : [];
  window.svcFormFields = svcFormFields;
  svcFormIconData = s ? (s.icon || '📄') : '📄';
  view = 'manage_services';
  render();
  if (s) {
    setTimeout(() => {
      $('#sf_name').value = s.name || '';
      $('#sf_price').value = s.price || 0;
      $('#sf_disc').value = s.discount || 0;
      $('#sf_comm').value = s.commission || 0;
      $('#sf_place').value = s.placement || 'main';
      $('#sf_cat').value = s.cat || 'manual';
      $('#sf_subcat').value = s.subcat || '';
      $('#sf_acc').value = s.accordionGroup || '';
      $('#sf_srvlbl').value = s.serverLabel || s.servers || '';
      $('#sf_badge').value = s.badge || '';
      $('#sf_sort').value = s.sortOrder || 100;
      $('#sf_dtime').value = s.deliveryTime || '';
      $('#sf_emoji').value = (s.icon && !s.icon.startsWith('http') && !s.icon.startsWith('data:')) ? s.icon : '📄';
      $('#sf_iurl').value = (s.icon && s.icon.startsWith('http')) ? s.icon : '';
      $('#sf_desc').value = s.desc || '';
      $('#sf_fb').value = (s.fallbackUrls || []).join('\n');
      $('#sf_inst').value = (s.instructions || []).join('\n');
      $('#sf_on').checked = s.on !== false;
      $('#sf_vc').checked = s.visCust !== false;
      $('#sf_vs').checked = s.visStaff !== false;
      renderSvcFormFields();
    }, 30);
  }
}

function manageServicesView() {
  const list = D.services.filter(s => showArchivedSvc ? !!s.archived : !s.archived);
  return `
  <div class="card">
    <h3 style="margin-bottom:12px">${editingSvcId ? '✏️ Service Edit Karein' : '➕ Nayi Service Banayein'}</h3>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px">
      <div><label>Service Name *</label><input id="sf_name" placeholder="e.g. PAN Card Instant"></div>
      <div><label>Price / Cost (₹)</label><input id="sf_price" type="number" value="0"></div>
      <div><label>Discount (₹)</label><input id="sf_disc" type="number" value="0"></div>
      <div><label>Staff Commission (₹)</label><input id="sf_comm" type="number" value="0"></div>
      <div><label>Placement</label><select id="sf_place"><option value="main">Main Services Grid</option><option value="quick">Quick Services</option><option value="multi">Multi-Server</option><option value="top">Top</option><option value="premium">Premium</option></select></div>
      <div><label>Filter Category (chip)</label><select id="sf_cat">${(D.categories||[]).map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('')}</select></div>
      <div><label>Subcategory</label><input id="sf_subcat" placeholder="Optional"></div>
      <div><label>Accordion Group</label><input id="sf_acc" placeholder="e.g. RC PDF"></div>
      <div><label>Server Label</label><input id="sf_srvlbl" placeholder="e.g. Server 2 / HD / OTP"></div>
      <div><label>Badge</label><select id="sf_badge"><option value="">(none)</option><option value="NEW">NEW</option><option value="HOT">HOT</option><option value="LIVE">LIVE</option><option value="FAST">FAST</option></select></div>
      <div><label>Sort Order</label><input id="sf_sort" type="number" value="100"></div>
      <div><label>Delivery Time</label><input id="sf_dtime" placeholder="e.g. 10 Min / Instant"></div>
      <div><label>Emoji Icon</label><input id="sf_emoji" value="📄"></div>
    </div>
    <div class="two" style="margin-top:8px">
      <div><label>3D Icon URL (https://...)</label><input id="sf_iurl" placeholder="https://.../icon.png"></div>
      <div><label>Ya Icon Image Upload Karein</label><input type="file" accept="image/*" onchange="uploadSvcIcon(this)"></div>
    </div>
    <label>Description</label><input id="sf_desc" placeholder="Short service description...">
    <label>Fallback Server Endpoints</label><textarea id="sf_fb" rows="2"></textarea>
    <label>Instructions (ek line = ek point)</label><textarea id="sf_inst" rows="3"></textarea>
    <div style="margin-top:12px">
      <label>Customer Form Fields</label>
      <div id="svc_f_list" style="margin-top:6px"></div>
      <button class="btn s" style="margin-top:6px" onclick="svcFormFields.push({label:'',type:'text',opts:'',placeholder:'',req:true});renderSvcFormFields()">+ Field Jodein</button>
    </div>
    <div style="display:flex;gap:18px;flex-wrap:wrap;margin:14px 0">
      <label><input type="checkbox" id="sf_on" checked style="width:auto"> Service ON</label>
      <label><input type="checkbox" id="sf_vc" checked style="width:auto"> Customer ko dikhe</label>
      <label><input type="checkbox" id="sf_vs" checked style="width:auto"> Staff ko dikhe</label>
    </div>
    <div style="display:flex;gap:8px;justify-content:flex-end">
      ${editingSvcId ? `<button class="btn dark" onclick="editingSvcId=null;svcFormFields=[];window.svcFormFields=svcFormFields;render()">Cancel</button>` : ''}
      <button class="btn g" onclick="saveServiceFull()">💾 Save Service</button>
    </div>
  </div>
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
      <h3>${showArchivedSvc ? 'Archived Services' : 'Active Services'} (${list.length})</h3>
      <button class="btn s dark" onclick="showArchivedSvc=!showArchivedSvc;render()">${showArchivedSvc ? 'Active Dekhein' : 'Archived Dekhein'}</button>
    </div>
    <div class="tw"><table>
      <tr><th>ID</th><th>Name</th><th>Cat</th><th>Price</th><th>Status</th><th>Action</th></tr>
      ${list.map(s => `<tr>
        <td><b>${s.id}</b></td><td>${esc(s.name)}</td><td>${esc(s.cat||'')}</td><td>${rupee(finalPrice(s))}</td>
        <td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'HIDDEN'}</span></td>
        <td>
          <button class="btn s" onclick="openSvcEditor('${s.id}')">Edit</button>
          <button class="btn s ${s.on!==false?'dark':'g'}" onclick="toggleSvcOn('${s.id}')">${s.on!==false?'Disable':'Enable'}</button>
          <button class="btn s o" onclick="toggleSvcArchive('${s.id}')">${s.archived?'Restore':'Archive'}</button>
          <button class="btn s r" onclick="deleteSvcSafe('${s.id}')">Delete</button>
        </td>
      </tr>`).join('')}
    </table></div>
  </div>`;
}

function renderSvcFormFields() {
  window.svcFormFields = svcFormFields;
  const box = $('#svc_f_list'); if (!box) return;
  box.innerHTML = svcFormFields.map((f, i) => `
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px;padding:8px;border:1px solid var(--border);border-radius:10px">
      <input style="flex:1;min-width:130px" placeholder="Field Label" value="${esc(f.label)}" oninput="svcFormFields[${i}].label=this.value">
      <select style="width:120px" onchange="svcFormFields[${i}].type=this.value">
        ${['text','number','password','date','dropdown','file','textarea'].map(t => `<option value="${t}" ${f.type===t?'selected':''}>${t}</option>`).join('')}
      </select>
      <input style="flex:1;min-width:110px" placeholder="Options (dropdown)" value="${esc(f.opts||'')}" oninput="svcFormFields[${i}].opts=this.value">
      <label style="margin:0;display:flex;align-items:center;gap:4px"><input type="checkbox" ${f.req?'checked':''} onchange="svcFormFields[${i}].req=this.checked" style="width:auto">Req</label>
      <button class="btn s dark" onclick="moveSvcField(${i},-1)">▲</button>
      <button class="btn s dark" onclick="moveSvcField(${i},1)">▼</button>
      <button class="btn s r" onclick="svcFormFields.splice(${i},1);renderSvcFormFields()">✕</button>
    </div>`).join('');
}
window.renderSvcFormFields = renderSvcFormFields;
window.svcFormFields = svcFormFields;

function moveSvcField(i, dir) {
  const j = i + dir; if (j < 0 || j >= svcFormFields.length) return;
  const tmp = svcFormFields[i]; svcFormFields[i] = svcFormFields[j]; svcFormFields[j] = tmp; renderSvcFormFields();
}
function uploadSvcIcon(inp) {
  const f = inp.files[0]; if (!f) return;
  const fr = new FileReader(); fr.onload = () => { svcFormIconData = fr.result; toast('Icon image loaded!'); }; fr.readAsDataURL(f);
}

async function saveServiceFull() {
  if (!me || me.role !== 'admin') return;
  const name = $('#sf_name').value.trim(); if (!name) return toast('Service Name zaroori hai');
  const iurl = $('#sf_iurl').value.trim();
  const fieldsSource = Array.isArray(window.svcFormFields) && window.svcFormFields.length ? window.svcFormFields : svcFormFields;
  const obj = {
    id: editingSvcId || nextId('SRV', 4),
    name,
    price: Number($('#sf_price').value || 0),
    discount: Number($('#sf_disc').value || 0),
    commission: Number($('#sf_comm').value || 0),
    placement: $('#sf_place').value,
    cat: $('#sf_cat').value,
    subcat: $('#sf_subcat').value.trim(),
    accordionGroup: $('#sf_acc').value.trim(),
    serverLabel: $('#sf_srvlbl').value.trim(),
    badge: $('#sf_badge').value,
    sortOrder: Number($('#sf_sort').value || 100),
    deliveryTime: $('#sf_dtime').value.trim(),
    icon: iurl || (svcFormIconData && svcFormIconData.startsWith('data:') ? svcFormIconData : ($('#sf_emoji').value.trim() || '📄')),
    desc: $('#sf_desc').value.trim(),
    fallbackUrls: $('#sf_fb').value.split('\n').map(x => x.trim()).filter(Boolean),
    instructions: $('#sf_inst').value.split('\n').map(x => x.trim()).filter(Boolean),
    fields: fieldsSource.filter(f => f && String(f.label || '').trim()),
    on: $('#sf_on').checked, visCust: $('#sf_vc').checked, visStaff: $('#sf_vs').checked, archived: false
  };
  if (editingSvcId) {
    const idx = D.services.findIndex(x => x.id === editingSvcId);
    if (idx > -1) D.services[idx] = { ...D.services[idx], ...obj };
    logActivity('Updated service: ' + name);
  } else {
    D.services.push(obj);
    logActivity('Added service: ' + name);
  }
  editingSvcId = null; svcFormFields = []; window.svcFormFields = svcFormFields; svcFormIconData = '';
  await syncRemote(true); toast('Service save ho gayi!'); render();
}
window.saveServiceFull = saveServiceFull;

async function toggleSvcOn(id) {
  if (!me || me.role !== 'admin') return;
  const s = D.services.find(x => x.id === id); if (!s) return;
  s.on = s.on === false; logActivity((s.on ? 'Enabled' : 'Disabled') + ' service: ' + s.name);
  await syncRemote(true); render();
}
async function toggleSvcArchive(id) {
  if (!me || me.role !== 'admin') return;
  const s = D.services.find(x => x.id === id); if (!s) return;
  s.archived = !s.archived; logActivity((s.archived ? 'Archived' : 'Restored') + ' service: ' + s.name);
  await syncRemote(true); render();
}
async function deleteSvcSafe(id) {
  if (!me || me.role !== 'admin') return;
  if (!confirm('Service delete karein? Purane orders SAFE rahenge.')) return;
  D.services = D.services.filter(x => x.id !== id); logActivity('Deleted service: ' + id); await syncRemote(true); render();
}

function categoriesView() {
  return `<div class="card"><h3>🗂️ Categories Manager</h3>
    <div style="display:flex;gap:8px;margin-top:8px"><input id="cat_id" placeholder="ID"><input id="cat_n" placeholder="Name"><input id="cat_i" placeholder="Emoji" value="📁" style="width:80px"><button class="btn g" onclick="addCat()">Add</button></div>
    <div class="tw" style="margin-top:12px"><table>${(D.categories||[]).map((c,i)=>`<tr><td>${esc(c.icon)}</td><td><b>${esc(c.name)}</b> (${esc(c.id)})</td><td><button class="btn s r" onclick="D.categories.splice(${i},1);syncRemote(true);render()">Delete</button></td></tr>`).join('')}</table></div>
  </div>`;
}
async function addCat() {
  const id = $('#cat_id').value.trim().toLowerCase(), name = $('#cat_n').value.trim();
  if (!id || !name) return toast('ID aur Name zaroori hai');
  D.categories.push({ id, name, icon: $('#cat_i').value.trim() || '📁' }); await syncRemote(true); render();
}

function walletView() {
  const S = D.settings || {}, myPays = D.pays.filter(p => p.uid === me.id), upiId = S.upi || 'merchant@upi';
  const qrSrc = S.qr || `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=${encodeURIComponent(S.title)}&cu=INR`)}`;
  return `<div class="two">
    <div class="card">
      <h3>⚡ Razorpay Auto Wallet Add</h3>
      <label>Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100">
      <button class="btn g" style="width:100%;margin-top:8px" onclick="startRazorpayPayment()">💳 Pay Online (Instant Add)</button>
      <div style="margin:14px 0;border-top:1px dashed var(--border)"></div>
      <h4>Manual QR / UTR</h4>
      <div class="qr-box"><img src="${qrSrc}"><br><small style="color:#334155"><b>UPI:</b> ${esc(upiId)}</small></div>
      <input id="p_amt" type="number" placeholder="Amount ₹" style="margin-bottom:6px">
      <input id="p_utr" placeholder="12-Digit UTR">
      <button class="btn dark" style="width:100%;margin-top:6px" onclick="submitUtrPay()">Submit UTR</button>
    </div>
    <div class="card"><h3>Payment History</h3>${myPays.map(p=>`<div style="padding:8px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between"><span><b>₹${p.amt}</b> <small>${esc(p.utr)}</small></span><span class="tag ${p.status}">${p.status}</span></div>`).join('')||'<p style="color:var(--mut)">No records</p>'}</div>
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
      if (vr.ok && vj.ok) { await syncRemote(false); toast(`₹${amt} added!`); render(); } else toast(vj.error || 'Failed');
    }
  }).open();
}
async function submitUtrPay() {
  const a = +$('#p_amt').value, u = $('#p_utr').value.trim(); if (!(a > 0) || u.length < 6) return toast('Sahi details dalein');
  D.pays.unshift({ id: nextId('PAY', 4), uid: me.id, uname: me.u, amt: a, utr: u, mode: 'Manual UTR', status: 'Pending', t: now() });
  await syncRemote(true); toast('UTR submitted!'); render();
}

function ordersView() { return `<div class="card"><h3>Orders Queue (${myOrders().length})</h3>${ordersTable(myOrders())}</div>`; }
function ordersTable(list) {
  const staffs = D.users.filter(u => u.role === 'staff');
  return list.length ? `<div class="tw"><table>
    <tr><th>ID</th><th>Service</th><th>User</th><th>Price</th><th>Data</th><th>Staff</th><th>Status</th><th>Action</th></tr>
    ${list.map(o => `<tr>
      <td><b>#${o.id}</b></td><td>${esc(o.sname)}</td><td>${esc(o.uname)}</td><td><b>${rupee(o.price)}</b></td>
      <td><button class="btn s" onclick="viewOrderData('${o.id}')">View</button></td>
      <td>${me.role==='admin'?`<select onchange="assignOrderStaff('${o.id}',this.value)"><option value="">--</option>${staffs.map(st=>`<option value="${st.id}" ${o.assignedTo===st.id?'selected':''}>${esc(st.name)}</option>`).join('')}</select>`:esc(o.assignedTo||'-')}</td>
      <td><span class="tag ${o.status}">${o.status}</span></td>
      <td>
        ${o.file?`<a class="btn s o" href="${o.file}" download="${esc(o.fname||'file')}">⬇ Download</a>`:''}
        ${(me.role==='admin'||me.role==='staff')&&o.status==='Pending'?`<label class="btn s g">Upload<input type="file" hidden onchange="uploadOrderFile('${o.id}',this)"></label> <button class="btn s r" onclick="rejectOrder('${o.id}')">Reject</button>`:''}
      </td>
    </tr>`).join('')}
  </table></div>` : '<p style="text-align:center;color:var(--mut);padding:12px">Koi order record nahi hai</p>';
}
async function assignOrderStaff(oid, sid) { const o = D.orders.find(x => x.id === oid); if (o) { o.assignedTo = sid; logActivity('Assigned #' + oid + ' to ' + sid); await syncRemote(true); toast('Staff assigned'); } }
function viewOrderData(id) {
  const o = D.orders.find(x => x.id === id); if (!o) return;
  const rows = Object.entries(o.formData || {}).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${(String(v).startsWith('data:') || String(v).startsWith('/files/')) ? `<a class="btn s" href="${v}" download="${esc(k)}">⬇ File</a>` : esc(v)}</td></tr>`).join('');
  $('#appModal').innerHTML = `<div class="overlay" onclick="if(event.target===this)$('#appModal').innerHTML=''"><div class="modal-box"><h3>Order #${o.id}</h3><div class="tw" style="margin:10px 0"><table>${rows}</table></div><button class="btn g" style="width:100%" onclick="$('#appModal').innerHTML=''">Close</button></div></div>`;
}
function uploadOrderFile(id, inp) {
  const f = inp.files[0]; if (!f) return;
  const fr = new FileReader(); fr.onload = async () => {
    await syncRemote(false);
    const o = D.orders.find(x => x.id === id);
    if (!o || o.status !== 'Pending') { render(); return toast('Ye order pehle hi process ho chuka hai'); }
    o.file = fr.result; o.fname = f.name; o.status = 'Completed';
    logActivity('Completed #' + id); await syncRemote(true); render(); toast('Order Completed!');
  }; fr.readAsDataURL(f);
}
function uploadOrderResult(id, inp) { return uploadOrderFile(id, inp); }
async function rejectOrder(id) {
  if (!confirm('Reject & refund?')) return;
  await syncRemote(false);
  const o = D.orders.find(x => x.id === id);
  if (!o || o.status !== 'Pending') { render(); return toast('Ye order pehle hi process ho chuka hai'); }
  const u = D.users.find(x => x.id === o.uid);
  if (u) u.wallet += Number(o.price || 0);
  o.status = 'Rejected'; logActivity('Rejected & refunded #' + id); await syncRemote(true); render(); toast('Refunded!');
}

function paymentsView() {
  return `<div class="card"><h3>UTR Verification Queue</h3><div class="tw"><table>
    <tr><th>ID</th><th>User</th><th>Amt</th><th>UTR</th><th>Status</th><th>Action</th></tr>
    ${D.pays.map(p=>`<tr><td>${p.id}</td><td>${esc(p.uname)}</td><td><b>${rupee(p.amt)}</b></td><td>${esc(p.utr)}</td><td><span class="tag ${p.status}">${p.status}</span></td><td>${p.status==='Pending'?`<button class="btn s g" onclick="verifyPay('${p.id}',1)">Approve</button> <button class="btn s r" onclick="verifyPay('${p.id}',0)">Reject</button>`:'-'}</td></tr>`).join('')}
  </table></div></div>`;
}
async function verifyPay(id, ok) {
  await syncRemote(false);
  const p = D.pays.find(x => x.id === id); if (!p) return;
  if (p.status !== 'Pending') { render(); return toast('Ye payment pehle hi process ho chuki hai'); }
  if (ok) { const u = D.users.find(x => x.id === p.uid); if (u) u.wallet += p.amt; p.status = 'Completed'; } else p.status = 'Rejected';
  logActivity((ok?'Approved':'Rejected') + ' payment ' + id); await syncRemote(true); render();
}

function usersTrackingView() {
  const custs = D.users.filter(u => u.role === 'customer');
  return `<div class="card"><h3>Customers & Wallets (${custs.length})</h3><div class="tw"><table>
    <tr><th>ID</th><th>Name</th><th>User</th><th>Mobile</th><th>Wallet</th><th>Action</th></tr>
    ${custs.map(c=>`<tr><td>${c.id}</td><td>${esc(c.name)}</td><td>${esc(c.u)}</td><td>${esc(c.mobile||'-')}</td><td><b style="color:#16a34a">${rupee(c.wallet)}</b></td>
    <td><button class="btn s g" onclick="adminAddBal('${c.id}')">+ Bal</button> <button class="btn s" onclick="resetPw('${c.id}')">Reset PW</button></td></tr>`).join('')}
  </table></div></div>`;
}
async function adminAddBal(id) { const a = +prompt('₹ add:'); if (!(a>0)) return; const u = D.users.find(x=>x.id===id); if (u) { u.wallet += a; logActivity('Added ₹'+a+' to '+u.u); } await syncRemote(true); render(); }
async function resetPw(id) { const n = prompt('New PW (8+):'); if (!n||n.length<8) return; const u = D.users.find(x=>x.id===id); if (u) u.hash = await hash(n); await syncRemote(true); toast('PW Reset'); }

function staffView() {
  const list = D.users.filter(u => u.role === 'staff');
  return `<div class="card"><h3>Create Staff</h3><div class="two"><div><label>Name</label><input id="sn"></div><div><label>Username</label><input id="su"></div><div><label>Password (8+)</label><input id="sp" type="password"></div></div><button class="btn g" style="margin-top:10px" onclick="addStaff()">Create Staff</button></div>
  <div class="card"><table>${list.map(s=>`<tr><td>${s.id}</td><td>${esc(s.name)}</td><td>${esc(s.u)}</td><td><button class="btn s r" onclick="D.users=D.users.filter(x=>x.id!=='${s.id}');syncRemote(true);render()">Delete</button></td></tr>`).join('')}</table></div>`;
}
async function addStaff() {
  const n=$('#sn').value.trim(), u=$('#su').value.trim(), p=$('#sp').value; if(!n||!u||p.length<8) return toast('Fill all');
  D.users.push({ id: nextId('STF',4), u, name: n, role: 'staff', services: ['ALL'], hash: await hash(p), wallet: 0, created: now() });
  logActivity('Created staff: '+u); await syncRemote(true); render();
}

function portalSettingsView() {
  const S = D.settings || {};
  return `<div class="card" style="max-width:720px"><h3>💳 Portal, Login Page & Payment Settings</h3>
    <div class="two"><div><label>Portal Title</label><input id="s_tit" value="${esc(S.title||'')}"></div><div><label>Merchant UPI ID</label><input id="s_upi" value="${esc(S.upi||'')}"></div></div>
    <label>Subtitle</label><input id="s_sub" value="${esc(S.sub||'')}">
    <button class="btn g" style="width:100%;margin-top:12px" onclick="savePortalSettings()">💾 Save Settings</button>
  </div>`;
}
async function savePortalSettings() {
  const S = D.settings;
  S.title = $('#s_tit').value.trim(); S.upi = $('#s_upi').value.trim(); S.sub = $('#s_sub').value.trim();
  logActivity('Updated Portal settings'); await syncRemote(true); toast('Settings Saved!'); render();
}

function noticeSettingsView() {
  const S = D.settings || {};
  return `<div class="card" style="max-width:600px"><h3>📢 Ticker & Popup Notice</h3>
    <label>Top Notice Ticker</label><input id="n_tic" value="${esc(S.notice||'')}">
    <label><input type="checkbox" id="n_on" ${S.popupActive?'checked':''} style="width:auto"> Enable Dashboard Popup</label>
    <label>Popup Title</label><input id="n_t" value="${esc(S.popupTitle||'')}">
    <label>Popup Message</label><textarea id="n_m" rows="3">${esc(S.popupMsg||'')}</textarea>
    <button class="btn g" style="margin-top:10px" onclick="D.settings.notice=$('#n_tic').value;D.settings.popupActive=$('#n_on').checked;D.settings.popupTitle=$('#n_t').value;D.settings.popupMsg=$('#n_m').value;syncRemote(true);toast('Notice Updated!');render()">Save Notice</button>
  </div>`;
}
function alertsSettingsView() {
  const S = D.settings || {};
  return `<div class="card" style="max-width:600px"><h3>🔔 Telegram / WhatsApp Alerts</h3>
    <label>Telegram Bot Token</label><input id="a_tok" value="${esc(S.tgBotToken||'')}">
    <label>Telegram Chat ID</label><input id="a_cid" value="${esc(S.tgChatId||'')}">
    <label>WhatsApp Support Link</label><input id="a_wa" value="${esc(S.waLink||'')}">
    <button class="btn g" style="margin-top:10px" onclick="D.settings.tgBotToken=$('#a_tok').value.trim();D.settings.tgChatId=$('#a_cid').value.trim();D.settings.waLink=$('#a_wa').value.trim();syncRemote(true);toast('Alerts Saved!')">Save Alerts</button>
  </div>`;
}

function patchesView() {
  const list = D.patches || [];
  return `<div class="card"><h3>💻 Live Code & CSS Customizer</h3>
    <div class="two"><div><label>Name</label><input id="pt_name"></div><div><label>Type</label><select id="pt_type"><option value="css">CSS</option><option value="html">HTML</option><option value="js">JS</option></select></div><div><label>Placement</label><select id="pt_pos"><option value="top">Top</option><option value="bottom">Bottom</option></select></div></div>
    <label>Code</label><textarea id="pt_code" class="ide-box"></textarea>
    <button class="btn g" style="width:100%;margin-top:10px" onclick="addPatchRow()">💾 Save & Apply Patch Row</button>
  </div>
  <div class="card"><h3>Saved Patch Rows (${list.length})</h3><div class="tw"><table>
    <tr><th>ID</th><th>Name</th><th>Type</th><th>Status</th><th>Action</th></tr>
    ${list.map((p,i)=>`<tr><td><b>${p.id}</b></td><td>${esc(p.name)}</td><td><span class="tag">${esc(p.type.toUpperCase())}</span></td><td><span class="tag ${p.enabled!==false?'ON':'OFF'}">${p.enabled!==false?'ACTIVE':'OFF'}</span></td>
    <td><button class="btn s ${p.enabled!==false?'o':'g'}" onclick="D.patches[${i}].enabled=D.patches[${i}].enabled===false;syncRemote(true);render()">${p.enabled!==false?'OFF':'ON'}</button> <button class="btn s r" onclick="D.patches.splice(${i},1);syncRemote(true);render()">Delete</button></td></tr>`).join('')||'<tr><td colspan="5" style="text-align:center;color:var(--mut)">No saved patches</td></tr>'}
  </table></div></div>`;
}
async function addPatchRow() {
  const name=$('#pt_name').value.trim(), type=$('#pt_type').value, placement=$('#pt_pos').value, code=$('#pt_code').value;
  if (!name || !code.trim()) return toast('Name aur Code zaroori hai');
  if (type === 'js') { try { new Function(code); } catch (e) { return toast('JS Error: ' + e.message); } }
  D.patches.unshift({ id: nextId('PTC',3), name, type, placement, code, enabled: true, t: now() });
  logActivity('Added patch: ' + name); await syncRemote(true); toast('Patch saved & applied!'); render();
}

function logsView() { return `<div class="card"><h3>🧾 Activity Logs</h3><div class="tw"><table><tr><th>Time</th><th>User</th><th>Action</th></tr>${(D.logs||[]).map(l=>`<tr><td>${esc(l.t)}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td></tr>`).join('')||'<tr><td colspan="3" style="text-align:center;color:var(--mut)">No logs yet</td></tr>'}</table></div></div>`; }
function complaintsView() {
  const isAdmin = me.role === 'admin', list = isAdmin ? D.complaints : D.complaints.filter(c => c.uid === me.id);
  return `${!isAdmin?`<div class="card"><h3>Nayi Complaint</h3><input id="cp_s" placeholder="Subject" style="margin-bottom:6px"><textarea id="cp_m" rows="2" placeholder="Message"></textarea><button class="btn" style="margin-top:6px" onclick="D.complaints.unshift({id:nextId('TKT',3),uid:me.id,uname:me.u,sub:$('#cp_s').value,msg:$('#cp_m').value,status:'Open',t:now()});syncRemote(true);render()">Submit</button></div>`:''}
  <div class="card"><h3>Complaints (${list.length})</h3>${list.map(c=>`<div style="padding:10px;border:1px solid var(--border);border-radius:10px;margin-bottom:8px"><b>${esc(c.sub)}</b> <span class="tag ${c.status}">${c.status}</span><br><small>${esc(c.msg)}</small></div>`).join('')||'<p style="color:var(--mut)">No complaints</p>'}</div>`;
}
function reportsView() {
  const rev = D.orders.filter(x => x.status === 'Completed').reduce((a, x) => a + Number(x.price || 0), 0);
  const comm = D.orders.filter(x => x.status === 'Completed').reduce((a, x) => a + Number(x.commission || 0), 0);
  return `<div class="card"><h3>📊 Reports & Backup</h3><p style="margin:8px 0"><b>Total Revenue:</b> ${rupee(rev)} | <b>Staff Commission:</b> ${rupee(comm)} | <b>Net Profit:</b> ${rupee(rev - comm)}</p><button class="btn g" onclick="const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({rev:D.rev,data:D},null,2)],{type:'application/json'}));a.download='data.json';a.click()">⬇ Download Live data.json</button></div>`;
}
function profileView() { return `<div class="card" style="max-width:440px"><h3>🔑 Profile & Password</h3><label>Purana Password</label><input id="po" type="password"><label>Naya Password (8+)</label><input id="pn" type="password"><button class="btn g" style="margin-top:10px" onclick="chgPw()">Change Password</button></div>`; }
async function chgPw() {
  if ($('#pn').value.length < 8) return toast('Min 8 chars');
  if (await hash($('#po').value) !== me.hash) return toast('Wrong old password');
  me.hash = await hash($('#pn').value); await syncRemote(true); toast('Password updated!');
}

window.addEventListener('DOMContentLoaded', init);
