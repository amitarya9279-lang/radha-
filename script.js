const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let D = {
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [],
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'PDF PRINT PORTAL',
    sub: 'India ka sabse tez Print Portal — Fast, safe aur sasti document delivery.',
    notice: 'Welcome! Razorpay Instant Wallet Add ab LIVE hai. Kisi bhi issue ke liye Support Desk use karein.',
    popupActive: true,
    popupTitle: '📢 Zaroori Soochna',
    popupMsg: 'Sabhi document services live working hain. Instant wallet recharge ke liye Razorpay button use karein.',
    upi: 'merchant@upi',
    qr: '',
    tgBotToken: '',
    tgChatId: ''
  }
};

let me = null, view = 'dash', activeTab = 'in', searchKw = '', curCat = 'all', rzpReady = false;
let secretModal = false, secretRole = 'admin', selectedService = null, tempFields = [];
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

// Theme (Light / Dark)
function applyTheme() {
  const dark = localStorage.getItem('pp_theme') === 'dark';
  document.documentElement.classList.toggle('dark', dark);
}
function toggleTheme() {
  const next = localStorage.getItem('pp_theme') === 'dark' ? 'light' : 'dark';
  localStorage.setItem('pp_theme', next);
  applyTheme();
  render();
}
applyTheme();

async function hash(p) {
  const t = 'pp:' + p;
  if (window.crypto && crypto.subtle) {
    return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
      .map(b => b.toString(16).padStart(2, '0')).join('');
  }
  return t;
}

async function syncRemote(push = false) {
  try {
    if (push) {
      const res = await fetch('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseRev: D.rev || 0, data: D })
      });
      const j = await res.json();
      if (j.rev) D.rev = j.rev;
    } else {
      const res = await fetch('/api/state', { cache: 'no-store' });
      const j = await res.json();
      rzpReady = !!j.rzpReady;
      if (j.data) {
        D = j.data;
        D.rev = j.rev;
        if (!D.patches) D.patches = [];
        if (!D.complaints) D.complaints = [];
        if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
        if (me) me = D.users.find(u => u.id === me.id) || me;
      }
    }
  } catch (e) {}
}

// ================= SAVED PATCH ROWS ENGINE (CSS / HTML / JS) =================
function applyAllPatches() {
  const list = (D.patches || []).filter(p => p.enabled !== false);
  let cssOut = '', topHtml = '', botHtml = '';

  // Remove old injected patch scripts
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

  // Run JS patches safely
  list.filter(p => p.type === 'js').forEach(p => {
    if (!p.code || !p.code.trim()) return;
    const sc = document.createElement('script');
    sc.setAttribute('data-patch', '1');
    sc.textContent = `try{\n${p.code}\n}catch(e){console.error("Patch [${esc(p.name)}] Error:", e);}`;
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
  if (sid) me = D.users.find(u => u.id === sid) || null;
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

// Ctrl+K Global Search + Ctrl+Shift+A Admin Terminal
window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (me) openSearchModal();
  }
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
    secretModal = true; render();
  }
  if (e.key === 'Escape') {
    const sm = $('#searchModal'); if (sm) sm.innerHTML = '';
    const am = $('#appModal'); if (am) am.innerHTML = '';
  }
});

function openSearchModal() {
  const list = D.services.filter(s => s.on);
  $('#searchModal').innerHTML = `
  <div class="overlay" onclick="if(event.target===this)$('#searchModal').innerHTML=''">
    <div class="modal-box">
      <div style="display:flex;gap:8px;margin-bottom:10px">
        <input id="sm_q" placeholder="Service search karein (Voter, RC, DL, PAN, LL...)" oninput="filterSearchModal(this.value)" autofocus>
        <button class="btn s r" onclick="$('#searchModal').innerHTML=''">✕</button>
      </div>
      <div id="sm_list" style="max-height:55vh;overflow-y:auto">
        ${list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:#16a34a;font-weight:800">${rupee(s.price)}</span></div>`).join('')}
      </div>
    </div>
  </div>`;
  setTimeout(() => { const el = $('#sm_q'); if (el) el.focus(); }, 50);
}

function filterSearchModal(q) {
  const k = (q || '').toLowerCase().trim();
  const list = D.services.filter(s => s.on && s.name.toLowerCase().includes(k));
  const box = $('#sm_list');
  if (box) box.innerHTML = list.map(s => `<div class="search-row" onclick="$('#searchModal').innerHTML='';openServiceDetail('${s.id}')"><b>${esc(s.name)}</b><span style="color:#16a34a;font-weight:800">${rupee(s.price)}</span></div>`).join('') || '<p style="padding:12px;color:var(--mut);text-align:center">Koi service nahi mili</p>';
}

function render() {
  if (!me) {
    $('#root').innerHTML = authView();
    applyAllPatches();
    return;
  }
  $('#root').innerHTML = shell(getViewContent());
  applyAllPatches();
}

// ================= AUTH VIEW =================
function authView() {
  const S = D.settings || {};
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="login-stage">
    <div class="stage-left">
      <div>
        <div class="hero-tag">INDIA - NO 1 PRINT PORTAL</div>
        <h1 style="font-size:32px;margin-bottom:8px">${esc(S.title)}</h1>
        <p style="opacity:.85">${esc(S.sub)}</p>
        <div class="feature-pill">⚡ Instant Download & Live Tracking</div>
        <div class="feature-pill">💳 Razorpay Auto Wallet Top-Up (UPI / QR)</div>
        <div class="feature-pill">↩ Reject hone par Instant Auto Refund</div>
      </div>
      <div style="display:flex;gap:12px;font-weight:800;font-size:13px">
        <div>👥 ${D.users.filter(u => u.role === 'customer').length} Members</div>
        <div>📦 ${D.orders.length} Orders</div>
        <div>🟢 24×7 Live</div>
      </div>
    </div>

    <div class="stage-right">
      <h2 style="margin-bottom:4px">👤 Member Login</h2>
      <p style="color:var(--mut);font-size:12px;margin-bottom:10px">Apne Customer Account me Login Karein</p>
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
  return `
  <div class="overlay" onclick="if(event.target===this){secretModal=false;render()}">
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
  user.loginCount = (user.loginCount || 0) + 1; user.lastLogin = now();
  await syncRemote(true);
  me = user; sessionStorage.setItem('pp_me', me.id); view = 'dash'; render(); checkPopup();
}

