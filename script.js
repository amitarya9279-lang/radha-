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
 id: 'SRV0009', name: 'LL EXAM ADVANCE — 10 MINUTE KE ANDAR', price: 40, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
 cat: 'exam', placement: 'main', serverLabel: 'PREMIUM DARK AUTO SERVER', badge: 'VIP', sortOrder: -100, deliveryTime: '10 Min',
 premiumDark: true, isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/ll_exam.php',
 desc: 'Sabse premium service — Data apne aap submit hota hai. Reject par poora paisa turant wallet me wapas.',
 fields: [
 { label: 'Application Number', param: 'app_no', type: 'text', placeholder: 'Jaise 5031618526', req: true },
 { label: 'Password', param: 'password', type: 'password', placeholder: 'JAISE AB12CD', req: true },
 { label: 'Date Of Birth', param: 'dob', type: 'text', placeholder: 'DD-MM-YYYY', req: true },
 { label: 'State', param: 'state', type: 'dropdown', opts: '-- State chuniye --,Bihar,Jharkhand,Uttar Pradesh,Delhi,West Bengal,Madhya Pradesh,Rajasthan,Maharashtra,Other', req: true },
 { label: 'Applicant ki Passport Size Photo', param: 'photo', type: 'file', req: true },
 { label: 'Message', param: 'message', type: 'text', placeholder: 'Admin ko dikhega', req: false }
 ],
 instructions: ['9, 10 ya 11 digit ka Application Number sahi dalein.', 'SMS me aaya 6 character ka Password dalein.', 'Reject hone par poora paisa turant wallet me wapas aa jayega.']
 },
 {
 id: 'SRV0010', name: 'PAN Card Info', price: 20, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Get Instant API', badge: 'API LIVE', sortOrder: 10, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_info.php',
 desc: 'Instant name, DOB aur PAN status verify',
 fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true }],
 instructions: ['5 letters + 4 digits + 1 letter sahi darj karein.', 'API fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0011', name: 'PAN Apply Correction', price: 150, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'EKYC / Form 49A', badge: 'HOT', sortOrder: 11, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_correction.php',
 desc: 'Naya PAN ya Correction apply karein (EKYC / Form 49A)',
 fields: [
 { label: 'Full Name', param: 'name', type: 'text', placeholder: 'Enter Full Name', req: true },
 { label: 'Gender', param: 'gender', type: 'dropdown', opts: 'Male,Female,Other', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true },
 { label: 'Email ID', param: 'email', type: 'text', placeholder: '<EMAIL>', req: true },
 { label: 'Application Mode', param: 'mode', type: 'dropdown', opts: 'EKYC,Physical', req: true },
 { label: 'Application Type', param: 'atype', type: 'dropdown', opts: 'PAN - Indian Citizen (Form 49A),PAN Correction / Reprint', req: true }
 ],
 instructions: ['Poora naam, mobile aur email sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0012', name: 'PAN Find', price: 30, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Find PAN Details', badge: 'API LIVE', sortOrder: 12, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_find.php',
 desc: 'Reference / ID daalein, linked PAN turant milega',
 fields: [{ label: 'ID / Reference Number', param: 'id', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
 instructions: ['Charge sirf PAN milne par kattega.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Get PAN Details', badge: 'API LIVE', sortOrder: 13, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_details.php',
 desc: 'PAN number daalein - naam, pita ka naam, DOB, gender turant',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Customer Consent', param: 'consent', type: 'dropdown', opts: 'Haan - Customer samne hai aur sahmati di hai', req: true }
 ],
 instructions: ['Record na mile to auto-refund.', 'Customer ki sahmati zaroori hai.']
 },
 {
 id: 'SRV0014', name: 'PAN Card Print', price: 10, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Print PAN', badge: 'FAST', sortOrder: 14, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_print.php',
 desc: 'PAN card ki print order karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Print Type', param: 'ptype', type: 'dropdown', opts: 'Normal,Premium', req: true }
 ],
 instructions: ['Print order turant place ho jayega.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0015', name: 'PAN Link Aadhaar', price: 25, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Link PAN-Aadhaar', badge: 'API LIVE', sortOrder: 15, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_link_aadhaar.php',
 desc: 'PAN aur Aadhaar link karne ki status check karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Aadhaar Number', param: 'aadhaar', type: 'text', placeholder: '1234 5678 9012', req: true }
 ],
 instructions: ['PAN aur Aadhaar dono sahi dalein.', 'Link status turant dikhega.']
 },
 {
 id: 'SRV0016', name: 'PAN Verify', price: 15, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Verify PAN', badge: 'API LIVE', sortOrder: 16, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_verify.php',
 desc: 'PAN number verify karein — valid ya invalid',
 fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true }],
 instructions: ['Sirf valid PAN number dalein.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0017', name: 'PAN Reprint', price: 50, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Reprint', badge: 'HOT', sortOrder: 17, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_reprint.php',
 desc: 'PAN card ki duplicate copy order karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Reprint order turant place ho jayega.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0018', name: 'PAN Status', price: 10, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Status', badge: 'API LIVE', sortOrder: 18, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_status.php',
 desc: 'PAN application ka status check karein',
 fields: [{ label: 'Acknowledgement Number', param: 'ack', type: 'text', placeholder: '15 digit acknowledgement number', req: true }],
 instructions: ['15 digit acknowledgement number sahi dalein.', 'Status turant dikhega.']
 },
 {
 id: 'SRV0019', name: 'PAN Correction', price: 100, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Correction', badge: 'HOT', sortOrder: 19, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_correction_v2.php',
 desc: 'PAN details mein correction karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Correct Name', param: 'name', type: 'text', placeholder: 'Enter Correct Name', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Sahi details dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0020', name: 'PAN Surrender', price: 75, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Surrender', badge: 'API LIVE', sortOrder: 20, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_surrender.php',
 desc: 'PAN card surrender karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Reason', param: 'reason', type: 'text', placeholder: 'Reason for surrender', req: true }
 ],
 instructions: ['Reason sahi dalein.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0021', name: 'PAN Duplicate', price: 60, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Duplicate', badge: 'HOT', sortOrder: 21, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_duplicate.php',
 desc: 'PAN card ki duplicate copy order karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Duplicate order turant place ho jayega.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0022', name: 'PAN Update', price: 90, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Update', badge: 'API LIVE', sortOrder: 22, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_update.php',
 desc: 'PAN details update karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true },
 { label: 'Email ID', param: 'email', type: 'text', placeholder: '<EMAIL>', req: true }
 ],
 instructions: ['Sahi mobile aur email dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0023', name: 'PAN Name Change', price: 120, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Name Change', badge: 'HOT', sortOrder: 23, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_name_change.php',
 desc: 'PAN mein naam change karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'New Name', param: 'new_name', type: 'text', placeholder: 'Enter New Name', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Naya naam sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0024', name: 'PAN DOB Change', price: 110, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN DOB Change', badge: 'API LIVE', sortOrder: 24, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_dob_change.php',
 desc: 'PAN mein DOB change karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'New DOB', param: 'new_dob', type: 'text', placeholder: 'DD-MM-YYYY', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Naya DOB sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0025', name: 'PAN Address Change', price: 100, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Address Change', badge: 'API LIVE', sortOrder: 25, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_address_change.php',
 desc: 'PAN mein address change karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'New Address', param: 'new_address', type: 'text', placeholder: 'Enter New Address', req: true },
 { label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: 'Enter Mobile Number', req: true }
 ],
 instructions: ['Naya address sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0026', name: 'PAN Mobile Update', price: 40, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Mobile Update', badge: 'API LIVE', sortOrder: 26, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_mobile_update.php',
 desc: 'PAN mein mobile number update karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'New Mobile', param: 'new_mobile', type: 'text', placeholder: 'Enter New Mobile', req: true }
 ],
 instructions: ['Naya mobile number sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0027', name: 'PAN Email Update', price: 40, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Email Update', badge: 'API LIVE', sortOrder: 27, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_email_update.php',
 desc: 'PAN mein email ID update karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'New Email', param: 'new_email', type: 'text', placeholder: 'Enter New Email', req: true }
 ],
 instructions: ['Naya email ID sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0028', name: 'PAN Signature Update', price: 40, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'PAN Signature Update', badge: 'API LIVE', sortOrder: 28, deliveryTime: 'Fast',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_signature_update.php',
 desc: 'PAN mein signature update karein',
 fields: [
 { label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'ABCDE1234F', req: true },
 { label: 'Signature Photo', param: 'signature', type: 'file', placeholder: 'Signature ki photo upload karein', req: true }
 ],
 instructions: ['Signature ki saaf photo upload karein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 }
];

let services = JSON.parse(JSON.stringify(SEED_SERVICES));
let currentUser = null;
let currentCategory = null;
let currentService = null;

function showPage(pageId) {
 document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
 const page = $(`#${pageId}`);
 if (page) page.classList.remove('hidden');
}

function showToast(msg, type = 'info') {
 const t = $('#toast');
 if (!t) return;
 t.textContent = msg;
 t.className = 'toast show ' + type;
 setTimeout(() => t.classList.remove('show'), 3000);
}

function formatMoney(n) {
 return '₹' + Number(n || 0).toLocaleString('en-IN');
}

function loadServices() {
 const grid = $('#servicesGrid');
 if (!grid) return;
 grid.innerHTML = '';
 const list = services.filter(s => s.placement === 'main')
 .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
 list.forEach(svc => {
 const card = document.createElement('div');
 card.className = 'service-card';
 card.innerHTML = `
 <div class="card-icon">${svc.icon}</div>
 <div class="card-info">
 <div class="card-title">${esc(svc.name)}</div>
 <div class="card-price">${formatMoney(svc.price)}</div>
 <div class="card-badge">${esc(svc.badge || '')}</div>
 </div>
 <button class="order-btn" onclick="openService('${esc(svc.id)}')">Order</button>
 `;
 grid.appendChild(card);
 });
}

function openService(id) {
 currentService = services.find(s => s.id === id);
 if (!currentService) return;
 const panel = $('#servicePanel');
 const fields = $('#serviceFields');
 if (!panel || !fields) return;
 fields.innerHTML = '';
 currentService.fields.forEach(f => {
 let inputHtml = '';
 if (f.type === 'dropdown') {
 const opts = f.opts.split(',');
 inputHtml = `<select class="form-input" data-param="${esc(f.param)}">
 <option value="">${esc(f.label)} chuniye</option>
 ${opts.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('')}
 </select>`;
 } else if (f.type === 'file') {
 inputHtml = `<input type="file" class="form-input" data-param="${esc(f.param)}" accept="image/*,application/pdf">`;
 } else {
 inputHtml = `<input type="${f.type}" class="form-input" data-param="${esc(f.param)}" placeholder="${esc(f.placeholder || '')}">`;
 }
 fields.innerHTML += `
 <div class="field-row">
 <label>${esc(f.label)}${f.req ? ' *' : ''}</label>
 ${inputHtml}
 </div>
 `;
 });
 $('#serviceTitle').textContent = esc(currentService.name);
 $('#servicePrice').textContent = formatMoney(currentService.price);
 $('#serviceDesc').textContent = esc(currentService.desc || '');
 panel.classList.remove('hidden');
}

function closeService() {
 $('#servicePanel').classList.add('hidden');
 currentService = null;
}

async function placeOrder() {
 if (!currentService) return showToast('Service select nahi hua', 'error');
 if (!currentUser) return showToast('Pehle login karein', 'error');
 const formData = {};
 let missing = [];
 currentService.fields.forEach(f => {
 const el = $(`[data-param="${esc(f.param)}"]`);
 if (!el) return;
 let val = el.type === 'file' ? (el.files[0] || null) : el.value.trim();
 if (f.req && !val) missing.push(f.label);
 formData[f.param] = val;
 });
 if (missing.length) {
 return showToast('Pura karein: ' + missing.join(', '), 'error');
 }
 try {
 const res = await fetch('/api/order', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ serviceId: currentService.id, fields: formData })
 });
 const data = await res.json();
 if (data.ok) {
 showToast('Order place ho gaya!', 'success');
 closeService();
 } else {
 showToast(data.error || 'Order fail hua', 'error');
 }
 } catch (e) {
 showToast('Server se connect nahi ho paaya', 'error');
 }
}

