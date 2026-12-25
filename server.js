'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rs = n => '₹' + Number(n || 0).toFixed(2);
const CATS = { all: 'Sabhi', pan: 'PAN', vehicle: 'Vehicle', voter: 'Voter', farmer: 'Farmer / Shram', health: 'Health', bank: 'Banking', postal: 'Postal', print: 'Print', photo: 'Photo', pdf: 'PDF', form: 'Forms' };
const icon = n => /^https:\/\//.test(n || '') ? n : `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/${encodeURIComponent(n || 'Memo')}/3D/${String(n || 'Memo').toLowerCase().replace(/ /g, '_')}_3d.png`;
const img = s => `<span class="ico"><img src="${esc(icon(s.icon))}" alt="" loading="lazy"></span>`;

let D = null, tab = 'in', cat = 'all', query = '', oFilter = 'All', dirty = false, busy = false, reqId = '';

function toast(m, bad) {
  const t = $('#toast');
  t.textContent = m; t.className = 'show' + (bad ? ' bad' : '');
  clearTimeout(t._t); t._t = setTimeout(() => t.className = '', 3500);
}
async function api(path, body) {
  const res = await fetch('/api/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' });
  const j = await res.json().catch(() => ({ error: 'Server se jawab nahi aaya' }));
  if (!res.ok) {
    if (res.status === 401 && path !== 'login') { D = { me: null, settings: D.settings }; render(); }
    throw new Error(j.error || 'Error');
  }
  return j;
}
async function act(path, body, okMsg) {
  if (busy) return null;
  busy = true; document.body.classList.add('busy');
  try {
    const j = await api(path, body);
    if (j.me) D = j;
    if (okMsg) toast(okMsg);
    return j;
  } catch (e) { toast(e.message, true); return null; }
  finally { busy = false; document.body.classList.remove('busy'); }
}

/* route URL me rehta hai, isliye refresh par wahi page khulta hai */
const route = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
const go = h => { if (location.hash === h) render(); else location.hash = h; };
window.addEventListener('hashchange', () => { dirty = false; reqId = ''; closeModal(); render(); window.scrollTo(0, 0); });

const NAV = {
  customer: [['home', '🏠', 'Home'], ['orders', '📋', 'Orders'], ['wallet', '💳', 'Wallet'], ['support', '💬', 'Help'], ['profile', '👤', 'Profile']],
  staff: [['queue', '📦', 'Queue'], ['support', '💬', 'Help'], ['profile', '👤', 'Profile']],
  admin: [['admin', '📊', 'Desk'], ['queue', '📦', 'Queue'], ['services', '🧩', 'Services'], ['users', '👥', 'Users'], ['money', '💰', 'Money'], ['support', '💬', 'Help'], ['settings', '⚙️', 'Settings']]
};

function render() {
  if (!D) return;
  const S = D.settings;
  document.title = S.title;
  if (!D.me) { $('#root').innerHTML = authView(S); return; }
  const nav = NAV[D.me.role];
  const r = route();
  let page = r[0] || nav[0][0];
  const allowed = nav.some(n => n[0] === page) || (D.me.role === 'customer' && page === 'service') || (D.me.role === 'admin' && page === 'home');
  if (!allowed) page = nav[0][0];
  const pages = { home: homeView, service: () => serviceView(r[1]), orders: ordersView, wallet: walletView, support: supportView, profile: profileView, queue: queueView, admin: adminView, services: servicesView, users: usersView, money: moneyView, settings: settingsView };
  const pending = D.orders.filter(o => o.status === 'Pending').length;
  $('#root').innerHTML = `
    <header class="top">
      <a class="brand" href="#/${nav[0][0]}">${S.logoUrl ? `<img src="${esc(S.logoUrl)}" alt="">` : '<i>🖨️</i>'}<b>${esc(S.title)}</b></a>
      <div class="top-r">
        ${D.me.role === 'customer' ? `<a class="chip" href="#/wallet">${rs(D.me.wallet)} <span>+</span></a>` : `<span class="chip">${esc(D.me.role.toUpperCase())}</span>`}
        <button class="iconbtn" data-act="theme" title="Theme">🌓</button>
        <button class="iconbtn" data-act="logout" title="Logout">⏻</button>
      </div>
    </header>
    ${S.notice ? `<div class="notice">📢 ${esc(S.notice)}</div>` : ''}
    <div class="layout">
      <nav class="nav">${nav.map(([id, ic, label]) => `<a href="#/${id}" class="${page === id ? 'on' : ''}"><i>${ic}</i><span>${label}</span>${id === 'queue' && pending ? `<em>${pending}</em>` : ''}</a>`).join('')}
        ${D.me.role === 'admin' ? `<a href="#/home" class="${page === 'home' ? 'on' : ''}"><i>👁️</i><span>Preview</span></a>` : ''}</nav>
      <main>${pages[page]()}</main>
    </div>`;
}

