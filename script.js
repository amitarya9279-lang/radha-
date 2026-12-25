Yeh hai aapka **poora, sahi aur copy karne yogya** `script.js` code. Syntax error theek kar diya hai — ab directly copy karke save karein.

```javascript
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
 price: 40, discount: 0, commission: 0,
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
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_info.php',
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
 { label: 'Email ID', type: 'text', placeholder: '<EMAIL>', req: true },
 { label: 'Application Mode', type: 'dropdown', opts: 'EKYC,Physical', req: true },
 { label: 'Application Type', type: 'dropdown', opts: 'PAN - Indian Citizen (Form 49A),PAN Correction / Reprint', req: true }
 ],
 instructions: ['Poora naam, mobile aur email sahi dalein.', 'Reject hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0012', name: 'PAN Find', price: 30, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Find PAN Details', badge: 'API LIVE', sortOrder: 12, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_find.php',
 desc: 'Reference / ID daalein, linked PAN turant milega', on: true, visCust: true, visStaff: true, archived: false,
 fields: [{ label: 'ID / Reference Number', param: 'id', type: 'text', placeholder: 'Reference ya ID number dalein', req: true }],
 instructions: ['Charge sirf PAN milne par kattega.', 'Fail hone par paisa wallet me auto-refund hoga.']
 },
 {
 id: 'SRV0013', name: 'PAN Details', price: 20, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
 cat: 'pan', placement: 'main', serverLabel: 'Get PAN Details', badge: 'API LIVE', sortOrder: 13, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_details.php',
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
 isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pan_print.php',
 desc: 'PAN number daalein aur apna PAN Card turant print karein', on: true, visCust: true, visStaff: true, archived: false,
 fields: [{ label: 'PAN Number', param: 'pan', type: 'text', placeholder: 'Enter PAN Number', req: true }],
 instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke li