async function custReg() {
  if (+$('#u_cap').value !== cap.a + cap.b) { newCap(); render(); return toast('Captcha galat hai'); }
  await syncRemote(false);
  const n = $('#reg_n').value.trim(), m = $('#reg_m').value.trim(), u = $('#reg_u').value.trim(), p = $('#reg_p').value;
  if (!n || !m || !u || p.length < 8) return toast('Sabhi field bharein (password min 8)');
  if (D.users.some(x => x.u === u || x.mobile === m)) return toast('Mobile/Username pehle se registered hai');
  const newCust = { id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer', hash: await hash(p), wallet: 0, loginCount: 1, lastLogin: now(), created: now() };
  D.users.push(newCust); await syncRemote(true);
  fetch('/api/notify-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `👤 <b>New Customer:</b> ${n} (${m})` }) });
  activeTab = 'in'; toast('Account ban gaya! Login karein: ' + newCust.id); render();
}

async function secretLogin() {
  await syncRemote(false);
  const u = $('#sec_u').value.trim(), h = await hash($('#sec_p').value);
  const targetRole = secretRole === 'operator' ? 'staff' : 'admin';
  const user = D.users.find(x => x.role === targetRole && x.u === u && x.hash === h);
  if (!user) return toast('Galat Username ya Password');
  user.loginCount = (user.loginCount || 0) + 1; user.lastLogin = now();
  await syncRemote(true);
  me = user; sessionStorage.setItem('pp_me', me.id); secretModal = false; view = 'dash'; render();
}

function logout() { me = null; sessionStorage.removeItem('pp_me'); sessionStorage.removeItem('pp_popup_seen'); newCap(); render(); }

// ================= MAIN SHELL =================
function shell(body) {
  const isAdmin = me.role === 'admin', isCust = me.role === 'customer', S = D.settings || {};
  const isDark = localStorage.getItem('pp_theme') === 'dark';
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <div class="portal-top-strip">
    <nav class="jkhm">
      <button class="jkhm-b" style="--c1:#f97316;--c2:#ea580c" onclick="curCat='voter';view='dash';render()"><span class="jkhm-i"><i class="fas fa-id-card"></i></span>Voter PDF</button>
      <button class="jkhm-b" style="--c1:#0891b2;--c2:#0e7490" onclick="curCat='vehicle';view='dash';render()"><span class="jkhm-i"><i class="fas fa-car"></i></span>RC & DL</button>
      <button class="jkhm-b" style="--c1:#2563eb;--c2:#1d4ed8" onclick="curCat='pan';view='dash';render()"><span class="jkhm-i"><i class="fas fa-credit-card"></i></span>PAN Card</button>
      <button class="jkhm-b" style="--c1:#16a34a;--c2:#15803d" onclick="curCat='farmer';view='dash';render()"><span class="jkhm-i"><i class="fas fa-tractor"></i></span>Kisan DBT</button>
      <button class="jkhm-b" style="--c1:#8b5cf6;--c2:#6d28d9" onclick="curCat='exam';view='dash';render()"><span class="jkhm-i"><i class="fas fa-graduation-cap"></i></span>LL Exam</button>
    </nav>
    <div class="head-right">
      ${isCust ? `<span class="wal-pill" onclick="view='wallet';render()">💳 ${rupee(me.wallet)}</span>` : ''}
      <button class="btn s dark" onclick="toggleTheme()">${isDark ? '☀️ Light' : '🌙 Dark'}</button>
      <div class="user-head-tag">👤 ${esc(me.name)}</div>
    </div>
  </div>

  <div class="main-layout">
    <aside class="left-bar">
      <div class="sb-row"><button class="sb-dash" onclick="view='dash';render()">⊞ Dashboard</button></div>
      ${isCust ? `<div class="sb-wal" onclick="view='wallet';render()"><div><small style="opacity:.8">Balance</small><br><b style="font-size:16px">${rupee(me.wallet)}</b></div><span class="btn s" style="background:#fff;color:#059669">+ Add</span></div>` : ''}

      <div class="sb-hdr">Main Menu</div>
      <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard</a>
      <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 Orders Queue</a>
      ${isCust ? `<a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet / Add Money</a>` : ''}
      <a class="side-menu-link ${view==='complaints'?'on':''}" onclick="view='complaints';render()">🎧 ${isAdmin ? 'Complaints ('+D.complaints.filter(c=>c.status==='Open').length+')' : 'Complaint / Help'}</a>

      ${isAdmin ? `
        <div class="sb-hdr">Master Admin Control</div>
        <a class="side-menu-link ${view==='manage_services'?'on':''}" onclick="view='manage_services';render()">⚙️ Services Builder</a>
        <a class="side-menu-link ${view==='staff'?'on':''}" onclick="view='staff';render()">🪪 Staff Management</a>
        <a class="side-menu-link ${view==='users_track'?'on':''}" onclick="view='users_track';render()">👥 Customers & Wallets</a>
        <a class="side-menu-link ${view==='payments'?'on':''}" onclick="view='payments';render()">💰 UTR Queue (${D.pays.filter(p=>p.status==='Pending').length})</a>
        <a class="side-menu-link ${view==='qr_settings'?'on':''}" onclick="view='qr_settings';render()">💳 Payment / UPI / Alerts</a>
        <a class="side-menu-link ${view==='patches'?'on':''}" onclick="view='patches';render()">💻 Live Code Patches (${(D.patches||[]).length})</a>
        <a class="side-menu-link ${view==='reports'?'on':''}" onclick="view='reports';render()">📊 Reports & Backup</a>
      ` : ''}

      <div class="sb-hdr">Account</div>
      <a class="side-menu-link ${view==='profile'?'on':''}" onclick="view='profile';render()">🔑 Profile / Password</a>
      <a class="side-menu-link" onclick="logout()" style="color:#f87171">🚪 Logout</a>
    </aside>

    <main class="content-area">${body}</main>
  </div>`;
}

function getViewContent() {
  switch (view) {
    case 'dash': return dashView();
    case 'orders': return ordersView();
    case 'service_detail': return serviceDetailView();
    case 'wallet': return walletView();
    case 'manage_services': return manageServicesView();
    case 'staff': return staffView();
    case 'users_track': return usersTrackingView();
    case 'payments': return paymentsView();
    case 'qr_settings': return qrSettingsView();
    case 'patches': return patchesView();
    case 'complaints': return complaintsView();
    case 'reports': return reportsView();
    case 'profile': return profileView();
    default: return dashView();
  }
}

// ================= DASHBOARD VIEW =================
function dashView() {
  const isStaff = me.role === 'staff';
  const list = D.services.filter(s => {
    if (!s.on) return false;
    if (isStaff && !(me.services || []).includes('ALL') && !(me.services || []).includes(s.id)) return false;
    if (curCat !== 'all' && (s.cat || '').toLowerCase() !== curCat) return false;
    if (searchKw && !s.name.toLowerCase().includes(searchKw.toLowerCase())) return false;
    return true;
  });

  return `
  ${dashStats()}

  <div class="jkt-row">
    <div class="jkt-lab">🔍 SEARCH</div>
    <div class="jss-box" onclick="openSearchModal()"><i class="fas fa-search"></i><span>Yahan service ka naam dhoondhein...</span><kbd>Ctrl K</kbd></div>
  </div>

  <div class="jkt-row">
    <div class="jkt-lab hot">🔥 POPULAR</div>
    <div class="jkt-mq"><div class="jkt-track">
      ${D.services.filter(s => s.on).map(s => `<span class="jkt-s" onclick="openServiceDetail('${s.id}')"><i style="background:#2563eb" class="fas fa-bolt"></i>${esc(s.name)}</span>`).join('')}
    </div></div>
  </div>

  <div class="nlf">
    <div class="nlf-c" onclick="curCat='voter';render()"><div class="nlf-h"><span>VOTER PDF</span><span class="nlf-live">● LIVE</span></div><div class="nlf-no">RUDXXX8659</div><div class="nlf-st"><span class="nlf-pill ok">● SUCCESS</span><span>APPLY →</span></div></div>
    <div class="nlf-c" onclick="curCat='vehicle';render()"><div class="nlf-h"><span>RC / DL PDF</span><span class="nlf-live">● LIVE</span></div><div class="nlf-no">BR01XX3977</div><div class="nlf-st"><span class="nlf-pill ok">● SUCCESS</span><span>APPLY →</span></div></div>
    <div class="nlf-c" onclick="curCat='exam';render()"><div class="nlf-h"><span>LL EXAM</span><span class="nlf-live">● LIVE</span></div><div class="nlf-no">494XXX7826</div><div class="nlf-st"><span class="nlf-pill ok">● SUCCESS</span><span>APPLY →</span></div></div>
  </div>

  <div class="asv-chips">
    ${[['all','⚡ Sabhi'],['voter','🗳️ Voter'],['vehicle','🚗 RC/DL'],['pan','💳 PAN'],['farmer','🌾 Kisan'],['exam','📜 Exam/Cert']].map(([k,l]) => `
      <button class="asv-chip ${curCat===k?'on':''}" onclick="curCat='${k}';render()">${l}</button>
    `).join('')}
  </div>

  <div class="gdsd-grid">
    ${list.map(s => `
      <div class="gdsd-card" onclick="openServiceDetail('${s.id}')">
        <div class="gdsd-row">
          <div class="gdsd-ico">${s.icon && s.icon.startsWith('http') ? `<img src="${s.icon}">` : esc(s.icon || '📄')}</div>
          <div><b style="font-size:13.5px">${esc(s.name)}</b><br><small style="color:var(--mut)">${esc((s.cat || '').toUpperCase())}</small></div>
        </div>
        <div class="gdsd-foot"><span class="gdsd-price">${rupee(s.price)}</span><span class="btn s">Apply →</span></div>
      </div>
    `).join('') || '<div class="card" style="grid-column:1/-1;text-align:center">Koi service nahi mili</div>'}
  </div>

  <div class="card">
    <h3 style="margin-bottom:10px">Recent Orders</h3>
    ${ordersTable(myOrders().slice(0, 6))}
  </div>`;
}

function dashStats() {
  const o = myOrders(), cnt = s => o.filter(x => x.status === s).length;
  if (me.role === 'customer') {
    return `<div class="stat-grid">
      <div class="stat ok"><small>Wallet Balance</small><b>${rupee(me.wallet)}</b></div>
      <div class="stat inf"><small>Total Orders</small><b>${o.length}</b></div>
      <div class="stat warn"><small>Pending</small><b>${cnt('Pending')}</b></div>
      <div class="stat ok"><small>Completed</small><b>${cnt('Completed')}</b></div>
    </div>`;
  }
  if (me.role === 'admin') {
    const rev = D.orders.filter(x => x.status === 'Completed').reduce((a, x) => a + Number(x.price || 0), 0);
    const totalBal = D.users.filter(u => u.role === 'customer').reduce((a, u) => a + Number(u.wallet || 0), 0);
    return `<div class="stat-grid">
      <div class="stat ok"><small>Revenue</small><b>${rupee(rev)}</b></div>
      <div class="stat warn"><small>Pending Orders</small><b>${cnt('Pending')}</b></div>
      <div class="stat inf"><small>Customers</small><b>${D.users.filter(u => u.role === 'customer').length}</b></div>
      <div class="stat warn"><small>Pending UTR</small><b>${D.pays.filter(p => p.status === 'Pending').length}</b></div>
      <div class="stat bad"><small>Open Complaints</small><b>${D.complaints.filter(c => c.status === 'Open').length}</b></div>
      <div class="stat ok"><small>Customer Wallets</small><b>${rupee(totalBal)}</b></div>
    </div>`;
  }
  return '';
}

const myOrders = () => {
  if (me.role === 'admin') return D.orders;
  if (me.role === 'staff') {
    const a = me.services || [];
    return a.includes('ALL') ? D.orders : D.orders.filter(o => a.includes(o.sid));
  }
  return D.orders.filter(o => o.uid === me.id);
};

function openServiceDetail(id) { selectedService = D.services.find(x => x.id === id); view = 'service_detail'; render(); }

function serviceDetailView() {
  const s = selectedService; if (!s) return '<div class="card">Service nahi mili</div>';
  const low = me.wallet < s.price;
  return `
  <button class="btn s dark" style="margin-bottom:12px" onclick="view='dash';render()">← Back</button>
  <div class="two">
    <div class="card">
      <h3 style="margin-bottom:10px">${esc(s.name)} — ${rupee(s.price)}</h3>
      ${(s.fields || []).map((f, i) => `
        <label>${esc(f.label)} ${f.req ? '*' : ''}</label>
        ${f.type === 'dropdown' ? `<select id="sf_${i}">${(f.opts || '').split(',').map(o => `<option>${esc(o.trim())}</option>`).join('')}</select>`
          : f.type === 'file' ? `<input id="sf_${i}" type="file">`
          : `<input id="sf_${i}" type="${f.type || 'text'}" placeholder="${esc(f.placeholder || '')}">`}
      `).join('')}
      ${low ? `<p style="color:#dc2626;font-weight:700;margin:8px 0">Wallet balance kam hai (${rupee(me.wallet)}). Pehle Add Money karein.</p>` : ''}
      <button class="btn" style="width:100%;margin-top:12px" onclick="submitOrder('${s.id}')" ${low ? 'disabled' : ''}>✈ Submit Order</button>
    </div>
    <div class="card">
      <h3>⚠️ Important Instructions</h3>
      <ul style="margin:10px 0 0 18px;line-height:1.7;color:var(--mut)">
        ${(s.instructions || ['Sahi details darj karein.', 'Reject hone par paisa wallet me auto-refund hoga.']).map(x => `<li>${esc(x)}</li>`).join('')}
      </ul>
    </div>
  </div>`;
}

async function submitOrder(id) {
  const s = D.services.find(x => x.id === id);
  if (me.wallet < s.price) return toast('Balance kam hai');
  const formData = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (f.req && (f.type === 'file' ? !el.files[0] : !el.value.trim())) return toast(f.label + ' zaroori hai');
    formData[f.label] = f.type === 'file' && el.files[0]
      ? await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(el.files[0]); })
      : (el.value || '').trim();
  }
  me.wallet -= s.price;
  const ordId = nextId('ORD', 6);
  D.orders.unshift({ id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u, price: s.price, formData, status: 'Pending', t: now() });
  await syncRemote(true);
  fetch('/api/notify-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `⚡ <b>New Order #${ordId}</b>\n${s.name} — ₹${s.price}\nUser: ${me.u}` }) });
  toast('Order submitted: #' + ordId); view = 'orders'; render();
}

// ================= WALLET (RAZORPAY AUTO + MANUAL UTR) =================
function walletView() {
  const S = D.settings || {};
  const myPays = D.pays.filter(p => p.uid === me.id);
  const upiId = S.upi || 'merchant@upi';
  const qrSrc = S.qr || `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=${upiId}&pn=${encodeURIComponent(S.title)}&cu=INR`)}`;
  return `
  <div class="two">
    <div class="card">
      <h3 style="margin-bottom:8px">⚡ Instant Wallet Add (Razorpay Auto)</h3>
      <p style="font-size:12px;color:var(--mut);margin-bottom:10px">UPI / QR / Card se payment karein — paisa turant wallet me add ho jayega.</p>
      <label>Amount (₹)</label>
      <input id="rzp_amt" type="number" min="1" placeholder="e.g. 100">
      <button class="btn g" style="width:100%;margin-top:10px;padding:12px" onclick="startRazorpayPayment()">💳 Pay Online (Instant Auto Add)</button>
      <div style="margin:16px 0;border-top:1px dashed var(--border)"></div>
      <h4 style="margin-bottom:8px">Manual QR / UTR Backup</h4>
      <div class="qr-box"><img src="${qrSrc}"><br><small style="color:#334155"><b>UPI:</b> ${esc(upiId)}</small></div>
      <label>Amount (₹)</label><input id="p_amt" type="number" min="1">
      <label>12-Digit UTR Number</label><input id="p_utr" placeholder="UTR Number">
      <button class="btn dark" style="width:100%;margin-top:8px" onclick="submitUtrPay()">Submit UTR Request</button>
    </div>
    <div class="card">
      <h3 style="margin-bottom:10px">Payment History</h3>
      ${myPays.map(p => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)"><div><b>₹${p.amt}</b><br><small style="color:var(--mut)">${esc(p.mode||'UTR')}: ${esc(p.utr)}</small></div><span class="tag ${p.status}">${p.status}</span></div>`).join('') || '<p style="color:var(--mut)">Koi payment record nahi</p>'}
    </div>
  </div>`;
}

async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0));
  if (amt < 1) return toast('Sahi amount dalein (min ₹1)');
  try {
    const res = await fetch('/api/create-order', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amt })
    });
    const order = await res.json();
    if (!res.ok) return toast(order.error || 'Razorpay order error');

    const options = {
      key: order.keyId,
      amount: order.amount,
      currency: 'INR',
      name: D.settings.title || 'PDF PRINT PORTAL',
      description: 'Wallet Top-up',
      order_id: order.orderId,
      prefill: { name: me.name, contact: me.mobile || '' },
      handler: async function (resp) {
        const vr = await fetch('/api/verify-payment', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...resp, uid: me.id, amount: amt })
        });
        const vj = await vr.json();
        if (vr.ok && vj.ok) {
          await syncRemote(false);
          toast(`₹${amt} wallet me instantly add ho gaya!`);
          render();
        } else toast(vj.error || 'Verification failed');
      },
      theme: { color: '#2563eb' }
    };
    new Razorpay(options).open();
  } catch (e) { toast('Payment start karne me dikkat aayi'); }
}

async function submitUtrPay() {
  const a = +$('#p_amt').value, u = $('#p_utr').value.trim();
  if (!(a > 0) || u.length < 6) return toast('Sahi amount aur UTR dalein');
  D.pays.unshift({ id: nextId('PAY', 4), uid: me.id, uname: me.u, amt: a, utr: u, mode: 'Manual UTR', status: 'Pending', t: now() });
  await syncRemote(true);
  fetch('/api/notify-admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `💰 <b>UTR Request:</b> ₹${a} | ${u} | ${me.u}` }) });
  toast('UTR submit ho gaya! Admin verify karega.'); render();
}

// ================= ORDERS =================
function ordersView() { const o = myOrders(); return `<div class="card"><h3 style="margin-bottom:10px">Orders (${o.length})</h3>${ordersTable(o)}</div>`; }
function ordersTable(list) {
  return list.length ? `<div class="tw"><table>
    <tr><th>ID</th><th>Service</th><th>User</th><th>Price</th><th>Data</th><th>Status</th><th>Action</th></tr>
    ${list.map(o => `<tr>
      <td><b>#${o.id}</b></td><td>${esc(o.sname)}</td><td>${esc(o.uname)}</td><td><b>${rupee(o.price)}</b></td>
      <td><button class="btn s" onclick="viewOrderData('${o.id}')">🔍 View</button></td>
      <td><span class="tag ${o.status}">${o.status}</span></td>
      <td>
        ${o.file ? `<a class="btn s o" href="${o.file}" download="${esc(o.fname || 'file')}">⬇ Download</a>` : ''}
        ${(me.role === 'admin' || me.role === 'staff') && o.status === 'Pending' ? `
          <label class="btn s g">Upload<input type="file" hidden onchange="uploadOrderFile('${o.id}',this)"></label>
          <button class="btn s r" onclick="rejectOrder('${o.id}')">Reject</button>
        ` : ''}
      </td>
    </tr>`).join('')}
  </table></div>` : '<p style="text-align:center;color:var(--mut);padding:12px">Koi order nahi hai</p>';
}

function viewOrderData(id) {
  const o = D.orders.find(x => x.id === id); if (!o) return;
  const rows = Object.entries(o.formData || {}).map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${String(v).startsWith('data:') ? `<a class="btn s" href="${v}" download="${esc(k)}">⬇ File</a>` : esc(v)}</td></tr>`).join('');
  $('#appModal').innerHTML = `<div class="overlay" onclick="if(event.target===this)$('#appModal').innerHTML=''"><div class="modal-box"><h3>Order #${o.id}</h3><div class="tw" style="margin:10px 0"><table>${rows}</table></div><button class="btn g" style="width:100%" onclick="$('#appModal').innerHTML=''">Close</button></div></div>`;
}