function authView(S) {
  return `<div class="auth">
    <section class="auth-art"><i>🖨️</i><h1>${esc(S.title)}</h1><p>${esc(S.notice)}</p>
      <ul><li>⚡ Turant API result</li><li>🧾 Slip seedha aapke account me</li><li>↩️ Reject par paisa wapas</li></ul></section>
    <section class="auth-card">
      <div class="tabs"><button data-act="tab" data-v="in" class="${tab === 'in' ? 'on' : ''}">Login</button><button data-act="tab" data-v="up" class="${tab === 'up' ? 'on' : ''}">Naya Account</button></div>
      ${tab === 'in' ? `<form data-form="login">
        <label>Mobile / Username<input name="user" autocomplete="username" required></label>
        <label>Password<input name="pass" type="password" autocomplete="current-password" required></label>
        <button class="btn big">Login karein</button></form>` : `<form data-form="register">
        <label>Poora Naam<input name="name" required></label>
        <label>Mobile<input name="mobile" inputmode="numeric" maxlength="10" required></label>
        <label>Username<input name="user" autocomplete="username" required></label>
        <label>Password (8+)<input name="pass" type="password" autocomplete="new-password" minlength="8" required></label>
        <button class="btn big ok">Account banayein</button></form>`}
      ${S.waNumber ? `<p class="mut center">WhatsApp: ${esc(S.waNumber)}</p>` : ''}
    </section></div>`;
}

const ticket = s => `<a class="ticket ${s.isApi ? 'api' : 'man'}" href="#/service/${esc(s.id)}">
  ${img(s)}<div class="t-body"><b>${esc(s.name)}</b><small>${esc(s.desc || '')}</small></div>
  <div class="t-stub"><strong>${rs(s.price)}</strong><span>${s.isApi ? '⚡ Instant' : '🧑‍💼 Staff'}</span></div></a>`;
function serviceGrid() {
  const list = D.services.filter(s => s.on !== false && (cat === 'all' || s.cat === cat) && s.name.toLowerCase().includes(query.toLowerCase()));
  const block = (title, sub, items) => items.length ? `<h2>${title}<small>${sub}</small></h2><div class="grid">${items.map(ticket).join('')}</div>` : '';
  return block('⚡ API Services', 'Result turant', list.filter(s => s.isApi)) + block('🛠️ Manual Services', 'Staff karke slip bhejega', list.filter(s => !s.isApi)) || '<div class="empty">Koi service nahi mili</div>';
}
function homeView() {
  const mine = D.orders, n = st => mine.filter(o => o.status === st).length;
  const cats = ['all', ...new Set(D.services.map(s => s.cat))];
  return `
    <div class="hero"><div><small>Namaste</small><h1>${esc(D.me.name)}</h1></div>
      <div class="hero-stats"><div><b>${mine.length}</b>Orders</div><div><b>${n('Pending') + n('Processing')}</b>Chal rahe</div><div><b>${n('Completed')}</b>Success</div></div></div>
    <input id="search" class="search" type="search" placeholder="🔍 Service dhoondhein…" value="${esc(query)}">
    <div class="pills">${cats.map(c => `<button data-act="cat" data-v="${esc(c)}" class="${cat === c ? 'on' : ''}">${esc(CATS[c] || c)}</button>`).join('')}</div>
    <div id="grid">${serviceGrid()}</div>
    ${D.notifications.length ? `<div class="card"><h3>🔔 Notifications</h3>${D.notifications.slice(0, 4).map(x => `<p class="note"><b>${esc(x.title)}</b> ${esc(x.msg)} <small>${esc(x.t)}</small></p>`).join('')}</div>` : ''}`;
}

