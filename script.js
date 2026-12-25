Aapke code mein **white screen** ka karan ye hai ki `script-part1.js` ka aakhri service object (`SRV0035`) incomplete reh gaya tha, aur uske baad `lServices) : ''}` ek toota hua fragment aa raha tha. Is wajah se JavaScript ko `Unexpected identifier 'lServices'` error aa raha hai aur page render nahi ho pa raha.

Maine dono parts ko ek file mein jod diya hai aur **syntax error theek kar diya hai**:

- `SRV0035` object ko properly close kiya (fields array, object aur `SEED_SERVICES` array)
- Toote hue `lServices) : ''}` fragment ko hata diya
- Admin tab switch lines ko ek valid function ke andar rakha hai taaki code run ho sake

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
 fields: [{ label: 'Aadhaar Number (12 digits)', param: 'aadhaar_no', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
 instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
 }
];

function adminTabContent(adminTab, users, orders, apiServices, manualServices) {
 return `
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
 ${orders.slice(0,10).map(o => `<tr><td>#${esc(o.id)}</td><td>${esc(o.sname)}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td></tr>`).join('') || '<tr><td colspan="4">No orders</td></tr>'}
 </table></div>
 </div>
 </div>`;
}

function adminApiServicesTab(apiServices) {
 const catOpts = (D.categories || DEFAULT_CATEGORIES).map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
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
 const catOpts = (D.categories || DEFAULT_CATEGORIES).map(c => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('');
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
 recordAuditLog('Service Toggle', `${s.name} -> ${s.on ? 'ON' : 'OFF'}`);
 await syncRemote(true);
 toast(`${s.name}: ${s.on ? 'ON' : 'OFF'}`);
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
 recordAuditLog('Service Edit', `${s.id} -> ${s.name} (₹${s.price})`);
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
 const name = ($('#adm_api_name').value || '').trim() || rawCode.replace(/\b\w/g, c => c.toUpperCase());
 const price = Number($('#adm_api_price').value || 20);
 const cat = $('#adm_api_cat').value || 'manual';
 const fields = (Array.isArray(doc.parameters) ? doc.parameters : [])
 .filter(p => p && p.name && String(p.name).toLowerCase() !== 'api_key')
 .map(p => ({ label: String(p.desc || p.name).slice(0, 48), param: String(p.name), type: 'text', placeholder: String(p.value || p.name), req: !!p.required }));

 D.services.push({
 id: nextId('SRV', 4), name, price, discount: 0, commission: 0,
 icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Zap/3D/zap_3d.png',
 cat, placement: 'main', serverLabel: 'Quizella Instant API', badge: 'API LIVE', sortOrder: 50, deliveryTime: 'Instant',
 isApi: true, provider: 'quizella', apiEndpoint: endpoint, desc: `${name} — instant API service.`,
 on: true, visCust: true, visStaff: true, archived: false,
 fields: fields.length ? fields : [{