function uploadOrderFile(id, inp) {
  const f = inp.files[0]; if (!f) return;
  const fr = new FileReader();
  fr.onload = async () => {
    const o = D.orders.find(x => x.id === id);
    o.file = fr.result; o.fname = f.name; o.status = 'Completed';
    await syncRemote(true); render(); toast('Order Completed!');
  };
  fr.readAsDataURL(f);
}

async function rejectOrder(id) {
  if (!confirm('Reject karke wallet refund karein?')) return;
  const o = D.orders.find(x => x.id === id), u = D.users.find(x => x.id === o.uid);
  if (u) u.wallet += Number(o.price || 0);
  o.status = 'Rejected'; await syncRemote(true); render(); toast('Rejected & Refunded!');
}

// ================= SAVED PATCH ROWS MANAGER (ADMIN) =================
function patchesView() {
  const list = D.patches || [];
  return `
  <div class="card">
    <h3 style="margin-bottom:6px">💻 Live Code Patches (Saved Row System)</h3>
    <p style="font-size:12px;color:var(--mut);margin-bottom:12px">Har code change ek alag <b>Row</b> me save hota hai. Jab tak aap use <b>OFF ya Delete</b> nahi karenge, wo portal par hamesha laga rahega.</p>
    <div class="two">
      <div><label>Patch Name</label><input id="pt_name" placeholder="e.g. Dark Button Fix"></div>
      <div><label>Type</label><select id="pt_type"><option value="css">CSS (Design / Color)</option><option value="html">HTML (Banner / Widget)</option><option value="js">JS (Custom Logic)</option></select></div>
      <div><label>HTML Placement</label><select id="pt_pos"><option value="top">Top of Page</option><option value="bottom">Bottom of Page</option></select></div>
    </div>
    <label>Code</label>
    <textarea id="pt_code" class="ide-box" placeholder="CSS / HTML / JS code yahan paste karein..."></textarea>
    <button class="btn g" style="width:100%;margin-top:10px" onclick="addPatchRow()">💾 Save & Apply Patch Row</button>
  </div>

  <div class="card">
    <h3 style="margin-bottom:10px">Saved Patch Rows (${list.length})</h3>
    <div class="tw"><table>
      <tr><th>ID</th><th>Name</th><th>Type</th><th>Status</th><th>Action</th></tr>
      ${list.map((p, i) => `<tr>
        <td><b>${p.id}</b></td>
        <td><b>${esc(p.name)}</b></td>
        <td><span class="tag">${esc(p.type.toUpperCase())}</span></td>
        <td><span class="tag ${p.enabled !== false ? 'ON' : 'OFF'}">${p.enabled !== false ? 'ACTIVE' : 'OFF'}</span></td>
        <td>
          <button class="btn s ${p.enabled !== false ? 'o' : 'g'}" onclick="togglePatch(${i})">${p.enabled !== false ? 'OFF' : 'ON'}</button>
          <button class="btn s r" onclick="deletePatch(${i})">Delete</button>
        </td>
      </tr>`).join('') || '<tr><td colspan="5" style="text-align:center;color:var(--mut)">Koi saved patch row nahi hai</td></tr>'}
    </table></div>
  </div>`;
}