function fieldHtml(f, i) {
  const req = f.req ? 'required' : '';
  let c;
  if (f.type === 'dropdown') c = `<select name="f${i}" ${req}><option value="">-- Chuniye --</option>${String(f.opts || '').split(',').map(o => o.trim()).filter(o => o && !o.startsWith('--')).map(o => `<option>${esc(o)}</option>`).join('')}</select>`;
  else if (f.type === 'file') c = `<input name="f${i}" type="file" accept="image/jpeg,image/png,application/pdf" ${req}>`;
  else c = `<input name="f${i}" type="${['tel', 'email', 'number', 'date'].includes(f.type) ? f.type : 'text'}" placeholder="${esc(f.placeholder || '')}" ${req}>`;
  return `<label>${esc(f.label)}${f.req ? ' <em>*</em>' : ''}${c}</label>`;
}
function serviceView(id) {
  const s = D.services.find(x => x.id === id && x.on !== false);
  if (!s) return '<div class="empty">Service abhi uplabdh nahi hai. <a href="#/home">Home</a></div>';
  const cust = D.me.role === 'customer', low = cust && D.me.wallet < s.price;
  const recent = D.orders.filter(o => o.sid === s.id && o.uid === D.me.id).slice(0, 5);
  return `
    <a class="back" href="#/home">← Sabhi services</a>
    <div class="card form-card ${s.isApi ? 'api' : 'man'}">
      <div class="svc-head">${img(s)}<div><h1>${esc(s.name)}</h1><p class="mut">${esc(s.desc || '')}</p></div></div>
      <form data-form="order" data-id="${esc(s.id)}">
        <div class="fields">${(s.fields || []).map(fieldHtml).join('')}</div>
        ${s.isApi ? '' : '<label class="check"><input type="checkbox" required> Yeh details meri hain ya unki sahmati se di gayi hain</label>'}
        <div class="bill"><span>Rate <b>${rs(s.price)}</b></span><span>Balance <b>${rs(D.me.wallet)}</b></span></div>
        ${low ? '<a class="btn big warn" href="#/wallet">Balance kam hai: Add Money</a>' : `<button class="btn big" ${cust ? '' : 'disabled'}>${s.isApi ? '⚡ Result nikalein' : '✈ Submit karein'}</button>`}
        <p class="mut center">Fail ya reject hone par poora paisa wallet me wapas.</p>
      </form>
    </div>
    ${recent.length ? `<h2>Haal ke orders</h2>${recent.map(orderCard).join('')}` : ''}`;
}