async function handleLogin(e) {
 e.preventDefault();
 const mobile = $('#loginMobile').value.trim();
 const password = $('#loginPassword').value;
 if (!mobile || !password) return showToast('Mobile aur password dono dalein', 'error');
 try {
 const res = await fetch('/api/login', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ mobile, password })
 });
 const data = await res.json();
 if (data.ok && data.user) {
 currentUser = data.user;
 $('#userName').textContent = esc(currentUser.name || currentUser.mobile);
 $('#walletBalance').textContent = formatMoney(currentUser.wallet || 0);
 showPage('dashboard');
 loadServices();
 showToast('Login successful', 'success');
 } else {
 showToast(data.error || 'Login fail hua', 'error');
 }
 } catch (err) {
 showToast('Server se connect nahi ho paaya', 'error');
 }
}

async function handleRegister(e) {
 e.preventDefault();
 const name = $('#regName').value.trim();
 const mobile = $('#regMobile').value.trim();
 const password = $('#regPassword').value;
 if (!name || !mobile || !password) return showToast('Sabhi field bharein', 'error');
 try {
 const res = await fetch('/api/register', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ name, mobile, password })
 });
 const data = await res.json();
 if (data.ok) {
 showToast('Register ho gaye, ab login karein', 'success');
 showPage('login');
 } else {
 showToast(data.error || 'Register fail hua', 'error');
 }
 } catch (err) {
 showToast('Server se connect nahi ho paaya', 'error');
 }
}

function logout() {
 currentUser = null;
 showPage('login');
 $('#loginMobile').value = '';
 $('#loginPassword').value = '';
}

document.addEventListener('DOMContentLoaded', () => {
 const loginForm = $('#loginForm');
 const regForm = $('#regForm');
 const placeBtn = $('#placeOrderBtn');
 const closeBtn = $('#closeServicePanel');
 if (loginForm) loginForm.addEventListener('submit', handleLogin);
 if (regForm) regForm.addEventListener('submit', handleRegister);
 if (placeBtn) placeBtn.addEventListener('click', placeOrder);
 if (closeBtn) closeBtn.addEventListener('click', closeService);
 window.openService = openService;
 window.closeService = closeService;
});