async function addPatchRow() {
  const name = $('#pt_name').value.trim(), type = $('#pt_type').value, placement = $('#pt_pos').value, code = $('#pt_code').value;
  if (!name || !code.trim()) return toast('Name aur Code dono zaroori hain');
  if (type === 'js') {
    try { new Function(code); } catch (e) { return toast('JS Error: ' + e.message); }
  }
  if (!D.patches) D.patches = [];
  D.patches.unshift({ id: nextId('PTC', 3), name, type, placement, code, enabled: true, t: now() });
  await syncRemote(true); toast('Patch save & apply ho gaya!'); render();
}

async function togglePatch(i) { D.patches[i].enabled = D.patches[i].enabled === false; await syncRemote(true); render(); }
async function deletePatch(i) { if (!confirm('Is patch row ko remove karein?')) return; D.patches.splice(i, 1); await syncRemote(true); render(); }

// ================= OTHER ADMIN VIEWS =================
function paymentsView() {
  return `<div class="card"><h3 style="margin-bottom:10px">UTR Verification Queue</h3><div class="tw"><table>
    <tr><th>ID</th><th>User</th><th>Amt</th><th>Mode/UTR</th><th>Status</th><th>Action</th></tr>
    ${D.pays.map(p => `<tr><td>${p.id}</td><td>${esc(p.uname)}</td><td><b>${rupee(p.amt)}</b></td><td>${esc(p.mode||'UTR')}: ${esc(p.utr)}</td><td><span class="tag ${p.status}">${p.status}</span></td>
    <td>${p.status === 'Pending' ? `<button class="btn s g" onclick="verifyPay('${p.id}',1)">Approve</button> <button class="btn s r" onclick="verifyPay('${p.id}',0)">Reject</button>` : '-'}</td></tr>`).join('')}
  </table></div></div>`;
}
async function verifyPay(id, ok) {
  const p = D.pays.find(x => x.id === id); if (!p) return;
  if (ok) { const u = D.users.find(x => x.id === p.uid); if (u) u.wallet += p.amt; p.status = 'Completed'; } else p.status = 'Rejected';
  await syncRemote(true); render(); toast(ok ? 'Approved' : 'Rejected');
}