const fileLinks = id => `<a class="btn s ghost" href="/api/file/${esc(id)}" target="_blank" rel="noopener">👁️ Dekhein</a> <a class="btn s ok" href="/api/file/${esc(id)}?dl=1">⬇ Download</a>`;
const kv = obj => Object.entries(obj || {}).map(([k, v]) => `<div class="kv"><span>${esc(k)}</span><b>${esc(typeof v === 'object' ? JSON.stringify(v) : v)}</b></div>`).join('');
function orderCard(o) {
  return `<article class="order ${esc(o.status)}">
    <div class="o-top"><b>${esc(o.sname)}</b><span class="tag ${esc(o.status)}">${esc(o.status === 'Completed' ? 'Success' : o.status)}</span></div>
    <small class="mut">#${esc(o.id)} · ${o.isApi ? 'API' : 'Manual'} · ${rs(o.price)} · ${esc(o.t)}</small>
    ${o.status === 'Rejected' ? `<p class="reason"><b>Reject ka karan:</b> ${esc(o.reason)}<br><small>${rs(o.price)} wallet me wapas.</small></p>` : ''}
    ${o.apiResult ? `<div class="result">${kv(o.apiResult)}</div>` : ''}
    ${o.result && o.result.note ? `<p class="okmsg">📝 ${esc(o.result.note)}</p>` : ''}
    ${o.result && o.result.file ? `<div class="row">🧾 Aapki slip: ${fileLinks(o.result.file)}</div>` : ''}
  </article>`;
}
const filters = list => `<div class="pills">${['All', 'Pending', 'Processing', 'Completed', 'Rejected'].map(f => `<button data-act="filter" data-v="${f}" class="${oFilter === f ? 'on' : ''}">${f} (${f === 'All' ? list.length : list.filter(o => o.status === f).length})</button>`).join('')}</div>`;
const filtered = list => list.filter(o => oFilter === 'All' || o.status === oFilter);
function ordersView() {
  return `<h1>Mere Orders</h1>${filters(D.orders)}${filtered(D.orders).map(orderCard).join('') || '<div class="empty">Koi order nahi</div>'}`;
}
function queueView() {
  const manual = D.orders.filter(o => !o.isApi);
  return `<h1>Manual Order Queue</h1>${filters(manual)}${filtered(manual).map(o => `
    <article class="order ${esc(o.status)}">
      <div class="o-top"><b>${esc(o.sname)}</b><span class="tag ${esc(o.status)}">${esc(o.status)}</span></div>
      <small class="mut">#${esc(o.id)} · ${esc(o.uname)} · ${rs(o.price)} · ${esc(o.t)}</small>
      ${o.reason ? `<p class="reason">${esc(o.reason)}</p>` : ''}
      <div class="row"><button class="btn s" data-act="open" data-id="${esc(o.id)}">${o.status === 'Pending' || o.status === 'Processing' ? 'Kholein: Success / Reject' : 'Details dekhein'}</button>
      ${o.result && o.result.file ? fileLinks(o.result.file) : ''}</div>
    </article>`).join('') || '<div class="empty">Queue khali hai</div>'}`;
}
const closeModal = () => { $('#modal').innerHTML = ''; };
function openOrder(id) {
  const o = D.orders.find(x => x.id === id);
  if (!o) return;
  const open = o.status === 'Pending' || o.status === 'Processing';
  $('#modal').innerHTML = `<div class="overlay"><div class="sheet">
    <div class="o-top"><h3>#${esc(o.id)} ${esc(o.sname)}</h3><button class="iconbtn dark" data-act="close">✕</button></div>
    <p class="mut">${esc(o.uname)} · ${rs(o.price)} · ${esc(o.status)}</p>
    ${(o.data || []).map(d => d.file ? `<div class="kv"><span>${esc(d.label)}</span><div>${fileLinks(d.file)}</div></div>` : `<div class="kv"><span>${esc(d.label)}</span><b>${esc(d.value)}</b></div>`).join('')}
    ${open ? `
      ${o.status === 'Pending' ? `<button class="btn s ghost" data-act="processing" data-id="${esc(o.id)}">Processing mark karein</button>` : ''}
      <form data-form="success" data-id="${esc(o.id)}" class="box okbox"><h4>✅ Success</h4>
        <label>Slip (JPG / PNG / PDF)<input name="slip" type="file" accept="image/jpeg,image/png,application/pdf"></label>
        <label>Note<input name="note" placeholder="Kaam ho gaya"></label>
        <button class="btn ok">Success karke customer ko bhejein</button></form>
      <form data-form="reject" data-id="${esc(o.id)}" class="box nobox"><h4>✕ Reject</h4>
        <label>Karan (customer ko dikhega)<textarea name="reason" required></textarea></label>
        <button class="btn bad">Reject aur refund</button></form>` : ''}
  </div></div>`;
}

