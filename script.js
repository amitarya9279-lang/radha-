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
instructions: ['PAN Number sahi darj karein.', 'Instant PDF / Print download ke liye uplabdh hoga.']
},
{
id: 'SRV0015', name: 'Farmer Card PDF', price: 30, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
cat: 'farmer', placement: 'main', serverLabel: 'Download PDF', badge: 'API LIVE', sortOrder: 15, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/farmer_card_pdf.php',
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
{ label: 'New Mobile Number (10 digits)', param: 'mobile', type: 'text', placeholder: '<PHONE>', req: true },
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
},
{
id: 'SRV0029', name: 'Voter Mobile Link', price: 25, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ballot%20box%20with%20ballot/3D/ballot_box_with_ballot_3d.png',
cat: 'voter', placement: 'main', serverLabel: 'Form 8 Link', badge: 'API LIVE', sortOrder: 29, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/VoterMobileLink.php',
desc: 'EPIC / Voter ID number se mobile number link karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [
{ label: 'Voter ID / EPIC Number', param: 'epic', type: 'text', placeholder: 'ABC1234567', req: true },
{ label: 'Mobile Number (10 digits)', param: 'mobile', type: 'text', placeholder: '<PHONE>', req: true }
],
instructions: ['Sahi EPIC aur 10-digit mobile number dalein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0030', name: 'Pincode Verify', price: 5, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Round%20pushpin/3D/round_pushpin_3d.png',
cat: 'form', placement: 'main', serverLabel: 'District & State', badge: 'API LIVE', sortOrder: 30, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/pincode-verify.php',
desc: '6-digit Indian PIN code se District aur State verify karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'PIN Code (6 digits)', param: 'pincode', type: 'text', placeholder: '110001', req: true }],
instructions: ['6-digit PIN code darj karein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0031', name: 'IFSC Verify', price: 5, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bank/3D/bank_3d.png',
cat: 'form', placement: 'main', serverLabel: 'Bank Branch Info', badge: 'API LIVE', sortOrder: 31, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/ifsc-verify.php',
desc: '11-character IFSC code se Bank, Branch, City aur State check karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'IFSC Code', param: 'ifsc', type: 'text', placeholder: 'SBIN0000001', req: true }],
instructions: ['11-character IFSC code sahi dalein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0032', name: 'UPI to Full Info', price: 15, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Money%20with%20wings/3D/money_with_wings_3d.png',
cat: 'form', placement: 'main', serverLabel: 'VPA Lookup', badge: 'API LIVE', sortOrder: 32, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/upi_to_full_info.php',
desc: 'UPI ID / VPA se account/payee info fetch karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'UPI ID', param: 'upi_id', type: 'text', placeholder: 'sampleuser@upi', req: true }],
instructions: ['Sahi UPI ID darj karein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0033', name: 'Mobile to Account Info', price: 15, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Mobile%20phone/3D/mobile_phone_3d.png',
cat: 'form', placement: 'main', serverLabel: 'Bank & UPI Info', badge: 'API LIVE', sortOrder: 33, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/Mobile_To_Account_Info.php',
desc: '10-digit mobile number se linked UPI, Bank aur IFSC info nikalein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: '<PHONE>', req: true }],
instructions: ['10-digit mobile number dalein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0034', name: 'UID to Name', price: 15, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Bust%20in%20silhouette/3D/bust_in_silhouette_3d.png',
cat: 'print', placement: 'main', serverLabel: 'Name Lookup', badge: 'API LIVE', sortOrder: 34, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/uid_to_name.php',
desc: '12-digit UID number se naam aur masked mobile check karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'Aadhaar Number (12 digits)', param: 'aadhaar_no', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
},
{
id: 'SRV0035', name: 'Check Aadhaar Validity', price: 10, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Check%20mark%20button/3D/check_mark_button_3d.png',
cat: 'print', placement: 'main', serverLabel: 'Status Check', badge: 'API LIVE', sortOrder: 35, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/check_aadhaar_validity.php',
desc: '12-digit UID ki validity, gender, age band aur state check karein.',
on: true, visCust: true, visStaff: true, archived: false,
fields: [{ label: 'Aadhaar Number (12 di'
lServices) : ''}
${adminTab === 'orders' ? adminOrdersTab() : ''}
${adminTab === 'users' ? adminUsersTab() : ''}
${adminTab === 'wallet' ? adminWalletTab() : ''}
${adminTab === 'payments' ? adminPaymentsTab() : ''}
${adminTab === 'complaints' ? adminComplaintsTab() : ''}
${adminTab === 'web_settings' ? adminWebSettingsTab() : ''}
${adminTab === 'admin_settings' ? adminAdminSettingsTab() : ''}
${adminTab === 'reports' ? adminReportsTab() : ''}
${adminTab === 'backup' ? adminBackupTab() : ''}
`;
}

function adminDashboardTab(users, orders, apiServices, manualServices) {
return `
<div class="admin-grid-2">
<div class="card">
<h3 style="margin-bottom:8px">⚡ Quick Service ON/OFF Control</h3>
<div class="tw"><table><tr><th>Service</th><th>Type</th><th>Price</th><th>Status</th><th>Toggle</th></tr>
${D.services.filter(s=>!s.archived).slice(0,12).map(s => `<tr>
<td><b>${esc(s.name)}</b></td><td>${s.isApi?'API':'Manual'}</td><td>${rupee(s.price)}</td>
<td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'OFF'}</span></td>
<td><button class="btn s ${s.on!==false?'r':'g'}" onclick="adminToggleServiceOn('${s.id}')">${s.on!==false?'OFF':'ON'}</button></td>
</tr>`).join('')}
</table></div>
</div>
<div class="card">
<h3 style="margin-bottom:8px">🕒 Latest Orders</h3>
<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Price</th><th>Status</th></tr>
${orders.slice(0,10).map(o => <tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td></tr>).join('') || '<tr><td colspan="4">No orders</td></tr>'}
</table></div>
</div>
</div>`;
}

function adminApiServicesTab(apiServices) {
const catOpts = (D.categories || DEFAULT_CATEGORIES).map(c => <option value="${esc(c.id)}">${esc(c.name)}</option>).join('');
return `
<div class="admin-split-2">
<div class="admin-col-card">
<div class="admin-col-hdr api"><span>⚡ Add API Service (JSON Docs Paste)</span><span>API Column</span></div>
<div class="admin-col-body">
<label>Quizella JSON Docs Paste Karein</label>
<textarea id="adm_api_json" class="json-box" placeholder='{"method":"GET","service_code":"rc_pdf","parameters":[{"name":"rc","required":true}],"request_url":"https://quizella.org/api/v1/rc.php"}'></textarea>
<div class="admin-grid-2" style="margin-top:8px">
<div><label>Name Override</label><input id="adm_api_name" placeholder="Auto"></div>
<div><label>Price (₹)</label><input id="adm_api_price" type="number" value="20"></div>
<div><label>Category</label><select id="adm_api_cat">${catOpts}</select></div>
<div><label>Endpoint Override</label><input id="adm_api_ep" placeholder="/api/v1/..."></div>
</div>
<button class="btn g" style="width:100%;margin-top:10px" onclick="adminAddApiFromJson()">⚡ Add API Service</button>
</div>
</div>
<div class="admin-col-card">
<div class="admin-col-hdr api"><span>⚡ API Services List (${apiServices.length})</span><span>Status: ${quizellaReady?'LIVE':'CHECK ENV'}</span></div>
<div class="tw"><table><tr><th>ID</th><th>Name</th><th>Price</th><th>ON/OFF</th><th>Actions</th></tr>
${apiServices.map(s => `<tr>
<td>${s.id}</td><td><b>${esc(s.name)}</b><br><small style="color:var(--mut)">${esc(s.apiEndpoint||'')}</small></td>
<td>${rupee(s.price)}</td>
<td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'OFF'}</span></td>
<td style="white-space:nowrap">
<button class="btn s ${s.on!==false?'r':'g'}" onclick="adminToggleServiceOn('${s.id}')">${s.on!==false?'OFF':'ON'}</button>
<button class="btn s o" onclick="adminEditService('${s.id}')">Edit</button>
<button class="btn s r" onclick="adminDeleteService('${s.id}')">✕</button>
</td>
</tr>`).join('')}
</table></div>
</div>
</div>`;
}

function adminManualServicesTab(manualServices) {
const catOpts = (D.categories || DEFAULT_CATEGORIES).map(c => <option value="${esc(c.id)}">${esc(c.name)}</option>).join('');
return `
<div class="admin-split-2">
<div class="admin-col-card">
<div class="admin-col-hdr manual"><span>🛠️ Add Manual Service</span><span>Manual Column</span></div>
<div class="admin-col-body">
<label>Service Name *</label><input id="adm_man_name" placeholder="e.g. Voter Card Print">
<div class="admin-grid-2">
<div><label>Price (₹)</label><input id="adm_man_price" type="number" value="50"></div>
<div><label>Category</label><select id="adm_man_cat">${catOpts}</select></div>
</div>
<label>Fields (comma separated)</label><input id="adm_man_fields" placeholder="Full Name, Mobile Number">
<label>Description</label><input id="adm_man_desc" placeholder="Short description">
<button class="btn" style="width:100%;margin-top:10px;background:#7c3aed" onclick="adminAddManualService()">🛠️ Add Manual Service</button>
</div>
</div>
<div class="admin-col-card">
<div class="admin-col-hdr manual"><span>🛠️ Manual Services List (${manualServices.length})</span></div>
<div class="tw"><table><tr><th>ID</th><th>Name</th><th>Price</th><th>ON/OFF</th><th>Actions</th></tr>
${manualServices.map(s => `<tr>
<td>${s.id}</td><td><b>${esc(s.name)}</b></td><td>${rupee(s.price)}</td>
<td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'OFF'}</span></td>
<td style="white-space:nowrap">
<button class="btn s ${s.on!==false?'r':'g'}" onclick="adminToggleServiceOn('${s.id}')">${s.on!==false?'OFF':'ON'}</button>
<button class="btn s o" onclick="adminEditService('${s.id}')">Edit</button>
<button class="btn s r" onclick="adminDeleteService('${s.id}')">✕</button>
</td>
</tr>`).join('')}
</table></div>
</div>
</div>`;
}

async function adminToggleServiceOn(id) {
await syncRemote(false);
const s = D.services.find(x => x.id === id);
if (!s) return;
s.on = s.on === false ? true : false;
recordAuditLog('Service Toggle', ${s.name} -> ${s.on ? 'ON' : 'OFF'});
await syncRemote(true);
toast(${s.name}: ${s.on ? 'ON' : 'OFF'});
render();
}

async function adminEditService(id) {
const s = D.services.find(x => x.id === id);
if (!s) return;
const name = prompt('Service Name:', s.name);
if (name === null) return;
const price = prompt('Price (₹):', s.price);
if (price === null) return;
s.name = name.trim() || s.name;
s.price = Math.max(0, Number(price || 0));
recordAuditLog('Service Edit', ${s.id} -> ${s.name} (₹${s.price}));
await syncRemote(true);
toast('Service updated');
render();
}

async function adminAddApiFromJson() {
const raw = ($('#adm_api_json').value || '').trim();
const epOverride = ($('#adm_api_ep').value || '').trim();
let doc = {};
if (raw) {
try { doc = JSON.parse(raw); } catch (e) { return toast('Invalid JSON format'); }
}
let endpoint = epOverride;
if (!endpoint && doc.request_url) {
try { endpoint = new URL(doc.request_url).pathname; } catch (e) { endpoint = String(doc.request_url).split('?')[0]; }
} else if (!endpoint && doc.endpoint) {
endpoint = doc.endpoint;
}
if (!endpoint) return toast('Endpoint ya request_url zaroori hai');

const rawCode = String(doc.service_code || 'API Service').replace(/[_-]+/g, ' ');
const name = ($('#adm_api_name').value || '').trim() || rawCode.replace(/bw/g, c => c.toUpperCase());
const price = Number($('#adm_api_price').value || 20);
const cat = $('#adm_api_cat').value || 'manual';
const fields = (Array.isArray(doc.parameters) ? doc.parameters : [])
.filter(p => p && p.name && String(p.name).toLowerCase() !== 'api_key')
.map(p => ({ label: String(p.desc || p.name).slice(0, 48), param: String(p.name), type: 'text', placeholder: String(p.value || p.name), req: !!p.required }));

D.services.push({
id: nextId('SRV', 4), name, price, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Zap/3D/zap_3d.png',
cat, placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 50, deliveryTime: 'Instant',
isApi: true, provider: 'quizella', apiEndpoint: endpoint, desc: ${name} — instant API service.,
on: true, visCust: true, visStaff: true, archived: false,
fields: fields.length ? fields : [{ label: 'Input Value', param: 'value', type: 'text', placeholder: 'Enter value', req: true }],
instructions: ['Sahi details darj karein.', 'API fail hone par auto-refund hoga.']
});
recordAuditLog('API Add', ${name} (${endpoint}));
await syncRemote(true);
toast(API Service added: ${name});
render();
}

async function adminAddManualService() {
const name = ($('#adm_man_name').value || '').trim();
if (!name) return toast('Service name zaroori hai');
const price = Number($('#adm_man_price').value || 0);
const cat = $('#adm_man_cat').value || 'manual';
const desc = ($('#adm_man_desc').value || '').trim() || 'Manual processing service';
const fieldNames = ($('#adm_man_fields').value || 'Full Name, Mobile Number').split(',').map(x => x.trim()).filter(Boolean);
D.services.push({
id: nextId('SRV', 4), name, price, discount: 0, commission: 0,
icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
cat, placement: 'main', serverLabel: 'Manual / Staff Team', badge: 'MANUAL', sortOrder: 60, deliveryTime: 'Fast',
isApi: false, provider: 'manual', desc, on: true, visCust: true, visStaff: true, archived: false,
fields: fieldNames.map(lbl => ({ label: lbl, type: 'text', placeholder: Enter ${lbl}, req: true })),
instructions: ['Sahi details darj karein.', 'Reject hone par paisa wallet me wapas hoga.']
});
recordAuditLog('Manual Add', ${name} (₹${price}));
await syncRemote(true);
toast(Manual Service added: ${name});
render();
}

async function adminDeleteService(id) {
if (!confirm('Delete service?')) return;
D.services = D.services.filter(x => x.id !== id);
recordAuditLog('Service Delete', id);
await syncRemote(true);
toast('Deleted');
render();
}

let activeOrderModalId = null;

function adminOrdersTab() {
const filters = ['All', 'Pending', 'Processing', 'Completed', 'Rejected'];
const list = (D.orders || []).filter(o => orderFilter === 'All' || o.status === orderFilter);
return `
<div class="sec-panel">
<div class="sec-hdr orders"><span>📦 Orders Management (${list.length})</span></div>
<div style="padding:10px;display:flex;gap:6px;flex-wrap:wrap">
${filters.map(f => <button class="admin-tab-btn ${orderFilter===f?'on':''}" onclick="orderFilter='${f}';render()">${f}</button>).join('')}
</div>
<div class="tw"><table>
<tr><th>ID</th><th>User</th><th>Service</th><th>Customer Data</th><th>Price</th><th>Status</th><th>Note / Proof</th><th>Action</th></tr>
${list.map(o => {
const fd = o.formData || {};
const pairs = Object.entries(fd).filter(([k,v]) => typeof v === 'string' && !v.startsWith('data:')).slice(0,2);
const summary = pairs.map(([k,v]) => ${k}: ${v}).join(' · ') || o.id;
return `<tr>
<td><b>#${esc(o.id)}</b></td>
<td>${esc(o.uname)}</td>
<td><b>${esc(o.sname)}</b><br><small style="color:var(--mut)">${o.isApi?'⚡ API':'🛠️ Manual'}</small></td>
<td style="max-width:220px"><small>${esc(summary.slice(0,70))}</small><br><button class="btn s dark" onclick="openOrderActionModal('${o.id}','view')">👁️ Data</button></td>
<td>${rupee(o.price)}</td>
<td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td>
<td><small style="color:${o.status==='Rejected'?'#dc2626':'#16a34a'}">${esc(o.rejectReason || o.errorMsg || (o.resultImage ? '📎 File Attached' : '-'))}</small></td>
<td style="white-space:nowrap">
<button class="btn s" onclick="adminOrderStatus('${o.id}','Processing')">Processing</button>
<button class="btn s g" onclick="openOrderActionModal('${o.id}','complete')">✓ Success + File</button>
<button class="btn s r" onclick="openOrderActionModal('${o.id}','reject')">✕ Reject</button>
</td>
</tr>`;
}).join('') || '<tr><td colspan="8" style="text-align:center">No orders</td></tr>'}
</table></div>
</div>${orderActionModalView()}`;
}

function openOrderActionModal(id, mode) {
activeOrderModalId = id;
const sm = $('#searchModal');
const o = (D.orders || []).find(x => x.id === id);
if (!o || !sm) return;
const rows = Object.entries(o.formData || {}).map(([k, v]) => {
const isImg = typeof v === 'string' && v.startsWith('data:image');
return <div style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${esc(k)}:</b> ${isImg ? <br><img src="${v}" style="max-width:180px;border-radius:8px;margin-top:4px"> : <span>${esc(String(v))}</span>}</div>;
}).join('') || '<p>No form data</p>';

sm.innerHTML = `
<div class="overlay" onclick="if(event.target===this){activeOrderModalId=null;sm.innerHTML=''}">
<div class="modal-box" style="max-width:520px">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
<h3>Order #${esc(o.id)} — ${esc(o.sname)}</h3>
<button class="btn s dark" onclick="activeOrderModalId=null;$('#searchModal').innerHTML=''">✕</button>
</div>
<div style="max-height:240px;overflow-y:auto;margin-bottom:12px">${rows}</div>
${mode === 'complete' ? `
<label>Success Result Image / PDF Upload (Customer ko milega)</label>
<input id="ord_res_file" type="file" accept=".jpg,.jpeg,.png,.pdf">
<label>Remark / Note (Optional)</label>
<input id="ord_res_note" placeholder="Document ready / verified">
<button class="btn g" style="width:100%;margin-top:10px" onclick="saveOrderSuccessWithFile('${esc(o.id)}')">✅ Mark Completed & Send to Customer</button>
: mode === 'reject' ?
<label>Reject Reason (Customer ko dikhega + Auto Refund)</label>
<textarea id="ord_rej_reason" placeholder="Jaise: Photo clear nahi hai ya Application No galat hai"></textarea>
<button class="btn r" style="width:100%;margin-top:10px" onclick="saveOrderRejectReason('${esc(o.id)}')">✕ Reject Order & Refund Wallet</button>
:
<div style="display:flex;gap:8px;flex-wrap:wrap">
<button class="btn s g" onclick="openOrderActionModal('${esc(o.id)}','complete')">✓ Success + File</button>
<button class="btn s r" onclick="openOrderActionModal('${esc(o.id)}','reject')">✕ Reject</button>
</div>
`}
</div>
</div>`;
}

function orderActionModalView() { return ''; }

async function saveOrderSuccessWithFile(id) {
const inp = $('#ord_res_file');
const note = ($('#ord_res_note') && $('#ord_res_note').value || '').trim();
let fileData = '', fileName = '';
if (inp && inp.files && inp.files[0]) {
const f = inp.files[0];
fileName = f.name;
fileData = await new Promise(r => {
const fr = new FileReader();
fr.onload = () => r(fr.result);
fr.onerror = () => r('');
fr.readAsDataURL(f);
});
}
await syncRemote(false);
const o = D.orders.find(x => x.id === id);
if (!o) return;
o.status = 'Completed';
if (fileData) { o.resultImage = fileData; o.resultFileName = fileName || 'result.png'; }
if (note) o.adminNote = note;
pushUserNotification(o.uid, Order #${id} Completed, Aapka order #${id} (${o.sname}) complete ho gaya hai.${fileData ? ' File attach kar di gayi hai.' : ''}, 'success');
recordAuditLog('Order Complete', #${id} ${fileName || ''});
sendTgAlert(✅ <b>Order #${id} Completed</b>nService: ${o.sname}nUser: ${o.uname}${fileName ? 'nFile: ' + fileName : ''});
await syncRemote(true);
$('#searchModal').innerHTML = '';
toast(Order #${id} Completed);
render();
}

async function saveOrderRejectReason(id) {
const reason = ($('#ord_rej_reason') && $('#ord_rej_reason').value || '').trim() || 'Rejected by Admin/Staff';
await syncRemote(false);
const o = D.orders.find(x => x.id === id);
if (!o) return;
if (o.status !== 'Rejected') {
const u = D.users.find(x => x.id === o.uid);
if (u) u.wallet = Number(u.wallet || 0) + Number(o.price || 0);
}
o.status = 'Rejected';
o.rejectReason = reason;
pushUserNotification(o.uid, Order #${id} Rejected, Reason: ${reason} — ₹${o.price} wallet me refund ho gaya., 'error');
recordAuditLog('Order Reject', #${id}: ${reason});
sendTgAlert(❌ <b>Order #${id} Rejected & Refunded</b>nService: ${o.sname}nUser: ${o.uname}nReason: ${reason});
await syncRemote(true);
$('#searchModal').innerHTML = '';
toast(Order #${id} Rejected & Refunded);
render();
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
pushUserNotification(o.uid, Order #${id} ${status}, Aapke order #${id} (${o.sname}) ka status ${status} ho gaya hai., status === 'Completed' ? 'success' : 'info');
recordAuditLog('Order Status', #${id} -> ${status});
await syncRemote(true);
toast(Order #${id} → ${status});
render();
}

async function adminCreateStaff() {
const name = ($('#stf_name').value || '').trim();
const u = ($('#stf_u').value || '').trim();
const p = ($('#stf_p').value || '');
if (!name || !u || p.length < 6) return toast('Name, username aur min 6-char password dalein');
await syncRemote(false);
if (D.users.some(x => x.u === u)) return toast('Username pehle se maujood hai');
const stf = { id: nextId('STF', 4), u, name, role: 'staff', hash: await hash(p), wallet: 0, created: now() };
D.users.push(stf);
recordAuditLog('Create Staff', ${stf.id} (${u}));
await syncRemote(true);
toast(Staff ID created: ${u});
render();
}

function adminUsersTab() {
return `
<div class="card" style="margin-bottom:12px">
<h3>🧑‍💼 Create Staff ID</h3>
<div class="admin-grid-3">
<div><label>Staff Name *</label><input id="stf_name" placeholder="Staff Name"></div>
<div><label>Username *</label><input id="stf_u" placeholder="staff1"></div>
<div><label>Password (min 6) *</label><input id="stf_p" type="password" placeholder="Password"></div>
</div>
<button class="btn g" style="margin-top:10px" onclick="adminCreateStaff()">+ Create Staff Account</button>
</div>
<div class="sec-panel"><div class="sec-hdr api"><span>👥 Users & Staff Management (${D.users.length})</span></div><div class="tw"><table>
<tr><th>ID</th><th>Name</th><th>Username</th><th>Mobile</th><th>Role</th><th>Wallet</th><th>Status</th><th>Action</th></tr>
${D.users.map(u => `<tr>
<td>${esc(u.id)}</td><td><b>${esc(u.name)}</b></td><td>${esc(u.u)}</td><td>${esc(u.mobile||'-')}</td><td>${esc(u.role)}</td>
<td><b>${rupee(u.wallet)}</b></td><td><span class="tag ${u.locked?'OFF':'ON'}">${u.locked?'Blocked':'Active'}</span></td>
<td><button class="btn s ${u.locked?'g':'r'}" onclick="adminToggleUserLock('${u.id}')">${u.locked?'Unblock':'Block'}</button></td>
</tr>`).join('')}
</table></div></div>`;
}

async function adminToggleUserLock(uid) {
await syncRemote(false);
const u = D.users.find(x => x.id === uid);
if (!u) return;
u.locked = !u.locked;
recordAuditLog('User Lock', ${uid} -> ${u.locked?'Blocked':'Active'});
await syncRemote(true);
render();
}

function adminWalletTab() {
const txns = D.walletTxns || [];
return `
<div class="card" style="margin-bottom:12px">
<h3>💳 Wallet Add / Deduct</h3>
<div class="admin-grid-3">
<div><label>User ID or Username</label><input id="aw_uid" placeholder="CUS0001"></div>
<div><label>Amount (₹)</label><input id="aw_amt" type="number" min="1" placeholder="100"></div>
<div><label>Reason</label><input id="aw_reason" placeholder="Admin adjustment"></div>
</div>
<div style="display:flex;gap:8px;margin-top:10px">
<button class="btn g" onclick="adminWalletAdjust(1)">+ Add Balance</button>
<button class="btn r" onclick="adminWalletAdjust(-1)">- Deduct Balance</button>
</div>
</div>
<div class="card"><h3>Transaction History (${txns.length})</h3><div class="tw"><table><tr><th>Time</th><th>User</th><th>Type</th><th>Amount</th><th>Reason</th></tr>
${txns.slice(0,30).map(t=><tr><td>${esc(t.t)}</td><td>${esc(t.uid)}</td><td>${esc(t.type)}</td><td>${rupee(t.amt)}</td><td>${esc(t.reason)}</td></tr>).join('')||'<tr><td colspan="5">No transactions</td></tr>'}
</table></div></div>`;
}

async function adminWalletAdjust(dir) {
const key = ($('#aw_uid').value || '').trim();
const amt = Math.abs(Number($('#aw_amt').value || 0));
const reason = ($('#aw_reason').value || '').trim() || (dir > 0 ? 'Admin Credit' : 'Admin Debit');
if (!key || !amt) return toast('User aur amount dalein');
await syncRemote(false);
const u = D.users.find(x => x.id === key || x.u === key);
if (!u) return toast('User nahi mila');
u.wallet = Math.max(0, Number(u.wallet || 0) + dir * amt);
if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: u.id, uname: u.u, type: dir > 0 ? 'Credit' : 'Debit', amt, reason, t: now() });
pushUserNotification(u.id, 'Wallet Update', ${dir>0?'+':'-'}${rupee(amt)} (${reason}), 'info');
recordAuditLog('Wallet', ${u.id} ${dir>0?'+':'-'}${amt});
await syncRemote(true);
toast('Wallet updated');
render();
}

function adminPaymentsTab() {
const pays = D.pays || [];
return `<div class="card"><h3>💰 Payment Requests & History (${pays.length})</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Amount</th><th>UTR / Ref</th><th>Status</th><th>Action</th></tr>
${pays.map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.uname)}</td><td>${rupee(p.amt)}</td><td>${esc(p.utr||'')}</td><td><span class="tag ${esc(p.status)}">${esc(p.status)}</span></td>
<td>${p.status==='Pending'?<button class="btn s g" onclick="adminVerifyPay('${p.id}',1)">Approve</button> <button class="btn s r" onclick="adminVerifyPay('${p.id}',0)">Reject</button>:'-'}</td>
</tr>`).join('')||'<tr><td colspan="6">No payments</td></tr>'}
</table></div></div>`;
}

async function adminVerifyPay(id, ok) {
await syncRemote(false);
const p = (D.pays || []).find(x => x.id === id);
if (!p || p.status !== 'Pending') return;
if (ok) {
const u = D.users.find(x => x.id === p.uid);
if (u) u.wallet = Number(u.wallet || 0) + Number(p.amt || 0);
p.status = 'Completed';
pushUserNotification(p.uid, 'Payment Approved', ₹${p.amt} aapke wallet me add ho gaya hai., 'success');
} else {
p.status = 'Rejected';
pushUserNotification(p.uid, 'Payment Rejected', Payment #${id} reject ho gaya hai., 'error');
}
recordAuditLog('Payment', ${id} -> ${p.status});
await syncRemote(true);
render();
}

function adminComplaintsTab() {
const list = D.complaints || [];
return `<div class="card"><h3>🎧 Complaints (${list.length})</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Subject</th><th>Reply</th><th>Status</th><th>Action</th></tr>
${list.map(c=>`<tr><td>${esc(c.id)}</td><td>${esc(c.uname)}</td><td>${esc(c.msg||'')}</td><td>${esc(c.reply||'-')}</td><td><span class="tag ${esc(c.status)}">${esc(c.status)}</span></td>
<td><button class="btn s" onclick="adminReplyComplaint('${c.id}')">Reply & Resolve</button></td>
</tr>`).join('')||'<tr><td colspan="6">No complaints</td></tr>'}
</table></div></div>`;
}

async function adminReplyComplaint(id) {
const reply = prompt('Reply likhein:');
if (reply === null) return;
await syncRemote(false);
const c = (D.complaints || []).find(x => x.id === id);
if (!c) return;
c.reply = reply;
c.status = 'Resolved';
pushUserNotification(c.uid, 'Complaint Resolved', Reply: ${reply}, 'info');
recordAuditLog('Complaint', ${id} resolved);
await syncRemote(true);
render();
}

function adminWebSettingsTab() {
const S = D.settings || {};
return `<div class="card"><h3>🌐 Website Settings</h3>
<div class="admin-grid-2">
<div><label>Website Name</label><input id="ws_title" value="${esc(S.title||'')}"></div>
<div><label>Logo URL</label><input id="ws_logo" value="${esc(S.logoUrl||'')}"></div>
<div><label>WhatsApp Number</label><input id="ws_wa" value="${esc(S.waNumber||'')}"></div>
<div><label>Top Notice</label><input id="ws_notice" value="${esc(S.notice||'')}"></div>
<div><label>Quizella API Key (Fallback)</label><input id="ws_qkey" type="password" value="${esc(S.quizellaApiKey||'')}" placeholder="QuiZella_..."></div>
<div><label>Telegram Bot Token</label><input id="ws_tgtoken" type="password" value="${esc(S.tgBotToken||'')}" placeholder="123456:ABC-DEF..."></div>
<div><label>Telegram Chat ID</label><input id="ws_tgchat" value="${esc(S.tgChatId||'')}" placeholder="-<PAYMENT_NUMBER>"></div>
<div><label>Customer Welcome Popup</label><select id="ws_wel_on"><option value="1" ${S.welcomeEnabled!==false?'selected':''}>ON (Show on Dashboard)</option><option value="0" ${S.welcomeEnabled===false?'selected':''}>OFF</option></select></div>
<div><label>Welcome Popup Title</label><input id="ws_wel_title" value="${esc(S.welcomeTitle||'Welcome to FAST PRINT PORTAL')}"></div>
<div style="grid-column:1/-1"><label>Welcome Popup Message</label><textarea id="ws_wel_msg" rows="2">${esc(S.welcomeMsg||'Sabhi Instant API aur Manual services LIVE hain. Reject hone par paisa wallet me auto-refund hota hai.')}</textarea></div>
</div>
<button class="btn g" style="margin-top:10px" onclick="adminSaveWebSettings()">💾 Save Website Settings</button>
</div>`;
}

async function adminSaveWebSettings() {
await syncRemote(false);
D.settings.title = ($('#ws_title').value || '').trim() || 'FAST PRINT PORTAL';
D.settings.logoUrl = ($('#ws_logo').value || '').trim();
D.settings.waNumber = ($('#ws_wa').value || '').trim();
D.settings.notice = ($('#ws_notice').value || '').trim();
const qk = ($('#ws_qkey') && $('#ws_qkey').value || '').trim();
if (qk) D