function usersTrackingView() {
  const custs = D.users.filter(u => u.role === 'customer');
  return `<div class="card"><h3 style="margin-bottom:10px">Customers & Wallets (${custs.length})</h3><div class="tw"><table>
    <tr><th>ID</th><th>Name</th><th>User</th><th>Mobile</th><th>Wallet</th><th>Action</th></tr>
    ${custs.map(c => `<tr><td>${c.id}</td><td>${esc(c.name)}</td><td>${esc(c.u)}</td><td>${esc(c.mobile||'-')}</td><td><b style="color:#16a34a">${rupee(c.wallet)}</b></td>
    <td><button class="btn s g" onclick="adminAddBal('${c.id}')">+ Bal</button> <button class="btn s" onclick="resetPw('${c.id}')">Reset PW</button></td></tr>`).join('')}
  </table></div></div>`;
}
async function adminAddBal(id) {
  const a = +prompt('Kitna ₹ add karein?'); if (!(a > 0)) return;
  const u = D.users.find(x => x.id === id); if (u) u.wallet += a;
  await syncRemote(true); render(); toast('Balance updated');
}
async function resetPw(id) {
  const n = prompt('Naya password (min 8):'); if (!n || n.length < 8) return;
  const u = D.users.find(x => x.id === id); if (u) { u.hash = await hash(n); await syncRemote(true); toast('Password reset'); }
}