function walletView() {
  return `<div class="wallet-card"><small>Wallet Balance</small><b>${rs(D.me.wallet)}</b></div>
    <div class="card"><h3>Add Money</h3>${D.rzp ? `<div class="pills">${[50, 100, 200, 500].map(a => `<button data-act="amt" data-v="${a}">₹${a}</button>`).join('')}</div>
      <form data-form="pay"><label>Amount (₹)<input name="amount" type="number" min="1" max="50000" step="1" required></label><button class="btn big ok">Razorpay se Pay karein</button></form>` : '<p class="mut">Online payment abhi chalu nahi hai. Admin se sampark karein.</p>'}</div>
    <div class="card"><h3>History</h3>${txnTable(D.txns)}</div>`;
}
const txnTable = list => list.length ? `<div class="tw"><table><tr><th>Time</th><th>User</th><th>Type</th><th>Amount</th><th>Detail</th></tr>${list.map(t => `<tr><td>${esc(t.t)}</td><td>${esc(t.uname)}</td><td>${esc(t.type)}</td><td>${rs(t.amt)}</td><td>${esc(t.reason)}</td></tr>`).join('')}</table></div>` : '<p class="mut">Abhi koi entry nahi</p>';

function supportView() {
  const cust = D.me.role === 'customer';
  return `<h1>Complaints / Help</h1>
    ${cust ? '<form data-form="complaint" class="card"><label>Aapki problem<textarea name="msg" required></textarea></label><button class="btn">Bhejein</button></form>' : ''}
    ${D.complaints.map(c => `<article class="order"><div class="o-top"><b>${esc(c.id)} · ${esc(c.uname)}</b><span class="tag ${esc(c.status)}">${esc(c.status)}</span></div><p>${esc(c.msg)}</p>
      ${c.reply ? `<p class="okmsg">Jawab: ${esc(c.reply)}</p>` : ''}
      ${!cust && c.status === 'Open' ? `<form data-form="reply" data-id="${esc(c.id)}" class="row"><input name="reply" placeholder="Jawab likhein" required><button class="btn s">Send</button></form>` : ''}</article>`).join('') || '<div class="empty">Koi complaint nahi</div>'}`;
}
function profileView() {
  return `<h1>Profile</h1><div class="card"><div class="kv"><span>ID</span><b>${esc(D.me.id)}</b></div><div class="kv"><span>Naam</span><b>${esc(D.me.name)}</b></div><div class="kv"><span>Mobile</span><b>${esc(D.me.mobile || '-')}</b></div></div>
    <form data-form="password" class="card"><h3>Password badlein</h3><label>Purana password<input name="old" type="password" required></label><label>Naya password (8+)<input name="next" type="password" minlength="8" required></label><button class="btn">Update</button></form>`;
}