function qrSettingsView() {
  const S = D.settings || {};
  return `<div class="card" style="max-width:600px">
    <h3>Portal, UPI, Notice & Telegram Settings</h3>
    <label>Portal Title</label><input id="s_tit" value="${esc(S.title||'')}">
    <label>Top Notice Ticker</label><input id="s_not" value="${esc(S.notice||'')}">
    <label>Merchant UPI ID</label><input id="s_upi" value="${esc(S.upi||'')}">
    <label>Telegram Bot Token</label><input id="s_tgt" value="${esc(S.tgBotToken||'')}">
    <label>Telegram Chat ID</label><input id="s_tgc" value="${esc(S.tgChatId||'')}">
    <label><input type="checkbox" id="s_pop" ${S.popupActive?'checked':''} style="width:auto"> Enable Dashboard Popup</label>
    <label>Popup Message</label><textarea id="s_popm" rows="2">${esc(S.popupMsg||'')}</textarea>
    <button class="btn g" style="width:100%;margin-top:12px" onclick="savePortalSettings()">Save Settings</button>
  </div>`;
}
async function savePortalSettings() {
  D.settings.title = $('#s_tit').value.trim(); D.settings.notice = $('#s_not').value.trim();
  D.settings.upi = $('#s_upi').value.trim(); D.settings.tgBotToken = $('#s_tgt').value.trim();
  D.settings.tgChatId = $('#s_tgc').value.trim(); D.settings.popupActive = $('#s_pop').checked;
  D.settings.popupMsg = $('#s_popm').value.trim();
  await syncRemote(true); toast('Settings Saved!'); render();
}

function manageServicesView() {
  return `<div class="card"><h3>Nayi Service Add Karein</h3><div class="two">
    <div><label>Name</label><input id="as_n"></div><div><label>Price (₹)</label><input id="as_p" type="number" value="25"></div>
    <div><label>Icon Emoji</label><input id="as_i" value="📄"></div><div><label>Category</label><select id="as_c"><option value="voter">Voter</option><option value="vehicle">Vehicle</option><option value="pan">PAN</option><option value="farmer">Farmer</option><option value="exam">Exam</option></select></div>
  </div><div id="f_rows" style="margin-top:8px"></div>
  <button class="btn s o" onclick="tempFields.push({label:'',type:'text',req:true});renderFRows()">+ Field</button>
  <button class="btn g" style="margin-top:10px" onclick="saveNewSvc()">Save Service</button></div>
  <div class="card"><h3>Existing Services (${D.services.length})</h3><table>
    ${D.services.map(s => `<tr><td>${s.id}</td><td>${esc(s.name)}</td><td>${rupee(s.price)}</td><td><button class="btn s r" onclick="delSvc('${s.id}')">Delete</button></td></tr>`).join('')}
  </table></div>`;
}
function renderFRows() { $('#f_rows').innerHTML = tempFields.map((f, i) => `<div style="display:flex;gap:6px;margin-bottom:6px"><input placeholder="Field Label" value="${esc(f.label)}" oninput="tempFields[${i}].label=this.value"><button class="btn s r" onclick="tempFields.splice(${i},1);renderFRows()">✕</button></div>`).join(''); }
async function saveNewSvc() {
  const n = $('#as_n').value.trim(); if (!n) return toast('Name zaroori hai');
  D.services.push({ id: nextId('SRV', 4), name: n, price: +$('#as_p').value || 0, cat: $('#as_c').value, icon: $('#as_i').value || '📄', on: true, fields: tempFields.filter(f => f.label.trim()) });
  tempFields = []; await syncRemote(true); toast('Service added!'); render();
}
async function delSvc(id) { if (!confirm('Delete service?')) return; D.services = D.services.filter(x => x.id !== id); await syncRemote(true); render(); }