function adminView() {
  const o = D.orders, n = s => o.filter(x => x.status === s).length;
  const stat = (l, v) => `<div class="stat"><small>${l}</small><b>${v}</b></div>`;
  return `<h1>Admin Desk</h1>
    <div class="wallet-card admin"><small>Admin Wallet (success orders ki kamai)</small><b>${rs(D.adminWallet)}</b></div>
    <div class="stats">${stat('Users', D.users.length)}${stat('Pending', n('Pending'))}${stat('Success', n('Completed'))}${stat('Rejected', n('Rejected'))}</div>
    <div class="card"><p>API key: <b>${D.config.quizella ? 'set hai' : 'set nahi'}</b> · Razorpay: <b>${D.rzp ? 'set hai' : 'set nahi'}</b> · Telegram: <b>${D.config.telegram ? 'set hai' : 'set nahi'}</b></p>
      <a class="btn" href="#/queue">Order queue kholein</a> <a class="btn ghost" href="/api/backup">⬇ Backup</a></div>
    <form data-form="announce" class="card"><h3>Notification bhejein</h3><label>User ID ya ALL<input name="uid" value="ALL"></label><label>Message<input name="msg" required></label><button class="btn">Bhejein</button></form>
    <div class="card"><h3>Activity Log</h3><div class="tw"><table>${D.logs.map(l => `<tr><td>${esc(l.t)}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td><td>${esc(l.detail)}</td></tr>`).join('')}</table></div></div>`;
}
const fieldLines = s => (s.fields || []).map(f => `${f.label} | ${f.type}${f.type === 'dropdown' ? ':' + (f.opts || '') : ''}${f.req ? '' : ' | optional'}`).join('\n');
function serviceForm(s) {
  return `<form data-form="service" data-id="${esc(s.id || '')}">
    <div class="fields"><label>Naam<input name="name" value="${esc(s.name || '')}" required></label>
    <label>Price (₹)<input name="price" type="number" min="0" step="0.5" value="${esc(s.price ?? 50)}" required></label>
    <label>Category<select name="cat">${Object.entries(CATS).filter(c => c[0] !== 'all').map(([k, v]) => `<option value="${k}" ${s.cat === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    <label>Description<input name="desc" value="${esc(s.desc || '')}"></label></div>
    ${s.isApi ? `<label>Quizella endpoint (khali = free public API)<input name="endpoint" value="${esc(s.endpoint || '')}" placeholder="/api/v1/....php"></label>`
    : `<label>Fields: har line me "Naam | type". Type: text, tel, email, number, date, file, dropdown:A,B<textarea name="fields" rows="6" required>${esc(s.id ? fieldLines(s) : 'Poora Naam | text\nMobile Number | tel\nDocument | file')}</textarea></label>`}
    <button class="btn ok">Save</button></form>`;
}
function servicesView() {
  const row = s => `<details class="card" data-key="${esc(s.id)}"><summary>${img(s)}<b>${esc(s.name)}</b><span>${rs(s.price)}</span><span class="tag ${s.on !== false ? 'ON' : 'OFF'}">${s.on !== false ? 'ON' : 'OFF'}</span></summary>
    ${serviceForm(s)}<div class="row"><button class="btn s ghost" data-act="toggle" data-id="${esc(s.id)}">${s.on !== false ? 'Band karein' : 'Chalu karein'}</button>${s.isApi ? '' : `<button class="btn s bad" data-act="delete" data-id="${esc(s.id)}">Delete</button>`}</div></details>`;
  return `<h1>Services</h1><details class="card add" data-key="new"><summary><b>➕ Nayi Manual Service</b></summary>${serviceForm({})}</details>
    <h2>⚡ API</h2>${D.services.filter(s => s.isApi).map(row).join('')}<h2>🛠️ Manual</h2>${D.services.filter(s => !s.isApi).map(row).join('')}`;
}
function usersView() {
  return `<h1>Users & Staff</h1>
    <form data-form="staff" class="card"><h3>Staff ID banayein</h3><div class="fields"><label>Naam<input name="name" required></label><label>Username<input name="user" required></label><label>Password (8+)<input name="pass" type="password" minlength="8" required></label></div><button class="btn ok">Banayein</button></form>
    ${D.users.map(u => `<article class="order"><div class="o-top"><b>${esc(u.name)} <small class="mut">${esc(u.id)} · ${esc(u.role)}</small></b><span class="tag ${u.locked ? 'OFF' : 'ON'}">${u.locked ? 'Blocked' : 'Active'}</span></div>
      <small class="mut">${esc(u.u)} ${esc(u.mobile)} · Wallet ${rs(u.wallet)}</small>
      ${u.id !== D.me.id ? `<div class="row"><button class="btn s ${u.locked ? 'ok' : 'bad'}" data-act="lock" data-id="${esc(u.id)}">${u.locked ? 'Unblock' : 'Block'}</button><button class="btn s ghost" data-act="reset" data-id="${esc(u.id)}">Password reset</button></div>` : ''}</article>`).join('')}`;
}
function moneyView() {
  return `<h1>Wallet & Payments</h1>
    <form data-form="wallet" class="card"><h3>Customer wallet Add / Deduct</h3><div class="fields"><label>User ID ya username<input name="user" required></label><label>Amount<input name="amount" type="number" min="1" step="0.01" required></label><label>Type<select name="type"><option value="Credit">Add</option><option value="Debit">Deduct</option></select></label><label>Karan<input name="reason"></label></div><button class="btn">Save</button></form>
    <div class="card"><h3>Razorpay Payments</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Amount</th><th>Status</th><th>Time</th></tr>${D.pays.map(p => `<tr><td>${esc(p.id)}</td><td>${esc(p.uname)}</td><td>${rs(p.amt)}</td><td>${esc(p.status)}</td><td>${esc(p.t)}</td></tr>`).join('')}</table></div></div>
    <div class="card"><h3>Transactions</h3>${txnTable(D.txns)}</div>`;
}
function settingsView() {
  const S = D.settings;
  return `<h1>Settings</h1><form data-form="settings" class="card">
    <label>Website Name<input name="title" value="${esc(S.title)}"></label><label>Top Notice<input name="notice" value="${esc(S.notice)}"></label>
    <label>WhatsApp Number<input name="waNumber" value="${esc(S.waNumber)}"></label><label>Logo URL (https)<input name="logoUrl" value="${esc(S.logoUrl)}"></label>
    <label>Telegram Bot Token (khali = purana rahega)<input name="tgBotToken" type="password"></label><label>Telegram Chat ID<input name="tgChatId" value="${esc(D.config.tgChatId)}"></label>
    <button class="btn ok">Save</button></form>
    <form data-form="password" class="card"><h3>Mera password</h3><p class="mut">Admin ka password Render ke ADMIN_PASSWORD se tay hota hai; wahan badlein.</p><label>Purana<input name="old" type="password" required></label><label>Naya (8+)<input name="next" type="password" minlength="8" required></label><button class="btn">Update</button></form>`;
}

/* ---------- files: badi photo ko phone me hi chhota karte hain ---------- */
const readUrl = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(blob); });
async function packFile(file) {
  if (!file) return null;
  if (file.type.startsWith('image/') && file.size > 600 * 1024) {
    try {
      const bmp = await createImageBitmap(file);
      const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
      const c = document.createElement('canvas');
      c.width = bmp.width * k; c.height = bmp.height * k;
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(bmp, 0, 0, c.width, c.height);
      return { name: file.name, dataUrl: c.toDataURL('image/jpeg', 0.85) };
    } catch (e) { /* original bhej dete hain */ }
  }
  if (file.size > 5 * 1024 * 1024) throw new Error(`${file.name}: 5MB se chhoti file chunein`);
  return { name: file.name, dataUrl: await readUrl(file) };
}

/* ---------- events ---------- */
const forms = {
  login: async v => { if (await act('login', v)) go(location.hash || '#/'); },
  register: async v => { if (await act('register', v, 'Account ban gaya')) go('#/home'); },
  async order(v, form) {
    const s = D.services.find(x => x.id === form.dataset.id);
    const btn = form.querySelector('button'), label = btn.textContent;
    btn.disabled = true; btn.textContent = '⏳ Ruko…';
    try {
      const values = [];
      for (let i = 0; i < s.fields.length; i++) {
        const el = form.elements['f' + i];
        values.push(s.fields[i].type === 'file' ? await packFile(el.files[0]) : el.value);
      }
      reqId = reqId || crypto.getRandomValues(new Uint32Array(4)).join('-');
      const j = await act('order', { sid: s.id, values, reqId });
      if (!j) return;
      reqId = ''; dirty = false; oFilter = 'All';
      const o = j.orders.find(x => x.id === j.orderId);
      toast(o.status === 'Rejected' ? `${o.reason}. Paisa wapas.` : o.status === 'Completed' ? 'Result aa gaya' : 'Order admin ko bhej diya', o.status === 'Rejected');
      go('#/orders');
    } catch (e) { toast(e.message, true); }
    finally { btn.disabled = false; btn.textContent = label; }
  },
  async success(v, form) {
    try {
      const file = await packFile(form.elements.slip.files[0]);
      if (await act('orderStatus', { id: form.dataset.id, status: 'Completed', note: v.note, file }, 'Customer ko bhej diya')) { closeModal(); render(); }
    } catch (e) { toast(e.message, true); }
  },
  reject: async (v, f) => { if (await act('orderStatus', { id: f.dataset.id, status: 'Rejected', reason: v.reason }, 'Reject + refund ho gaya')) { closeModal(); render(); } },
  async pay(v) {
    if (!window.Razorpay) return toast('Payment window load nahi hui. Internet check karein.', true);
    const j = await act('payCreate', { amount: Number(v.amount) });
    if (!j) return;
    new window.Razorpay({
      key: j.pay.key, order_id: j.pay.orderId, amount: j.pay.amount, currency: 'INR', name: j.pay.name,
      prefill: { name: D.me.name, contact: D.me.mobile },
      handler: async resp => {
        for (let i = 0; i < 20 && busy; i++) await new Promise(r => setTimeout(r, 300));
        if (await act('payVerify', resp, 'Paisa wallet me add ho gaya')) { dirty = false; render(); }
      }
    }).open();
  },
  complaint: async v => saved(await act('complaint', v, 'Complaint bhej di')),
  reply: async (v, f) => saved(await act('reply', { id: f.dataset.id, ...v }, 'Jawab bhej diya')),
  password: async v => saved(await act('password', v, 'Password badal gaya')),
  service: async (v, f) => saved(await act('saveService', { id: f.dataset.id, ...v }, 'Save ho gaya')),
  staff: async v => saved(await act('createStaff', v, 'Staff ban gaya')),
  wallet: async v => saved(await act('wallet', v, 'Wallet update')),
  announce: async v => saved(await act('announce', v, 'Bhej diya')),
  settings: async v => saved(await act('settings', v, 'Save ho gaya'))
};
function saved(ok) { if (ok) { dirty = false; render(); } }

document.addEventListener('submit', e => {
  const form = e.target.closest('form[data-form]');
  if (!form) return;
  e.preventDefault();
  const v = {};
  new FormData(form).forEach((val, k) => { if (typeof val === 'string') v[k] = val; });
  forms[form.dataset.form](v, form);
});
document.addEventListener('input', e => {
  if (e.target.id === 'search') { query = e.target.value; $('#grid').innerHTML = serviceGrid(); }
  else if (e.target.closest('form')) dirty = true;
});
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const { act: a, v, id } = el.dataset;
  if (a === 'tab') { tab = v; render(); }
  else if (a === 'cat') { cat = v; render(); }
  else if (a === 'filter') { oFilter = v; render(); }
  else if (a === 'theme') { const d = document.documentElement.classList.toggle('dark'); try { localStorage.setItem('theme', d ? 'd' : 'l'); } catch (er) {} }
  else if (a === 'logout') { if (await act('logout', {})) { D = await api('me'); location.hash = ''; render(); } }
  else if (a === 'open') openOrder(id);
  else if (a === 'close') closeModal();
  else if (a === 'processing') { if (await act('orderStatus', { id, status: 'Processing' })) { render(); openOrder(id); } }
  else if (a === 'amt') { $('input[name=amount]').value = v; }
  else if (a === 'toggle') saved(await act('toggleService', { id }));
  else if (a === 'delete') { if (confirm('Service delete karein?')) saved(await act('deleteService', { id })); }
  else if (a === 'lock') saved(await act('lockUser', { id }));
  else if (a === 'reset') { const next = prompt('Naya password (8+ akshar):'); if (next) saved(await act('resetPassword', { id, next }, 'Password badal gaya')); }
});

/* status apne aap update; form bharte waqt page nahi chhedte */
setInterval(async () => {
  if (!D || !D.me || busy || document.hidden) return;
  try {
    const j = await api('me?v=' + D.ver);
    if (j.same || busy) return;
    D = j;
    if (!dirty && !$('#modal').innerHTML && !$('details[open]') && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) render();
  } catch (e) {}
}, 6000);

(async function start() {
  try { if (localStorage.getItem('theme') === 'd') document.documentElement.classList.add('dark'); } catch (e) {}
  try { D = await api('me'); render(); }
  catch (e) { $('#root').innerHTML = '<p class="boot">Server se judne me dikkat. Page refresh karein.</p>'; }
})();