function staffView() {
  const list = D.users.filter(u => u.role === 'staff');
  return `<div class="card"><h3>Create Staff</h3><div class="two"><div><label>Name</label><input id="sn"></div><div><label>Username</label><input id="su"></div><div><label>Password (8+)</label><input id="sp" type="password"></div></div><button class="btn g" style="margin-top:10px" onclick="addStaff()">Create Staff</button></div>
  <div class="card"><table>${list.map(s => `<tr><td>${s.id}</td><td>${esc(s.name)}</td><td>${esc(s.u)}</td><td><button class="btn s r" onclick="D.users=D.users.filter(x=>x.id!=='${s.id}');syncRemote(true);render()">Delete</button></td></tr>`).join('')}</table></div>`;
}
async function addStaff() {
  const n = $('#sn').value.trim(), u = $('#su').value.trim(), p = $('#sp').value;
  if (!n || !u || p.length < 8) return toast('Sab field bharein');
  D.users.push({ id: nextId('STF', 4), u, name: n, role: 'staff', services: ['ALL'], hash: await hash(p), wallet: 0, created: now() });
  await syncRemote(true); toast('Staff created!'); render();
}

function complaintsView() {
  const isAdmin = me.role === 'admin', list = isAdmin ? D.complaints : D.complaints.filter(c => c.uid === me.id);
  return `${!isAdmin ? `<div class="card"><h3>Nayi Complaint Darj Karein</h3><label>Subject</label><input id="cp_s"><label>Message</label><textarea id="cp_m" rows="2"></textarea><button class="btn" style="margin-top:8px" onclick="addComplaint()">Submit</button></div>` : ''}
  <div class="card"><h3>Complaints (${list.length})</h3>
    ${list.map(c => `<div style="padding:10px;border:1px solid var(--border);border-radius:10px;margin-bottom:8px">
      <b>${esc(c.sub)}</b> <span class="tag ${c.status}">${c.status}</span><br><small style="color:var(--mut)">${esc(c.msg)}</small>
      ${c.reply ? `<div style="margin-top:6px;color:#16a34a"><b>Admin Reply:</b> ${esc(c.reply)}</div>` : ''}
      ${isAdmin && c.status === 'Open' ? `<br><button class="btn s g" style="margin-top:6px" onclick="replyComplaint('${c.id}')">Reply & Resolve</button>` : ''}
    </div>`).join('') || '<p style="color:var(--mut)">Koi complaint nahi</p>'}
  </div>`;
}
async function addComplaint() {
  const sub = $('#cp_s').value.trim(), msg = $('#cp_m').value.trim(); if (!sub || !msg) return toast('Dono bharein');
  D.complaints.unshift({ id: nextId('TKT', 3), uid: me.id, uname: me.u, sub, msg, status: 'Open', t: now() });
  await syncRemote(true); toast('Complaint submitted'); render();
}
async function replyComplaint(id) {
  const r = prompt('Reply likhein:'); if (!r) return;
  const c = D.complaints.find(x => x.id === id); c.reply = r; c.status = 'Resolved';
  await syncRemote(true); render();
}

function reportsView() {
  return `<div class="card"><h3>💾 Backup & Export</h3><button class="btn g" onclick="backupData()">⬇ Download Live data.json</button></div>`;
}
function backupData() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify({ rev: D.rev, data: D }, null, 2)], { type: 'application/json' }));
  a.download = 'data.json'; a.click();
}

function profileView() {
  return `<div class="card" style="max-width:440px"><h3>Profile & Password</h3><label>Purana Password</label><input id="po" type="password"><label>Naya Password (8+)</label><input id="pn" type="password"><button class="btn g" style="margin-top:10px" onclick="chgPw()">Change Password</button></div>`;
}
async function chgPw() {
  if ($('#pn').value.length < 8) return toast('Min 8 akshar');
  if (await hash($('#po').value) !== me.hash) return toast('Purana password galat hai');
  me.hash = await hash($('#pn').value); await syncRemote(true); toast('Password updated!');
}

window.addEventListener('DOMContentLoaded', init);