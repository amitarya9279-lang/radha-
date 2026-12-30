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
    desc: 'Sabse premium service — Data apne aap submit hota hai. Admin ke Reject karne par hi wallet refund.',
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
    fields: [{ label: 'UAN Number (12 digits)', param: 'uan_no', type: 'text', placeholder: '123456789012', req: true }],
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
      { label: 'Mobile Number (10 digits)', param: 'mobile', type: 'text', placeholder: '9876543210', req: true }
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
    fields: [{ label: 'Mobile Number', param: 'mobile', type: 'text', placeholder: '9876543210', req: true }],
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
  },
  {
    id: 'SRV0036', name: 'Aadhaar to Ration Info', price: 20, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Shopping%20bags/3D/shopping_bags_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Ration Details', badge: 'API LIVE', sortOrder: 36, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/aadhar_to_ration.php',
    desc: '12-digit UID se Ration Card number, scheme aur members ki info nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Aadhaar Number (12 digits)', param: 'adharfamily', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
    instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0037', name: 'Aadhaar to Ration PDF', price: 30, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Ration PDF', badge: 'API LIVE', sortOrder: 37, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/aadhar_to_ration_pdf.php',
    desc: '12-digit UID se Ration Card PDF link / download nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Aadhaar Number (12 digits)', param: 'ad2rcpdf', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
    instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0038', name: 'Aadhaar to Details', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'print', placement: 'main', serverLabel: 'Full Details', badge: 'API LIVE', sortOrder: 38, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/aadhar_to_details.php',
    desc: '12-digit UID se naam, address, mobile aur father name details nikalein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Aadhaar Number (12 digits)', param: 'aadhar', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
    instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0039', name: 'NPCI Status Check', price: 25, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Link/3D/link_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'DBT Seeding', badge: 'API LIVE', sortOrder: 39, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/npci.php',
    desc: '12-digit UID ka NPCI / DBT bank seeding status check karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Aadhaar Number (12 digits)', param: 'aadhar_number', type: 'text', placeholder: '[Aadhaar Redacted]', req: true }],
    instructions: ['12-digit UID number sahi dalein.', 'API fail hone par auto-refund hoga.']
  },
  {
    id: 'SRV0040', name: 'Ration Card Details', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'Ration Details', badge: 'API LIVE', sortOrder: 40, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/ration_to_details.php',
    desc: 'Ration card details — only with the cardholder’s informed consent.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Ration Card Number', param: 'ration_no', type: 'text', placeholder: 'Enter ration card number', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'I confirm the cardholder is present and has authorized this lookup', req: true }
    ],
    instructions: ['Use only for the cardholder or with their explicit authorization.', 'API failure par wallet auto-refund hoga.']
  },
  {
    id: 'SRV0041', name: 'Ration Card PDF', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Ration PDF', badge: 'API LIVE', sortOrder: 41, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/ration_to_ration_pdf.php',
    desc: 'Generate ration card PDF for the verified cardholder.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Ration Card Number', param: 'ration_no', type: 'text', placeholder: 'Enter ration card number', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'I confirm the cardholder is present and has authorized this request', req: true }
    ],
    instructions: ['Use only with the cardholder’s authorization.', 'API failure par wallet auto-refund hoga.']
  },
  {
    id: 'SRV0042', name: 'UP Ration to UID', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'UP Ration UID Lookup', badge: 'API LIVE', sortOrder: 42, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/up_ration_to_uid.php',
    desc: 'Restricted identity lookup. Use only for the individual’s own record or with documented authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'UP Ration Card Number', param: 'ration_no', type: 'text', placeholder: 'Enter UP ration card number', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'I confirm the individual has explicitly authorized this identity lookup', req: true }
    ],
    instructions: ['Do not use to discover or collect another person’s Aadhaar/UID without lawful authorization.', 'API failure par wallet auto-refund hoga.']
  },
  {
    id: 'SRV0043', name: 'UP Ration Information', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Book/3D/book_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'UP Ration Info', badge: 'API LIVE', sortOrder: 43, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/up_ration_to_info.php',
    desc: 'UP ration card and family information for an authorized cardholder.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'UP Ration Card Number', param: 'ration_no', type: 'text', placeholder: 'Enter UP ration card number', req: true },
      { label: 'Customer Consent', type: 'dropdown', opts: 'I confirm the cardholder has authorized access to this family information', req: true }
    ],
    instructions: ['Family information is private; access only with the cardholder’s authorization.', 'API failure par wallet auto-refund hoga.']
  },
  {
    id: 'SRV0044', name: 'Ayushman Card PDF', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Health%20worker/3D/health_worker_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Ayushman PDF', badge: 'API LIVE', sortOrder: 44, deliveryTime: 'Instant',
    isApi: true, provider: 'quizella', apiEndpoint: '/api/v1/ayushman_card_pdf.php',
    desc: 'Generate an Ayushman card PDF for the beneficiary or an authorized representative.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Beneficiary ID (PMJAY / Ration / ABHA / Aadhaar ID)', param: 'id', type: 'text', placeholder: 'Enter beneficiary ID', req: true },
      { label: 'Beneficiary Consent', type: 'dropdown', opts: 'I confirm the beneficiary has authorized this request', req: true }
    ],
    instructions: ['Use only for the beneficiary or with their explicit authorization.', 'API failure par wallet auto-refund hoga.']
  }
];

const ADDITIONAL_SERVICES = [
  {
    id: 'SRV0045', name: 'Learning Licence PDF', price: 8, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 45, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/learning_licence_pdf.php',
    desc: 'Learning Licence application number se PDF generate karein.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Application Number', param: 'application_no', type: 'text', req: true, placeholder: '1234567890' }],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0046', name: 'RC Pro PDF', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 46, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/RCPro.php',
    desc: 'Vehicle RC PDF — card template chuniye.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Vehicle Registration Number', param: 'vehicle', type: 'text', req: true, placeholder: 'MH34AA7482' },
      { label: 'RC Template', param: 'type', type: 'dropdown', req: true, opts: 'chip,non_chip,chip_new,non_chip_new,haryana,kolkata' },
      { label: 'Father / Husband Name Override', param: 'fathername', type: 'text', req: false, placeholder: 'Optional' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0047', name: 'Driving Licence PDF', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 47, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/dl_pdf.php',
    desc: 'Driving / Learner Licence PDF.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'DL / LL Number', param: 'dl_number', type: 'text', req: true, placeholder: 'XX0020200000000' },
      { label: 'Date of Birth (DD-MM-YYYY)', param: 'dob', type: 'text', req: true, placeholder: '01-01-1990' },
      { label: 'Relation', param: 'relation', type: 'dropdown', req: false, opts: 'DL No,LL No' },
      { label: 'Light Blue Background', param: 'background', type: 'dropdown', req: false, opts: 'true,false' },
      { label: 'Card Type', param: 'card_type', type: 'dropdown', req: false, opts: '1,2' },
      { label: 'Render Scale', param: 'scale', type: 'dropdown', req: false, opts: '1,2,3,4' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0048', name: 'DL Information', price: 6, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 48, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/Dl_Info.php',
    desc: 'Driving Licence status/details lookup.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Driving Licence Number', param: 'dlinfo', type: 'text', req: true, placeholder: 'XX0020200000000' }],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0049', name: 'DL to Mobile Number Find', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 49, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/dl_to_number.php',
    desc: 'DL holder mobile lookup; use only with the licence holder’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Driving Licence Number', param: 'dlinfo', type: 'text', req: true, placeholder: 'XX0020200000000' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the licence holder authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0050', name: 'Mobile to Vehicle Find', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 50, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/number_to_vehicle_find.php',
    desc: 'Linked vehicle lookup; use only with the mobile owner’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Mobile Number (10 digits)', param: 'mobile', type: 'text', req: true, placeholder: '9876543210' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the mobile owner authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0051', name: 'Vehicle to Mobile Find', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 51, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/vehicle_to_number_find.php',
    desc: 'Linked mobile lookup; use only with the vehicle owner’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Vehicle Registration Number', param: 'vehicle_no', type: 'text', req: true, placeholder: 'XX00AB1234' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the vehicle owner authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0052', name: 'GST Verification', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 52, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/gst_verification.php',
    desc: 'Verify a GSTIN and registration status.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'GSTIN (15 characters)', param: 'gst', type: 'text', req: true, placeholder: '00ABCDE1234F1Z5' }],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0053', name: 'Mobile to PAN Basic', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 53, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/mobile_to_pan_basic.php',
    desc: 'Mobile-to-PAN lookup; use only with the customer’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Mobile Number (10 digits)', param: 'mobile_number', type: 'text', req: true, placeholder: '9876543210' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the customer authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0054', name: 'Get PAN Number', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 54, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/get_pan_number.php',
    desc: 'PAN lookup by mobile; use only with the customer’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Mobile Number (10 digits)', param: 'mobile', type: 'text', req: true, placeholder: '9876543210' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the customer authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0055', name: 'PAN to Aadhaar Lookup', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 55, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/pan_to_aadhar.php',
    desc: 'Identity mapping lookup; use only for the customer’s own record or with documented authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'PAN Number', param: 'pan', type: 'text', req: true, placeholder: 'ABCDE1234F' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the customer authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0056', name: 'Mobile Number to Details', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 56, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/number_to_details.php',
    desc: 'Mobile subscriber details lookup; use only with the subscriber’s explicit authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Mobile Number (10 digits)', param: 'number', type: 'text', req: true, placeholder: '9876543210' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the subscriber authorized this lookup' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0057', name: 'MP Samagra Details', price: 2, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'form', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 57, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/mp_samagra.php',
    desc: 'MP Samagra member lookup for the member or authorized representative.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Samagra ID (8–9 digits)', param: 'samagra_id', type: 'text', req: true, placeholder: '123456789' }],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0058', name: 'ABHA Card Without OTP', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 58, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/abha_without_otp.php',
    desc: 'ABHA creation/lookup endpoint. Disabled until provider authorization and compliant identity verification are confirmed.',
    on: false, visCust: false, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'uid', type: 'text', req: true, placeholder: 'Enter Aadhaar only through secure verified flow' },
      { label: 'Full Name as per Aadhaar', param: 'name', type: 'text', req: true, placeholder: 'Applicant full name' },
      { label: 'Date of Birth (DD-MM-YYYY)', param: 'dob', type: 'text', req: true, placeholder: '01-01-1995' },
      { label: 'Consent Confirmation', param: 'consent', type: 'dropdown', req: true, opts: 'I confirm the applicant authorized this request' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0059', name: 'Farmer Card New', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 59, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/FarmerCard_New.php',
    desc: 'Generate new farmer card PDF.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', req: true, placeholder: 'Enter Aadhaar number' },
      { label: 'Template Number', param: 'tpl', type: 'dropdown', req: false, opts: '1,2,3' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0060', name: 'Farmer Card Old', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 60, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/FarmerCard_Old.php',
    desc: 'Generate old-format farmer card PDF.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Aadhaar Number (12 digits)', param: 'aadhaar', type: 'text', req: true, placeholder: 'Enter Aadhaar number' },
      { label: 'Template Number', param: 'tpl', type: 'dropdown', req: false, opts: '2,1,3' }
    ],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0061', name: 'Farmer Card New V2', price: 5, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Quizella API', badge: 'API LIVE',
    sortOrder: 61, deliveryTime: 'Instant', isApi: true, provider: 'quizella',
    apiEndpoint: '/api/v1/FarmerCard_NewV2.php',
    desc: 'Generate farmer card PDF (V2 format).',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [{ label: 'Aadhaar Number (12 digits)', param: 'aadhar', type: 'text', req: true, placeholder: 'Enter Aadhaar number' }],
    instructions: ['Sahi details darj karein.', 'API failure par auto-refund hoga.']
  },
  {
    id: 'SRV0062', name: 'Voter PDF Instant', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Ballot%20box%20with%20ballot/3D/ballot_box_with_ballot_3d.png',
    cat: 'voter', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 62, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Voter PDF processing by staff.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Voter ID / EPIC Number', type: 'text', placeholder: 'Enter Voter ID / EPIC Number', req: true },
      { label: 'Applicant Mobile Number', type: 'text', placeholder: 'Enter Applicant Mobile Number', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0063', name: 'Vehicle RC PDF', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Automobile/3D/automobile_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 63, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Vehicle RC PDF processing by staff.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Vehicle Registration Number', type: 'text', placeholder: 'Enter Vehicle Registration Number', req: true },
      { label: 'Applicant Mobile Number', type: 'text', placeholder: 'Enter Applicant Mobile Number', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0064', name: 'Driving Licence (DL) PDF HD', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Identification%20card/3D/identification_card_3d.png',
    cat: 'vehicle', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 64, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'High-quality DL PDF processing by staff.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Driving Licence Number', type: 'text', placeholder: 'Enter Driving Licence Number', req: true },
      { label: 'Date of Birth', type: 'text', placeholder: 'Enter Date of Birth', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0065', name: 'PAN Find (Aadhaar / Mobile)', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Credit%20card/3D/credit_card_3d.png',
    cat: 'pan', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 65, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'PAN assistance with customer authorization.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Customer Name', type: 'text', placeholder: 'Enter Customer Name', req: true },
      { label: 'Aadhaar / Mobile (only with consent)', type: 'text', placeholder: 'Enter Aadhaar / Mobile (only with consent)', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0066', name: 'Kisan DBT / Agristack Card', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Tractor/3D/tractor_3d.png',
    cat: 'farmer', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 66, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Kisan DBT / Agristack card staff service.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Farmer Name', type: 'text', placeholder: 'Enter Farmer Name', req: true },
      { label: 'Registered Mobile Number', type: 'text', placeholder: 'Enter Registered Mobile Number', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0067', name: 'Learning Licence Request', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 67, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Learning licence application assistance.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Applicant Name', type: 'text', placeholder: 'Enter Applicant Name', req: true },
      { label: 'Application Number', type: 'text', placeholder: 'Enter Application Number', req: true },
      { label: 'Date of Birth', type: 'text', placeholder: 'Enter Date of Birth', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0068', name: 'Birth Certificate (Original QR)', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Page%20facing%20up/3D/page_facing_up_3d.png',
    cat: 'pdf', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 68, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Birth certificate request handled by staff after document verification.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Applicant Name', type: 'text', placeholder: 'Enter Applicant Name', req: true },
      { label: 'Date of Birth', type: 'text', placeholder: 'Enter Date of Birth', req: true },
      { label: 'Registration Number', type: 'text', placeholder: 'Enter Registration Number', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  },
  {
    id: 'SRV0069', name: 'LL EXAM', price: 0, discount: 0, commission: 0,
    icon: 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/Scroll/3D/scroll_3d.png',
    cat: 'exam', placement: 'main', serverLabel: 'Tap for rate', badge: 'MANUAL',
    sortOrder: 69, deliveryTime: 'Staff', isApi: false, provider: 'manual',
    desc: 'Learning licence exam assistance.',
    on: true, visCust: true, visStaff: true, archived: false,
    fields: [
      { label: 'Application Number', type: 'text', placeholder: 'Enter Application Number', req: true },
      { label: 'Date of Birth', type: 'text', placeholder: 'Enter Date of Birth', req: true }
    ],
    instructions: ['Sahi details aur supporting documents dein.', 'Staff verification ke baad service process hogi.']
  }
];
const ALL_SEED_SERVICES = [...SEED_SERVICES, ...ADDITIONAL_SERVICES];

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
    loginPills: '⚡ Instant Download\n💰 Lowest Price\n🛡️ 100% Secure\n↩ Fail par Auto Refund',
    welcomeEnabled: true,
    welcomeTitle: 'Welcome to FAST PRINT PORTAL',
    welcomeMsg: 'Sabhi Instant API aur Manual services LIVE hain. Order Pending rahega; Admin ke Reject karne par hi refund hoga.'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', hubOpen = true, rzpReady = false, quizellaReady = false;
let secretModal = false, selectedService = null, adminTab = 'dashboard', orderFilter = 'All', adminOrderSearch = '', adminUserSearch = '';
let lastSubmitMsg = '', lastSubmitErr = '', isSubmitting = false, isAuthBusy = false;
let cap = {};
const newCap = () => { cap = { a: 1 + Math.floor(Math.random() * 9), b: 1 + Math.floor(Math.random() * 9) }; };
newCap();
const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200); };
const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));
const nextId = (prefix, pad = 4) => { const n = (D.seq[prefix] || 1); D.seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };

// --- SESSION LOCK: Kabhi khud se login ya logout nahi hoga ---
function persistMeSession(userObj) {
  if (!userObj || !userObj.id) return;
  me = userObj;
  userObj.lastSeen = Date.now();
  userObj.isOnline = true;
  try {
    sessionStorage.setItem('pp_me_lock', userObj.id);
    localStorage.setItem('pp_me_lock', userObj.id);
    localStorage.setItem('pp_me', userObj.id);
  } catch (e) {}
}

function getLockedSessionId() {
  try {
    return sessionStorage.getItem('pp_me_lock') || localStorage.getItem('pp_me_lock') || localStorage.getItem('pp_me') || '';
  } catch (e) { return ''; }
}

function clearMeSession() {
  me = null;
  try {
    sessionStorage.removeItem('pp_me_lock');
    sessionStorage.removeItem('pp_me');
    localStorage.removeItem('pp_me_lock');
    localStorage.removeItem('pp_me');
    localStorage.removeItem('pp_me_persist');
  } catch (e) {}
}

function showSuccessPopup(title, message, btnText = 'Ab Login Karein →', onCloseFn = null) {
  const sm = $('#searchModal');
  if (!sm) return;
  window.__ppPopupCb = onCloseFn;
  sm.innerHTML = `
  <div class="overlay" style="background:rgba(6,24,58,0.65);backdrop-filter:blur(3px);z-index:9999">
    <div class="modal-box" style="max-width:410px;text-align:center;border-radius:20px;padding:26px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.3);animation:ppPop .22s ease">
      <div style="width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;display:grid;place-items:center;font-size:32px;box-shadow:0 8px 20px rgba(22,163,74,0.35)">✓</div>
      <h3 style="margin:0 0 8px;color:#0f2952;font-size:19px">${esc(title)}</h3>
      <p style="margin:0 0 18px;color:#475569;font-size:13.5px;line-height:1.5">${esc(message)}</p>
      <button class="btn g" style="width:100%;padding:12px;font-size:14px;border-radius:12px;font-weight:700" onclick="$('#searchModal').innerHTML='';if(typeof window.__ppPopupCb==='function'){const cb=window.__ppPopupCb;window.__ppPopupCb=null;cb();}">${esc(btnText)}</button>
    </div>
  </div>`;
}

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
  ALL_SEED_SERVICES.forEach(seed => {
    const idx = D.services.findIndex(s => s && (s.id === seed.id || norm(s.name) === norm(seed.name)));
    if (idx > -1) D.services[idx] = { ...D.services[idx], ...seed };
    else D.services.push(JSON.parse(JSON.stringify(seed)));
  });
}

// adoptState kabhi bhi active `me` ko null nahi karega (no auto-logout)
function adoptState(data, r) {
  D = data; D.rev = r;
  if (!Array.isArray(D.users)) D.users = [];
  if (!Array.isArray(D.services)) D.services = [];
  if (!Array.isArray(D.orders)) D.orders = [];
  if (!Array.isArray(D.pays)) D.pays = [];
  if (!D.logs) D.logs = [];
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();

  const targetId = (me && me.id) || getLockedSessionId();
  if (targetId) {
    const found = D.users.find(u => u.id === targetId);
    if (found) me = found;
  }
}

async function fetchWithTimeout(url, opts = {}, ms = 8000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...opts, signal: ctrl.signal });
  } finally {
    clearTimeout(t);
  }
}

async function syncRemote(push = false) {
  try {
    if (push) {
      try { localStorage.setItem('pp_local_backup', JSON.stringify({ t: Date.now(), data: D })); } catch (e) {}
      let res = await fetchWithTimeout('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseRev: D.rev || 0, data: D })
      }, 15000);
      let j = await res.json().catch(() => ({}));
      if (!res.ok) {
        const freshRes = await fetchWithTimeout('/api/state', { cache: 'no-store' }, 8000);
        const fresh = await freshRes.json().catch(() => ({}));
        if (fresh && fresh.rev) {
          if (fresh.data && Array.isArray(fresh.data.users)) {
            fresh.data.users.forEach(fu => {
              if (!D.users.some(lu => lu.id === fu.id || lu.u === fu.u)) D.users.push(fu);
            });
          }
          if (fresh.data && Array.isArray(fresh.data.orders)) {
            fresh.data.orders.forEach(fo => {
              if (!D.orders.some(lo => lo.id === fo.id)) D.orders.push(fo);
            });
          }
          D.rev = fresh.rev;
          res = await fetchWithTimeout('/api/state', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ baseRev: D.rev, data: D })
          }, 15000);
          j = await res.json().catch(() => ({}));
        }
      }
      if (!res.ok) return false;
      if (j.rev) D.rev = j.rev;
      return true;
    }
    const res = await fetchWithTimeout('/api/state', { cache: 'no-store' }, 8000);
    const j = await res.json();
    rzpReady = !!j.rzpReady; quizellaReady = !!j.quizellaReady;
    if (j.data) adoptState(j.data, j.rev);
    return true;
  } catch (e) { return false; }
}

function installBrightBluePortalTheme() {
  if (document.getElementById('fp-bright-blue-theme')) return;
  const style = document.createElement('style');
  style.id = 'fp-bright-blue-theme';
  style.textContent = `
    @keyframes ppPop { from { transform:scale(.9); opacity:0; } to { transform:scale(1); opacity:1; } }
    @keyframes ppSpin { to { transform:rotate(360deg); } }
    :root { color-scheme: light; --fp-blue:#0968df; --fp-navy:#082b67; --fp-bg:#f2f7ff; --fp-line:#c8d9f2; }
    html, body { background:#f2f7ff !important; color:#10244a !important; }
    body { font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif; }
    button:active:not(:disabled) { transform:scale(0.97) !important; transition:transform .08s ease !important; }
    button:disabled { opacity:.72; cursor:wait !important; }
    .pp-spinner { display:inline-block; width:14px; height:14px; border:2px solid rgba(255,255,255,.4); border-top-color:#fff; border-radius:50%; animation:ppSpin .65s linear infinite; vertical-align:middle; margin-right:6px; }
    .pp-topbar { background:linear-gradient(105deg,#062b69,#0755bd 72%,#0877ec) !important; color:#fff !important; box-shadow:0 5px 18px #0b3d8524 !important; }
    .pp-brand-txt b,.pp-brand-txt small,.pp-top-actions,.pp-top-btn,.pp-user-pill { color:#fff !important; }
    .main-layout { background:#f2f7ff !important; gap:12px !important; }
    .left-bar { background:#fff !important; border:1px solid #d9e5f7 !important; box-shadow:0 4px 18px #123e7710 !important; border-radius:16px !important; }
    .content-area { background:transparent !important; }
    .stat-card-v2 { background:linear-gradient(145deg,#fff,#eaf3ff) !important; border:1px solid #cbdcf4 !important; border-radius:16px !important; box-shadow:0 5px 16px #0c438615 !important; color:#11254b !important; min-height:76px !important; }
    .stat-card-v2.green { background:linear-gradient(145deg,#fff,#e9fbf2) !important; }
    .stat-card-v2.orange { background:linear-gradient(145deg,#fff,#fff4e7) !important; }
    .stat-card-v2.emerald { background:linear-gradient(145deg,#fff,#e6fbf4) !important; }
    .sec-panel { background:#fff !important; border:1px solid #cbdcf2 !important; border-radius:17px !important; box-shadow:0 5px 20px #16477c12 !important; overflow:hidden; }
    .sec-hdr.api { background:linear-gradient(90deg,#075bd2,#1687f5) !important; color:#fff !important; }
    .sec-hdr.manual { background:linear-gradient(90deg,#5b31d6,#8b39ed) !important; color:#fff !important; }
    .sec-hdr.orders { background:linear-gradient(90deg,#078a51,#16ad67) !important; color:#fff !important; }
    .api-body-wrap { background:#f4f8ff !important; padding:10px !important; }
    .api-grid-v2,.manual-grid-v2 { gap:10px !important; grid-template-columns:repeat(auto-fill,minmax(168px,1fr)) !important; }
    .api-card-v2,.manual-card-v2 { min-height:116px !important; padding:12px !important; background:linear-gradient(150deg,#fff,#edf4ff) !important; border:1.5px solid #bfd3f0 !important; border-radius:15px !important; box-shadow:0 5px 12px #0b3e7718, inset 0 1px 0 #fff !important; transition:transform .16s ease,box-shadow .16s ease !important; }
    .api-card-v2:hover,.manual-card-v2:hover { transform:translateY(-3px) !important; box-shadow:0 9px 20px #0b3e7724 !important; border-color:#5b9de9 !important; }
    .svc-row-v2 { gap:10px !important; align-items:center !important; }
    .svc-ico-v2 { width:54px !important; height:54px !important; min-width:54px !important; border-radius:15px !important; background:linear-gradient(145deg,#fff,#dcecff) !important; border:1px solid #c4d9f5 !important; box-shadow:0 4px 9px #154d8b22,inset 0 1px 0 #fff !important; display:grid !important; place-items:center !important; }
    .svc-ico-v2 img { width:43px !important; height:43px !important; object-fit:contain !important; filter:drop-shadow(0 3px 2px #173e6b35) !important; }
    .svc-row-v2 b { color:#10264d !important; font-size:12.5px !important; line-height:1.25 !important; }
    .svc-row-v2 small { color:#62748f !important; }
    .svc-foot-v2 { margin-top:10px !important; }
    .btn-apply-green,.btn-apply-col { box-shadow:0 3px 7px #087c4a24 !important; border-radius:999px !important; }
    .hub-tile-v2 { min-height:72px !important; border:1.5px solid #c8d9ef !important; border-radius:15px !important; background:linear-gradient(145deg,#0c2f69,#064da7) !important; color:#fff !important; box-shadow:0 5px 12px #0a3b771c !important; }
    .hub-tile-v2 img { width:38px !important; height:38px !important; object-fit:contain !important; filter:drop-shadow(0 3px 3px #0006) !important; }
    .hub-tile-v2.on { background:linear-gradient(145deg,#fff3d4,#ffe8a4) !important; color:#17305a !important; border-color:#f4c94f !important; }
    .vip-banner-v2 { border:1.5px solid #e6c64b !important; box-shadow:0 5px 15px #17457b18 !important; }
    .search-bar-v2 { background:#fff !important; border:1px solid #c8d9ef !important; color:#536782 !important; box-shadow:0 3px 10px #15477b0d !important; }
    .api-promo-side { border-radius:16px !important; box-shadow:0 6px 16px #0646a533 !important; }
    .tw table { background:#fff !important; }
    .tw th { background:#123d7a !important; color:#fff !important; }
    .tw td { color:#172b4d !important; border-color:#d9e5f5 !important; vertical-align:top !important; }
    .card,.modal-box { background:#fff !important; border-color:#d4e1f2 !important; color:#172b4d !important; }
    /* Smart Admin Data Pills */
    .adm-data-grid { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
    .adm-kv { background:#f1f5f9; border:1px solid #cbd5e1; border-radius:6px; padding:2px 6px; font-size:11px; color:#0f172a; line-height:1.3; }
    .adm-kv b { color:#0369a1; }
    .adm-toolbar { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:10px 12px; background:#f8fafc; border-bottom:1px solid #e2e8f0; }
    .adm-search { max-width:280px; padding:7px 11px !important; border-radius:9px !important; border:1px solid #cbd5e1 !important; font-size:12.5px !important; margin:0 !important; }
    @media (max-width:900px) { .api-grid-v2,.manual-grid-v2 { grid-template-columns:repeat(auto-fill,minmax(145px,1fr)) !important; } .svc-ico-v2 { width:48px !important;height:48px !important;min-width:48px !important; } }
  `;
  document.head.appendChild(style);
}

// Smart Background Sync: SIRF rev check karega, forced render() band hai taaki lag na ho
let __lastKnownRev = 0;
function startSafeBackgroundPoll() {
  if (window.__ppSafePoll) clearInterval(window.__ppSafePoll);
  window.__ppSafePoll = setInterval(async () => {
    if (!me || isSubmitting || isAuthBusy) return;
    try {
      const rr = await fetchWithTimeout('/api/rev', { cache: 'no-store' }, 5000);
      const rj = await rr.json().catch(() => null);
      if (!rj || !rj.rev || rj.rev === __lastKnownRev) return;
      __lastKnownRev = rj.rev;
      await syncRemote(false);
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      const modalOpen = ($('#searchModal') && $('#searchModal').innerHTML.trim().length > 0);
      if (!modalOpen && !isSubmitting && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        if (['admin', 'staff', 'distributor', 'operator'].includes(me.role) && view === 'dash') {
          render();
        }
      }
    } catch (e) {}
  }, 5000);
}

async function init() {
  installBrightBluePortalTheme();
  try {
    const bk = JSON.parse(localStorage.getItem('pp_local_backup') || 'null');
    if (bk && bk.data && Array.isArray(bk.data.users) && bk.data.users.length) {
      adoptState(bk.data, bk.data.rev || D.rev || 0);
    }
  } catch (e) {}
  ensureSeedServices();
  const sid = getLockedSessionId();
  if (sid) {
    me = D.users.find(u => u.id === sid) || null;
  } else {
    me = null;
  }
  render();
  await syncRemote(false);
  __lastKnownRev = D.rev || 0;
  if (sid) {
    const found = D.users.find(u => u.id === sid);
    if (found) me = found;
  }
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (!['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) render();
  startSafeBackgroundPoll();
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
  try {
    root.innerHTML = me ? shell(getViewContent()) : authView();
  } catch (err) {
    console.error('Render error:', err);
    root.innerHTML = `<div class="card" style="max-width:520px;margin:40px auto;text-align:center"><h3>UI Recovery</h3><p style="margin:8px 0">${esc(err && err.message || 'Render issue')}</p><button class="btn g" onclick="location.reload()">Reload</button></div>`;
  }
}

function authView() {
  const S = D.settings || {};
  const waNum = S.waNumber || S.waLink || '';
  const hostLabel = window.location.hostname || 'radha-tl7d.onrender.com';
  return `
  <div class="auth-wrap v4">
    <div class="top-notice-bar">
      <div class="tn-tag">UPDATE</div>
      <div class="tn-track"><span class="tn-marquee">${esc(S.notice || 'Forgot Password suvidha live hai. Website URL update ke liye official Telegram aur WhatsApp se judein.')}</span></div>
    </div>
    <div class="auth-topbar">
      <div>📍 ${esc((S.title || 'FAST PRINT PORTAL').toUpperCase())}</div>
      <button class="auth-home-pill" onclick="location.reload()">🏠 Home</button>
    </div>
    <div class="auth-center">
      <div class="login-shell-v4">
        <div class="login-left-v4">
          <div>
            <div class="login-logo-box">${S.logoUrl ? `<img src="${esc(S.logoUrl)}" style="width:100%;height:100%;object-fit:cover;border-radius:16px">` : 'F'}</div>
            <h1>${esc((S.title || 'FAST PRINT PORTAL').toUpperCase())}</h1>
            <p>${esc(S.sub || 'All Document Services — Voter, RC, DL, PAN, Kisan & Certificates')}</p>
          </div>
          <div class="login-printer-art">🖨️</div>
          <div class="login-stats-v4">
            <div class="login-stat-v4"><b>${Math.max(20, D.users.filter(u => u.role === 'customer').length)}k+</b><small>Members</small></div>
            <div class="login-stat-v4"><b>${Math.max(60, D.orders.length)}k+</b><small>Orders</small></div>
            <div class="login-stat-v4"><b>24×7</b><small>Support</small></div>
          </div>
        </div>
        <div class="login-right-v4">
          <div class="login-warn-v4">⚠️ Zaroori Soochna: Order Pending rahega; Admin ke Reject karne par hi refund hoga.</div>
          <div class="login-tabs-v4">
            <button class="${activeTab === 'in' ? 'on' : ''}" onclick="activeTab='in';render()">🔑 Login</button>
            <button class="${activeTab === 'up' ? 'on' : ''}" onclick="activeTab='up';render()">✨ Naya Account</button>
          </div>
          ${activeTab === 'in' ? `
            <label>Mobile / Username</label>
            <input id="u_name" placeholder="9279871975" autocomplete="username">
            <label>Password</label>
            <input id="u_pass" type="password" placeholder="••••••••" autocomplete="current-password" onkeydown="if(event.key==='Enter')custLogin()">
            <button id="login_submit_btn" class="login-submit-v4" onclick="custLogin()">➔ Login Karein</button>
          ` : `
            <label>Full Name *</label><input id="reg_n" placeholder="Poora Naam">
            <label>Mobile Number *</label><input id="reg_m" type="tel" maxlength="10" placeholder="10-digit mobile">
            <label>Username *</label><input id="reg_u" placeholder="Apna Username banayein" autocomplete="off">
            <label>Password (min 6 char) *</label><input id="reg_p" type="password" placeholder="Password" onkeydown="if(event.key==='Enter')custReg()">
            <button id="reg_submit_btn" class="login-submit-v4" style="background:linear-gradient(135deg,#16a34a,#15803d)" onclick="custReg()">✅ Naya Account Banayein</button>
          `}
          <div class="login-gateway-v4">
            <a onclick="secretModal=true;render()" style="color:#93c5fd">⚡ System Gateway</a>
            ${waNum ? ` · <span style="color:#86efac">WA: ${esc(waNum)}</span>` : ` · <span>${esc(hostLabel)}</span>`}
          </div>
        </div>
      </div>
    </div>
  </div>${secretDeskView()}`;
}

function secretDeskView() {
  if (!secretModal) return '';
  return `<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}"><div class="modal-box" style="max-width:400px"><h3 style="text-align:center;margin-bottom:10px">🔐 Master Terminal</h3><label>PANEL TYPE</label><select id="sec_role"><option value="auto">Auto (Admin / Staff)</option><option value="admin">Admin Login</option><option value="staff">Staff Login</option><option value="distributor">Distributor Login</option><option value="operator">Operator Login</option></select><label>USERNAME</label><input id="sec_u" value="admin"><label>PASSWORD</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()"><button id="sec_login_btn" class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Login</button></div></div>`;
}

async function custLogin() {
  if (isAuthBusy) return;
  const u = ($('#u_name').value || '').trim();
  const raw = ($('#u_pass').value || '');
  if (!u || !raw) return toast('Username/Mobile aur Password dalein');
  isAuthBusy = true;
  const btn = $('#login_submit_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Login ho raha hai...'; }
  try {
    const h = await hash(raw);
    let user = D.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
    if (!user) {
      await syncRemote(false);
      user = D.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
    }
    if (!user) return toast('Galat login details. Dubara check karein.');
    if (user.locked) return toast('Aapka account block hai. Admin se sampark karein.');
    persistMeSession(user);
    view = 'dash';
    render();
    toast(`Swagat hai, ${user.name}!`);
    syncRemote(true);
  } finally {
    isAuthBusy = false;
    if (btn && $('#login_submit_btn')) { btn.disabled = false; btn.innerHTML = '➔ Login Karein'; }
  }
}

async function custReg() {
  if (isAuthBusy) return;
  const n = ($('#reg_n').value || '').trim();
  const m = ($('#reg_m').value || '').trim();
  const u = ($('#reg_u').value || '').trim();
  const p = ($('#reg_p').value || '');
  if (!n || !m || !u) return toast('Naam, Mobile aur Username zaroori hai');
  if (p.length < 6) return toast('Password kam se kam 6 character ka rakhein');

  isAuthBusy = true;
  const btn = $('#reg_submit_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Account ban raha hai...'; }

  try {
    if (D.users.some(x => x.u === u || (m && x.mobile === m))) {
      return toast('Yeh Username ya Mobile pehle se registered hai');
    }
    const nc = {
      id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer',
      hash: await hash(p), wallet: 0, created: now(), isOnline: false, lastSeen: Date.now()
    };
    D.users.push(nc);
    const ok = await syncRemote(true);
    if (!ok) {
      D.users = D.users.filter(x => x.id !== nc.id);
      return toast('Server save fail hua — dubara try karein');
    }

    sendTgAlert(`🆕 <b>New Customer Registered</b>\nID: ${nc.id}\nName: ${nc.name}\nUser: ${nc.u}\nMobile: ${nc.mobile}\nWallet: ₹0.00\nTime: ${nc.created}`);
    activeTab = 'in';
    render();
    setTimeout(() => {
      const un = $('#u_name');
      if (un) un.value = u;
      showSuccessPopup(
        'Account Successfully Created!',
        `Badhai ho ${n}! Aapka account (${u}) ban gaya hai. Ab apna Password daal kar Login kijiye.`,
        'Ab Login Kijiye →',
        () => { const pw = $('#u_pass'); if (pw) pw.focus(); }
      );
    }, 40);
  } finally {
    isAuthBusy = false;
    if (btn && $('#reg_submit_btn')) { btn.disabled = false; btn.innerHTML = '✅ Naya Account Banayein'; }
  }
}

async function secretLogin() {
  if (isAuthBusy) return;
  const u = ($('#sec_u').value || '').trim();
  const rawPass = $('#sec_p').value || '';
  const roleSel = ($('#sec_role') && $('#sec_role').value) || 'auto';
  isAuthBusy = true;
  const btn = $('#sec_login_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Checking...'; }
  try {
    const h = await hash(rawPass);
    let user = D.users.find(x => (['admin', 'staff', 'distributor', 'operator'].includes(x.role)) && x.u === u && x.hash === h);
    if (!user) {
      await syncRemote(false);
      user = D.users.find(x => (['admin', 'staff', 'distributor', 'operator'].includes(x.role)) && x.u === u && x.hash === h);
    }
    if (!user && !D.users.length && u === 'admin' && rawPass) {
      user = { id: 'ADM0001', u: 'admin', name: 'Super Admin', role: 'admin', hash: h, wallet: 0, created: now() };
      D.users.push(user);
    }
    if (!user) return toast('Galat admin/staff credentials');
    if (roleSel !== 'auto' && user.role !== roleSel) return toast(`Yeh account ${user.role} ke liye hai`);

    persistMeSession(user);
    secretModal = false;
    view = 'dash';
    adminTab = 'orders';
    render();
    toast(`Admin Terminal Open — ${user.name}`);
    syncRemote(true);
  } finally {
    isAuthBusy = false;
    if (btn && $('#sec_login_btn')) { btn.disabled = false; btn.innerHTML = 'Login'; }
  }
}

function logout() {
  if (me) {
    const uObj = D.users.find(x => x.id === me.id);
    if (uObj) { uObj.isOnline = false; uObj.lastSeen = Date.now(); }
    syncRemote(true);
  }
  clearMeSession();
  newCap();
  render();
  toast('Aap safely logout ho gaye hain.');
}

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
      <div class="pp-brand-txt"><b>${esc(S.title || 'Print Portal')} ${isAdmin ? '• SMART ADMIN' : (['staff', 'distributor', 'operator'].includes(me.role) ? '• ' + me.role.toUpperCase() : '')}</b><small>${esc(S.sub || 'All Services • One Platform')}</small></div>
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
      <button class="sb-dash" onclick="view='dash';activeHub='all';render()">${isAdmin ? '🎛️ Admin Panel' : (['staff', 'distributor', 'operator'].includes(me.role) ? '🧑‍💼 ' + me.role.toUpperCase() + ' PANEL' : '⊞ Dashboard')}</button>
      ${isCust ? `
        <div class="sb-wal-card" onclick="view='wallet';render()">
          <div><small>Balance</small><b>${rupee(me.wallet)}</b></div>
          <span class="sb-wal-add">+ Add</span>
        </div>
      ` : ''}

      ${(isAdmin || ['staff', 'distributor', 'operator'].includes(me.role)) ? `
        <div class="sb-hdr">${isAdmin ? 'ADMIN CONTROL' : 'STAFF DESK'}</div>
        <a class="side-menu-link ${view==='dash'&&adminTab==='orders'?'on':''}" onclick="view='dash';adminTab='orders';render()">📦 Orders Queue (${D.orders.filter(o=>o.status==='Pending'||o.status==='Processing').length})</a>
        ${isAdmin ? `
          <a class="side-menu-link ${view==='dash'&&adminTab==='api_svc'?'on':''}" onclick="view='dash';adminTab='api_svc';render()">⚡ API & Manual Services</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='users'?'on':''}" onclick="view='dash';adminTab='users';render()">👥 Users & Staff (${D.users.length})</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='web_settings'?'on':''}" onclick="view='dash';adminTab='web_settings';render()">⚙️ Portal Settings</a>
          <div class="sb-hdr">PREVIEW</div>
          <a class="side-menu-link ${view==='cust_preview'?'on':''}" onclick="view='cust_preview';render()">👁️ Customer Dashboard View</a>
        ` : ''}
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
  if ((['admin', 'staff', 'distributor', 'operator'].includes(me.role)) && view === 'dash') return adminPanelView();
  if (view === 'cust_preview') return dashView();
  if (view === 'service_detail') return serviceDetailView();
  if (view === 'orders') {
    const myN = (D.notifications||[]).filter(n => n.uid === me.id || n.uid === 'ALL').slice(0, 5);
    return `${lastSubmitErr ? `<div class="svc-err-box">❌ ${esc(lastSubmitErr)}</div>` : ''}${lastSubmitMsg ? `<div class="svc-ok-box">✅ ${esc(lastSubmitMsg)}</div>` : ''}${myN.length ? `<div class="card" style="margin-bottom:12px"><h4>🔔 Notifications</h4>${myN.map(n=>`<div style="padding:4px 0;font-size:12.5px"><b>${esc(n.title)}:</b> ${esc(n.msg)} <small style="color:var(--mut)">(${esc(n.t)})</small></div>`).join('')}</div>` : ''}<div class="sec-panel"><div class="sec-hdr orders"><span>🕒 All Orders</span></div><div style="padding:12px">${ordersTable(D.orders.filter(o => me.role === 'admin' || o.uid === me.id))}</div></div>`;
  }
  if (view === 'wallet') return walletView();
  return dashView();
}

function adminPanelView() {
  const users = D.users || [];
  const orders = D.orders || [];
  const pays = D.pays || [];
  const complaints = D.complaints || [];
  const apiServices = D.services.filter(s => !s.archived && !!s.isApi);
  const manualServices = D.services.filter(s => !s.archived && !s.isApi);
  const pendingOrds = orders.filter(o => o.status === 'Pending' || o.status === 'Processing');
  const totalRev = orders.filter(o => o.status === 'Completed').reduce((a, b) => a + Number(b.price || 0), 0);
  const unreadNotifs = (D.notifications || []).filter(n => !n.read).length;

  const tabs = [
    ['dashboard', '1. Dashboard'],
    ['orders', `2. Orders Queue (${pendingOrds.length})`],
    ['api_svc', `3. API Services (${apiServices.length})`],
    ['manual_svc', `4. Manual Services (${manualServices.length})`],
    ['users', `5. Users (${users.length})`],
    ['wallet', '6. Wallet'],
    ['payments', `7. Payments (${pays.filter(p=>p.status==='Pending').length})`],
    ['complaints', `8. Complaints (${complaints.filter(c=>c.status==='Open').length})`],
    ['web_settings', '9. Settings'],
    ['admin_settings', '10. Admin Profile'],
    ['reports', '11. Reports'],
    ['backup', '12. Backup & Logs']
  ];

  return `
  <div class="admin-notif-bar" style="background:linear-gradient(90deg,#082b67,#0b5ed7);color:#fff;border-radius:14px;padding:10px 14px;margin-bottom:12px">
    <span>🎛️ <b>SMART PRINT PORTAL CONTROL</b> · API: <b style="color:#86efac">${quizellaReady ? 'ONLINE' : 'CHECK ENV'}</b> · Pending: <b style="color:#fde047">${pendingOrds.length}</b> · Alerts: <b>${unreadNotifs}</b></span>
    <span style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="btn s g" onclick="syncRemote(false).then(()=>{render();toast('Data Refreshed!')})">🔄 Live Refresh</button>
      <button class="btn s o" onclick="adminTestTelegram()">✈ Test Telegram</button>
      <button class="btn s" style="background:#fff;color:#082b67" onclick="adminSendNotification()">✉ Notify User</button>
    </span>
  </div>

  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">👥</div><div><small>Total Users</small><b>${users.length}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Total Orders</small><b>${orders.length}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">💰</div><div><small>Completed Revenue</small><b>${rupee(totalRev)}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending / Processing</small><b>${pendingOrds.length}</b></div></div>
  </div>

  <div class="admin-tabs">
    ${tabs.map(([id, lbl]) => `<button class="admin-tab-btn ${adminTab===id?'on':''}" onclick="adminTab='${id}';render()">${lbl}</button>`).join('')}
  </div>

  ${adminTab === 'dashboard' ? adminDashboardTab(users, orders, apiServices, manualServices) : ''}
  ${adminTab === 'api_svc' ? adminApiServicesTab(apiServices) : ''}
  ${adminTab === 'manual_svc' ? adminManualServicesTab(manualServices) : ''}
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
    fields: fields.length ? fields : [{ label: 'Input Value', param: 'value', type: 'text', placeholder: 'Enter value', req: true }],
    instructions: ['Sahi details darj karein.', 'API fail hone par auto-refund hoga.']
  });
  recordAuditLog('API Add', `${name} (${endpoint})`);
  await syncRemote(true);
  toast(`API Service added: ${name}`);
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
    fields: fieldNames.map(lbl => ({ label: lbl, type: 'text', placeholder: `Enter ${lbl}`, req: true })),
    instructions: ['Sahi details darj karein.', 'Reject hone par paisa wallet me wapas hoga.']
  });
  recordAuditLog('Manual Add', `${name} (₹${price})`);
  await syncRemote(true);
  toast(`Manual Service added: ${name}`);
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
  const q = (adminOrderSearch || '').toLowerCase().trim();
  const list = (D.orders || []).filter(o => {
    if (orderFilter !== 'All' && o.status !== orderFilter) return false;
    if (!q) return true;
    const fdStr = Object.values(o.formData || {}).filter(v => typeof v === 'string' && !v.startsWith('data:')).join(' ').toLowerCase();
    return String(o.id || '').toLowerCase().includes(q)
      || String(o.uname || '').toLowerCase().includes(q)
      || String(o.sname || '').toLowerCase().includes(q)
      || fdStr.includes(q);
  });

  return `
  <div class="sec-panel">
    <div class="sec-hdr orders"><span>📦 Smart Orders Management (${list.length})</span><small>1-Click Success / Reject · No Auto-Refund on Complete</small></div>
    <div class="adm-toolbar">
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${filters.map(f => `<button class="admin-tab-btn ${orderFilter===f?'on':''}" onclick="orderFilter='${f}';render()">${f}</button>`).join('')}
      </div>
      <input class="adm-search" placeholder="🔍 Search ID, User, Service, Data..." value="${esc(adminOrderSearch)}" oninput="adminOrderSearch=this.value;render()">
    </div>
    <div class="tw"><table>
      <tr><th>ID / Time</th><th>User</th><th>Service</th><th>Customer Full Data</th><th>Price</th><th>Status</th><th>1-Click Action</th></tr>
      ${list.map(o => {
        const fd = o.formData || {};
        const dataPills = Object.entries(fd).map(([k, v]) => {
          const isImg = typeof v === 'string' && v.startsWith('data:image');
          if (isImg) return `<span class="adm-kv"><b>${esc(k)}:</b> 📎 Photo</span>`;
          return `<span class="adm-kv"><b>${esc(k)}:</b> ${esc(String(v).slice(0, 40))}</span>`;
        }).join('');
        const isFinal = o.status === 'Completed' || o.status === 'Rejected';
        return `<tr>
          <td style="white-space:nowrap"><b>#${esc(o.id)}</b><br><small style="color:var(--mut)">${esc(o.t || '')}</small></td>
          <td><b>${esc(o.uname)}</b></td>
          <td><b>${esc(o.sname)}</b><br><small style="color:${o.isApi?'#2563eb':'#7c3aed'};font-weight:700">${o.isApi?'⚡ API':'🛠️ Manual'}</small></td>
          <td style="max-width:300px">
            <div class="adm-data-grid">${dataPills || '<small style="color:var(--mut)">No data</small>'}</div>
            <button class="btn s dark" style="margin-top:5px" onclick="openOrderActionModal('${o.id}','view')">👁️ Full View / Photo</button>
          </td>
          <td><b>${rupee(o.price)}</b></td>
          <td><span class="tag ${esc(o.status)}">${esc(o.status)}</span>${o.rejectReason ? `<br><small style="color:#dc2626">${esc(o.rejectReason)}</small>` : ''}</td>
          <td style="white-space:nowrap">
            ${!isFinal ? `
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                <button class="btn s g" onclick="quickCompleteOrder('${o.id}')" title="One-Click Complete (No Refund)">✓ Success</button>
                <button class="btn s" onclick="openOrderActionModal('${o.id}','complete')" title="Complete + File Upload">📎 File</button>
                <button class="btn s o" onclick="adminOrderStatus('${o.id}','Processing')">⏳</button>
                <button class="btn s r" onclick="openOrderActionModal('${o.id}','reject')">✕ Reject</button>
              </div>
            ` : `<small style="color:var(--mut)">${o.status === 'Completed' ? '✅ Done (No Refund)' : '↩ Refunded'}</small>`}
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="7" style="text-align:center;padding:18px">No orders found</td></tr>'}
    </table></div>
  </div>${orderActionModalView()}`;
}

// One-Click Success (Direct server update, NO wallet refund)
async function quickCompleteOrder(id) {
  try {
    const result = await fetch('/api/orders/status', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ actorId: me && me.id, orderId: id, status: 'Completed', adminNote: 'Completed by Admin' })
    });
    const j = await result.json().catch(() => ({}));
    if (!result.ok || !j.ok) return toast(j.error || 'Order complete nahi hua');
    await syncRemote(false);
    sendTgAlert(`✅ <b>Order #${id} Completed</b>\nBy: ${me.u}\nRefund: NO`);
    toast(`Order #${id} Completed! (Paisa refund nahi hua)`);
    render();
  } catch (e) {
    toast('Network error while completing order');
  }
}

function openOrderActionModal(id, mode) {
  activeOrderModalId = id;
  const sm = $('#searchModal');
  const o = (D.orders || []).find(x => x.id === id);
  if (!o || !sm) return;
  const rows = Object.entries(o.formData || {}).map(([k, v]) => {
    const isImg = typeof v === 'string' && v.startsWith('data:image');
    return `<div style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${esc(k)}:</b> ${isImg ? `<br><img src="${v}" style="max-width:220px;border-radius:8px;margin-top:4px">` : `<span>${esc(String(v))}</span>`}</div>`;
  }).join('') || '<p>No form data</p>';

  sm.innerHTML = `
  <div class="overlay" onclick="if(event.target===this){activeOrderModalId=null;$('#searchModal').innerHTML=''}">
    <div class="modal-box" style="max-width:520px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3>Order #${esc(o.id)} — ${esc(o.sname)}</h3>
        <button class="btn s dark" onclick="activeOrderModalId=null;$('#searchModal').innerHTML=''">✕</button>
      </div>
      <div style="max-height:260px;overflow-y:auto;margin-bottom:12px">${rows}</div>
      ${mode === 'complete' ? `
        <label>Success Result Image / PDF Upload (Customer ko milega)</label>
        <input id="ord_res_file" type="file" accept=".jpg,.jpeg,.png,.pdf">
        <label>Remark / Note (Optional)</label>
        <input id="ord_res_note" placeholder="Document ready / verified">
        <button class="btn g" style="width:100%;margin-top:10px" onclick="saveOrderSuccessWithFile('${esc(o.id)}')">✅ Mark Completed & Send to Customer</button>
      ` : mode === 'reject' ? `
        <label>Reject Reason (Customer ko dikhega + Wallet Refund)</label>
        <textarea id="ord_rej_reason" placeholder="Jaise: Photo clear nahi hai ya Application No galat hai"></textarea>
        <button class="btn r" style="width:100%;margin-top:10px" onclick="saveOrderRejectReason('${esc(o.id)}')">✕ Reject Order & Refund Wallet</button>
      ` : `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn s g" onclick="quickCompleteOrder('${esc(o.id)}');$('#searchModal').innerHTML=''">✓ 1-Click Success</button>
          <button class="btn s" onclick="openOrderActionModal('${esc(o.id)}','complete')">📎 Success + File</button>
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
    if (f.size > 8 * 1024 * 1024) return toast('Result file 8 MB se chhoti honi chahiye');
    fileName = f.name;
    fileData = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(''); fr.readAsDataURL(f); });
  }
  const result = await fetch('/api/orders/status', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: me && me.id, orderId: id, status: 'Completed', resultImage: fileData, resultFileName: fileName, adminNote: note })
  });
  const j = await result.json().catch(() => ({}));
  if (!result.ok || !j.ok) return toast(j.error || 'Order update save nahi hua');
  await syncRemote(false);
  sendTgAlert(`✅ <b>Order #${id} Completed</b>\nBy: ${me.u}\nFile: ${fileName || 'Not attached'}`);
  if ($('#searchModal')) $('#searchModal').innerHTML = '';
  toast(`Order #${id} Completed! (No Refund)`);
  render();
}

async function saveOrderRejectReason(id) {
  const reason = ($('#ord_rej_reason') && $('#ord_rej_reason').value || '').trim() || 'Rejected by Admin/Staff';
  const result = await fetch('/api/orders/status', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: me && me.id, orderId: id, status: 'Rejected', reason })
  });
  const j = await result.json().catch(() => ({}));
  if (!result.ok || !j.ok) return toast(j.error || 'Reject save nahi hua');
  await syncRemote(false);
  recordAuditLog('Order Reject', `#${id}: ${reason}`);
  sendTgAlert(`❌ <b>Order #${id} Rejected & Refunded</b>\nBy: ${me.u}\nReason: ${reason}`);
  if ($('#searchModal')) $('#searchModal').innerHTML = '';
  toast(`Order #${id} Rejected & Refunded`);
  render();
}

async function adminOrderStatus(id, status) {
  const result = await fetch('/api/orders/status', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: me && me.id, orderId: id, status })
  });
  const j = await result.json().catch(() => ({}));
  if (!result.ok || !j.ok) return toast(j.error || 'Order status update nahi hua');
  await syncRemote(false);
  toast(`Order #${id} → ${status}`);
  render();
}

async function adminCreateStaff() {
  const name = ($('#stf_name').value || '').trim();
  const u = ($('#stf_u').value || '').trim();
  const p = ($('#stf_p').value || '');
  if (!name || !u || p.length < 6) return toast('Name, username aur min 6-char password dalein');
  if (D.users.some(x => x.u === u)) return toast('Username pehle se maujood hai');
  const role = ($('#stf_role') && $('#stf_role').value) || 'staff';
  const stf = { id: nextId('STF', 4), u, name, role, hash: await hash(p), wallet: 0, created: now() };
  D.users.push(stf);
  recordAuditLog('Create Staff', `${stf.id} (${u})`);
  await syncRemote(true);
  toast(`${role} ID created: ${u}`);
  render();
}

async function adminResetUserPass(uid) {
  const u = D.users.find(x => x.id === uid);
  if (!u) return;
  const np = prompt(`${u.name} (${u.u}) ke liye naya password dalein (min 6 chars):`);
  if (!np || np.length < 6) return toast('Min 6 character password dalein');
  u.hash = await hash(np);
  recordAuditLog('Password Reset', `${uid} password updated by admin`);
  toast('Password reset ho gaya!');
  syncRemote(true);
}

async function adminQuickAddWallet(uid) {
  const uLocal = D.users.find(x => x.id === uid);
  if (!uLocal) return toast('User nahi mila');
  const raw = prompt(`${uLocal.name} (${uLocal.mobile || uLocal.u}) ke wallet me kitne ₹ add karne hain?`, '100');
  if (raw === null) return;
  const amt = Math.round(Number(raw));
  if (!amt || amt <= 0) return toast('Sahi amount dalein');
  const reason = prompt('Reason (optional):', 'Admin Direct Add') || 'Admin Direct Add';

  uLocal.wallet = Number(uLocal.wallet || 0) + amt;
  if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
  D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: uLocal.id, uname: uLocal.u, type: 'Credit', amt, reason, t: now() });
  pushUserNotification(uLocal.id, 'Wallet Credited', `+${rupee(amt)} (${reason})`, 'success');
  recordAuditLog('Wallet Quick Add', `${uLocal.id} +₹${amt}`);
  sendTgAlert(`💰 <b>Wallet Money Added (Admin)</b>\nUser: ${uLocal.name} (${uLocal.id})\nMobile: ${uLocal.mobile || '-'}\nAdded: ₹${amt}\nNew Balance: ${rupee(uLocal.wallet)}\nReason: ${reason}`);
  toast(`₹${amt} added to ${uLocal.name}`);
  render();
  syncRemote(true);
}

function adminUsersTab() {
  const q = (adminUserSearch || '').toLowerCase().trim();
  const list = D.users.slice().reverse().filter(u => {
    if (!q) return true;
    return String(u.id || '').toLowerCase().includes(q)
      || String(u.name || '').toLowerCase().includes(q)
      || String(u.u || '').toLowerCase().includes(q)
      || String(u.mobile || '').toLowerCase().includes(q);
  });
  return `
  <div class="card" style="margin-bottom:12px">
    <h3>🧑‍💼 Create Staff ID</h3>
    <div class="admin-grid-3">
      <div><label>Staff Name *</label><input id="stf_name" placeholder="Staff Name"></div>
      <div><label>Username *</label><input id="stf_u" placeholder="staff1"></div>
      <div><label>Password (min 6) *</label><input id="stf_p" type="password" placeholder="Password"></div>
      <div><label>Account Role</label><select id="stf_role"><option value="staff">Staff</option><option value="distributor">Distributor</option><option value="operator">Operator</option></select></div>
    </div>
    <button class="btn g" style="margin-top:10px" onclick="adminCreateStaff()">+ Create Staff Account</button>
  </div>
  <div class="sec-panel">
    <div class="sec-hdr api"><span>👥 Customers & Staff Details (${list.length})</span><input class="adm-search" placeholder="🔍 Search name/mobile/ID..." value="${esc(adminUserSearch)}" oninput="adminUserSearch=this.value;render()"></div>
    <div class="tw"><table>
      <tr><th>ID</th><th>Name</th><th>Username</th><th>Mobile</th><th>Role</th><th>Wallet</th><th>Online</th><th>Created</th><th>Status</th><th>Action</th></tr>
      ${list.map(u => {
        const online = u.isOnline && (Date.now() - Number(u.lastSeen || 0) < 120000);
        return `<tr>
          <td>${esc(u.id)}</td><td><b>${esc(u.name)}</b></td><td>${esc(u.u)}</td><td>${esc(u.mobile||'-')}</td><td>${esc(u.role)}</td>
          <td><b>${rupee(u.wallet)}</b></td>
          <td><span class="tag ${online?'ON':'OFF'}">${online?'🟢 Online':'⚪ Offline'}</span></td>
          <td><small>${esc(u.created||'-')}</small></td>
          <td><span class="tag ${u.locked?'OFF':'ON'}">${u.locked?'Blocked':'Active'}</span></td>
          <td style="white-space:nowrap">
            <button class="btn s g" onclick="adminQuickAddWallet('${u.id}')">+₹ Add</button>
            <button class="btn s o" onclick="adminResetUserPass('${u.id}')">🔑 Pass</button>
            <button class="btn s ${u.locked?'g':'r'}" onclick="adminToggleUserLock('${u.id}')">${u.locked?'Unblock':'Block'}</button>
          </td>
        </tr>`;
      }).join('')}
    </table></div>
  </div>`;
}

async function adminToggleUserLock(uid) {
  const u = D.users.find(x => x.id === uid);
  if (!u) return;
  u.locked = !u.locked;
  recordAuditLog('User Lock', `${uid} -> ${u.locked?'Blocked':'Active'}`);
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
    ${txns.slice(0,30).map(t=>`<tr><td>${esc(t.t)}</td><td>${esc(t.uid)}</td><td>${esc(t.type)}</td><td>${rupee(t.amt)}</td><td>${esc(t.reason)}</td></tr>`).join('')||'<tr><td colspan="5">No transactions</td></tr>'}
  </table></div></div>`;
}

async function adminWalletAdjust(dir) {
  const key = ($('#aw_uid').value || '').trim();
  const amt = Math.abs(Number($('#aw_amt').value || 0));
  const reason = ($('#aw_reason').value || '').trim() || (dir > 0 ? 'Admin Credit' : 'Admin Debit');
  if (!key || !amt) return toast('User aur amount dalein');
  const u = D.users.find(x => x.id === key || x.u === key);
  if (!u) return toast('User nahi mila');
  u.wallet = Math.max(0, Number(u.wallet || 0) + dir * amt);
  if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
  D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: u.id, uname: u.u, type: dir > 0 ? 'Credit' : 'Debit', amt, reason, t: now() });
  pushUserNotification(u.id, 'Wallet Update', `${dir>0?'+':'-'}${rupee(amt)} (${reason})`, 'info');
  recordAuditLog('Wallet', `${u.id} ${dir>0?'+':'-'}${amt}`);
  sendTgAlert(`💰 <b>Wallet ${dir>0?'Credit':'Debit'} (Admin)</b>\nUser: ${u.name} (${u.id})\nAmount: ${dir>0?'+':'-'}₹${amt}\nNew Balance: ${rupee(u.wallet)}\nReason: ${reason}`);
  await syncRemote(true);
  toast('Wallet updated');
  render();
}

function adminPaymentsTab() {
  const pays = D.pays || [];
  return `<div class="card"><h3>💰 Payment Requests & History (${pays.length})</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Amount</th><th>UTR / Ref</th><th>Status</th><th>Action</th></tr>
    ${pays.map(p=>`<tr><td>${esc(p.id)}</td><td>${esc(p.uname)}</td><td>${rupee(p.amt)}</td><td>${esc(p.utr||'')}</td><td><span class="tag ${esc(p.status)}">${esc(p.status)}</span></td>
      <td>${p.status==='Pending'?`<button class="btn s g" onclick="adminVerifyPay('${p.id}',1)">Approve</button> <button class="btn s r" onclick="adminVerifyPay('${p.id}',0)">Reject</button>`:'-'}</td>
    </tr>`).join('')||'<tr><td colspan="6">No payments</td></tr>'}
  </table></div></div>`;
}

async function adminVerifyPay(id, ok) {
  const p = (D.pays || []).find(x => x.id === id);
  if (!p || p.status !== 'Pending') return;
  if (ok) {
    const u = D.users.find(x => x.id === p.uid);
    if (u) u.wallet = Number(u.wallet || 0) + Number(p.amt || 0);
    p.status = 'Completed';
    pushUserNotification(p.uid, 'Payment Approved', `₹${p.amt} aapke wallet me add ho gaya hai.`, 'success');
    sendTgAlert(`✅ <b>Payment Approved</b>\nID: #${id}\nUser: ${p.uname}\nAmount: ₹${p.amt}`);
  } else {
    p.status = 'Rejected';
    pushUserNotification(p.uid, 'Payment Rejected', `Payment #${id} reject ho gaya hai.`, 'error');
  }
  recordAuditLog('Payment', `${id} -> ${p.status}`);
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
  const c = (D.complaints || []).find(x => x.id === id);
  if (!c) return;
  c.reply = reply;
  c.status = 'Resolved';
  pushUserNotification(c.uid, 'Complaint Resolved', `Reply: ${reply}`, 'info');
  recordAuditLog('Complaint', `${id} resolved`);
  await syncRemote(true);
  render();
}

function adminTestTelegram() {
  sendTgAlert(`✅ <b>Telegram Alert Test Successful!</b>\nPortal: ${(D.settings && D.settings.title) || 'FAST PRINT PORTAL'}\nTime: ${now()}`);
  toast('Telegram test alert bhej diya gaya!');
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
      <div><label>Telegram Chat ID</label><input id="ws_tgchat" value="${esc(S.tgChatId||'')}" placeholder="-1001234567890"></div>
      <div><label>Customer Welcome Popup</label><select id="ws_wel_on"><option value="1" ${S.welcomeEnabled!==false?'selected':''}>ON (Show on Dashboard)</option><option value="0" ${S.welcomeEnabled===false?'selected':''}>OFF</option></select></div>
      <div><label>Welcome Popup Title</label><input id="ws_wel_title" value="${esc(S.welcomeTitle||'Welcome to FAST PRINT PORTAL')}"></div>
      <div style="grid-column:1/-1"><label>Welcome Popup Message</label><textarea id="ws_wel_msg" rows="2">${esc(S.welcomeMsg||'Sabhi Instant API aur Manual services LIVE hain. Order Pending rahega; Admin ke Reject karne par hi refund hoga.')}</textarea></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn g" onclick="adminSaveWebSettings()">💾 Save Website Settings</button>
      <button class="btn" onclick="adminTestTelegram()">✈ Test Telegram Alert</button>
    </div>
  </div>`;
}

async function adminSaveWebSettings() {
  D.settings.title = ($('#ws_title').value || '').trim() || 'FAST PRINT PORTAL';
  D.settings.logoUrl = ($('#ws_logo').value || '').trim();
  D.settings.waNumber = ($('#ws_wa').value || '').trim();
  D.settings.notice = ($('#ws_notice').value || '').trim();
  const qk = ($('#ws_qkey') && $('#ws_qkey').value || '').trim();
  if (qk) D.settings.quizellaApiKey = qk;
  const tkt = ($('#ws_tgtoken') && $('#ws_tgtoken').value || '').trim();
  const tgc = ($('#ws_tgchat') && $('#ws_tgchat').value || '').trim();
  if (tkt) D.settings.tgBotToken = tkt;
  if (tgc) D.settings.tgChatId = tgc;
  D.settings.welcomeEnabled = ($('#ws_wel_on') && $('#ws_wel_on').value) !== '0';
  D.settings.welcomeTitle = ($('#ws_wel_title') && $('#ws_wel_title').value || '').trim() || 'Welcome to FAST PRINT PORTAL';
  D.settings.welcomeMsg = ($('#ws_wel_msg') && $('#ws_wel_msg').value || '').trim() || '';
  recordAuditLog('Website Settings', 'Updated');
  await syncRemote(true);
  toast('Saved');
  render();
}

function adminAdminSettingsTab() {
  return `<div class="card"><h3>🔐 Admin Settings</h3>
    <div class="admin-grid-2">
      <div><label>Admin Name</label><input id="as_name" value="${esc(me.name||'')}"></div>
      <div><label>New Password (min 6)</label><input id="as_pass" type="password" placeholder="Leave blank to keep current"></div>
    </div>
    <button class="btn g" style="margin-top:10px" onclick="adminSaveAdminAccount()">💾 Update Admin Profile</button>
  </div>`;
}

async function adminSaveAdminAccount() {
  const u = D.users.find(x => x.id === me.id);
  if (!u) return;
  u.name = ($('#as_name').value || '').trim() || u.name;
  const np = ($('#as_pass').value || '').trim();
  if (np) {
    if (np.length < 6) return toast('Password min 6 chars hona chahiye');
    u.hash = await hash(np);
  }
  me = u;
  recordAuditLog('Admin Settings', 'Profile/Password updated');
  await syncRemote(true);
  toast('Admin updated');
  render();
}

function adminReportsTab() {
  const orders = D.orders || [];
  const completed = orders.filter(o => o.status === 'Completed');
  const todayStr = new Date().toLocaleDateString('en-IN').slice(0, 8);
  const dailyRev = completed.filter(o => String(o.t||'').includes(todayStr)).reduce((a,b)=>a+Number(b.price||0),0);
  const monthlyRev = completed.reduce((a,b)=>a+Number(b.price||0),0);
  return `<div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">📅</div><div><small>Daily Revenue</small><b>${rupee(dailyRev)}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">🗓️</div><div><small>Monthly Revenue</small><b>${rupee(monthlyRev)}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">✅</div><div><small>Completed Orders</small><b>${completed.length}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">❌</div><div><small>Rejected Orders</small><b>${orders.filter(o=>o.status==='Rejected').length}</b></div></div>
  </div>`;
}

function adminBackupTab() {
  const logs = D.logs || [];
  return `<div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px">
      <h3>🛡️ Database Backup & Activity Logs</h3>
      <button class="btn g" onclick="adminDownloadBackup()">⬇ Download JSON Backup</button>
    </div>
    <div class="tw"><table><tr><th>Time</th><th>Actor</th><th>Action</th><th>Detail</th></tr>
      ${logs.slice(0,40).map(l=>`<tr><td>${esc(l.t)}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td><td>${esc(l.detail||'')}</td></tr>`).join('')||'<tr><td colspan="4">No logs</td></tr>'}
    </table></div>
  </div>`;
}

function adminDownloadBackup() {
  const blob = new Blob([JSON.stringify({ exportedAt: now(), data: D }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `portal-backup-${Date.now()}.json`;
  a.click();
  recordAuditLog('Backup', 'Downloaded JSON backup');
  toast('Backup downloaded');
}

async function adminSendNotification() {
  const uid = prompt('User ID (ya ALL for everyone):', 'ALL');
  if (!uid) return;
  const msg = prompt('Notification message:');
  if (!msg) return;
  pushUserNotification(uid.trim(), 'Admin Notice', msg.trim(), 'info');
  recordAuditLog('Notification', `To ${uid}: ${msg}`);
  await syncRemote(true);
  toast('Notification sent');
  render();
}

let welcomeShownSession = false;
function closeWelcomePopup() {
  welcomeShownSession = true;
  const sm = $('#searchModal');
  if (sm) sm.innerHTML = '';
}
function maybeShowWelcomePopup() {
  if (!me || me.role !== 'customer' || welcomeShownSession) return;
  const S = D.settings || {};
  if (S.welcomeEnabled === false) return;
  welcomeShownSession = true;
  setTimeout(() => {
    const sm = $('#searchModal');
    if (!sm || sm.innerHTML.trim()) return;
    sm.innerHTML = `
    <div class="overlay" onclick="if(event.target===this)closeWelcomePopup()">
      <div class="modal-box" style="max-width:440px;text-align:center">
        <div style="font-size:38px;margin-bottom:6px">🎉</div>
        <h3 style="margin-bottom:8px">${esc(S.welcomeTitle || 'Welcome to FAST PRINT PORTAL')}</h3>
        <p style="font-size:13.5px;color:var(--mut);line-height:1.55;margin-bottom:14px">${esc(S.welcomeMsg || 'Sabhi Instant API aur Manual services LIVE hain.')}</p>
        <button class="btn g" style="width:100%" onclick="closeWelcomePopup()">Continue to Dashboard →</button>
      </div>
    </div>`;
  }, 60);
}
function dashView() {
  maybeShowWelcomePopup();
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
          <small>${esc(vipSvc.desc || 'Sabse premium service — Admin ke Reject karne par hi wallet refund.')}</small>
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
  const low = me.role !== 'admin' && (Number(me.wallet || 0) < fp || Number(me.wallet || 0) <= 0);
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
        ${lastSubmitErr ? `<div class="svc-err-box">❌ ${esc(lastSubmitErr)}</div>` : ''}
        ${lastSubmitMsg ? `<div class="svc-ok-box">✅ ${esc(lastSubmitMsg)}</div>` : ''}
        <div class="sd-form-grid">${pairedFields.join('')}</div>
        ${!hasRateBox ? `<div class="sd-rate-box" style="margin-top:16px"><div><b>ⓘ Rate:</b> ${rupee(fp)}</div><div><b>Balance:</b> ${rupee(me.wallet)}</div></div>` : ''}
        <div class="sd-action-bar">
          <div class="sd-price-cell">${rupee(fp)}</div>
          <button id="sd_submit_btn" class="sd-submit-cell" onclick="submitOrder('${s.id}')" ${(low||isSubmitting)?'disabled':''}>${isSubmitting ? '<span class="pp-spinner"></span>Processing...' : (s.isApi?'⚡ Generate / Run API':'✈ Submit Order')}</button>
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
        <ul class="sd-list"><li>✅ Instant processing & fast response</li><li>✅ 1-click download from Recent Downloads</li></ul>
        <div class="sd-sec-title">⚙ How It Works:</div>
        <ol class="sd-steps">${(s.instructions||['Details bharein aur submit karein.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
        <div class="sd-warn-box">⚠️ Sahi details fill karein; manual service me admin ke reject karne par hi refund hoga.</div>
      </div>
    </div>
  </div>`;
}

function pushUserNotification(uid, title, msg, type = 'info') {
  if (!Array.isArray(D.notifications)) D.notifications = [];
  D.notifications.unshift({
    id: 'NTF' + Date.now().toString().slice(-6),
    uid, title, msg, type, read: false, t: now()
  });
  if (D.notifications.length > 200) D.notifications.length = 200;
}

function sendTgAlert(text) {
  try {
    fetch('/api/telegram-alert', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    }).catch(() => {});
  } catch (e) {}
}

function recordAuditLog(action, detail = '') {
  if (!Array.isArray(D.logs)) D.logs = [];
  D.logs.unshift({ t: now(), by: me ? `${me.name} (${me.role})` : 'System', action, detail });
  if (D.logs.length > 250) D.logs.length = 250;
}

async function submitOrder(id) {
  if (isSubmitting) return;
  isSubmitting = true;
  lastSubmitMsg = ''; lastSubmitErr = '';
  const btn = $('#sd_submit_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Submitting...'; }
  const closeProc = () => { const m = $('#searchModal'); if (m) m.innerHTML = ''; };
  if (!me) { isSubmitting = false; return toast('Pehle login karein'); }
  const s = D.services.find(x => x.id === id);
  if (!s || s.archived || s.on === false) { isSubmitting = false; return toast('Service unavailable hai'); }

  const formData = {}, apiPayload = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (!el) continue;
    const isFile = f.type === 'file';
    const rawVal = isFile ? (el.files && el.files[0] ? el.files[0].name : '') : String(el.value || '').trim();
    if (f.req && !rawVal) {
      isSubmitting = false;
      if (btn) { btn.disabled = false; btn.innerHTML = s.isApi ? '⚡ Generate / Run API' : '✈ Submit Order'; }
      return toast(`${f.label} zaroori hai.`);
    }
    let val = rawVal;
    if (isFile && el.files && el.files[0]) {
      const fileObj = el.files[0];
      if (fileObj.size > 8 * 1024 * 1024) {
        isSubmitting = false;
        if (btn) { btn.disabled = false; btn.innerHTML = s.isApi ? '⚡ Generate / Run API' : '✈ Submit Order'; }
        return toast('File 8 MB se chhoti honi chahiye');
      }
      val = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(fileObj.name); fr.readAsDataURL(fileObj); });
    }
    formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }

  try {
    const requestKey = `${me.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const createdRes = await fetch('/api/orders/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid: me.id, sid: s.id, requestKey, formData, apiPayload })
    });
    const created = await createdRes.json().catch(() => ({}));
    if (!createdRes.ok || !created.ok || !created.order) {
      isSubmitting = false;
      if (created.wallet !== undefined) me.wallet = Number(created.wallet);
      closeProc(); render();
      return toast(created.error || 'Order server par save nahi hua. Wallet debit nahi kiya gaya.');
    }
    const order = created.order;
    me.wallet = Number(created.wallet ?? me.wallet);
    await syncRemote(false);
    lastSubmitMsg = `Order #${order.id} submit ho gaya. Admin queue me ${s.isApi ? 'processing' : 'pending'} hai.`;

    if (s.isApi && s.apiEndpoint) {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 30000);
        const apiRes = await fetch('/api/quizella-proxy', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: s.apiEndpoint, payload: apiPayload, orderId: order.id }), signal: controller.signal
        });
        clearTimeout(timer);
        const apiJson = await apiRes.json().catch(() => ({ ok: false, error: 'Invalid API response' }));
        if (apiRes.ok && apiJson && apiJson.ok === true) {
          const finalize = await fetch('/api/orders/api-result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: order.id, ok: true, result: apiJson.data }) });
          if (!finalize.ok) throw new Error('API result save failed');
          lastSubmitMsg = `Order #${order.id} API se successful ho gaya. Amount refund nahi hua.`;
          order.apiResult = apiJson.data;
        } else {
          const err = (apiJson && (apiJson.error || apiJson.message)) || 'API failed';
          const failRes = await fetch('/api/orders/api-result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: order.id, ok: false, error: err }) });
          if (!failRes.ok) throw new Error('API failure status save nahi hua');
          lastSubmitErr = `API response error: ${err}. Amount hold par hai; Admin ke Reject karne par hi refund hoga.`;
        }
      } catch (apiErr) {
        const msg = apiErr && apiErr.name === 'AbortError' ? 'API timeout' : (apiErr && apiErr.message) || 'Network error';
        const failRes = await fetch('/api/orders/api-result', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ orderId: order.id, ok: false, error: msg }) });
        if (!failRes.ok) lastSubmitErr = `API result pending save: ${msg}. Admin se status check karwayein.`;
        else lastSubmitErr = `API response pending: ${msg}. Amount hold par hai; Admin ke Reject karne par hi refund hoga.`;
      }
    }
    await syncRemote(false);
    const freshOrder = (D.orders || []).find(x => x.id === order.id);
    if (freshOrder && freshOrder.status === 'Completed') lastSubmitMsg = `Order #${order.id} successful. Amount wallet se debit hi rahega.`;
    if (freshOrder && freshOrder.status === 'Processing' && freshOrder.errorMsg) lastSubmitErr = `Order #${order.id} Admin review me hai. Amount hold par hai; Reject hone par hi refund hoga.`;
    sendTgAlert(`🆕 <b>Order #${order.id}</b>\nUser: ${me.name} (${me.u})\nService: ${s.name}\nAmount: ₹${order.price}\nStatus: ${freshOrder ? freshOrder.status : order.status}`);
    closeProc();
    isSubmitting = false;
    view = 'orders'; render();
    toast(lastSubmitErr || lastSubmitMsg);
  } catch (e) {
    closeProc(); isSubmitting = false;
    await syncRemote(false);
    render();
    toast('Order submit error: ' + ((e && e.message) || 'Network error'));
  }
}

function walletView() {
  return `<div class="card"><h3>Wallet Balance: ${rupee(me.wallet)}</h3><label>Add Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="margin-top:8px" onclick="startRazorpayPayment()">💳 Add Money</button></div>`;
}

async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0));
  if (amt < 1) return toast('Sahi amount dalein (min ₹1)');
  if (typeof Razorpay === 'undefined') return toast('Razorpay SDK load nahi hua — internet check karke page reload karein');
  try {
    const res = await fetch('/api/create-order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amt, uid: me ? me.id : '' })
    });
    const order = await res.json().catch(() => ({}));
    if (!res.ok || !order.orderId || !order.keyId) {
      return toast(order.error || 'Payment order create nahi hua');
    }
    const rzpObj = new Razorpay({
      key: order.keyId,
      amount: order.amount,
      currency: 'INR',
      name: (D.settings && D.settings.title) || 'FAST PRINT PORTAL',
      order_id: order.orderId,
      prefill: {
        name: (me && me.name) || '',
        contact: (me && me.mobile) || ''
      },
      handler: async resp => {
        try {
          const vr = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...resp, uid: me.id, amount: amt })
          });
          const vj = await vr.json().catch(() => ({}));
          if (vr.ok && vj.ok) {
            const u = D.users.find(x => x.id === me.id);
            const newBal = Number(vj.wallet ?? (Number((u ? u.wallet : me.wallet) || 0) + amt));
            if (u) u.wallet = newBal;
            me.wallet = newBal;
            if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
            D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: me.id, uname: me.u, type: 'Credit', amt, reason: 'Razorpay Add Money', t: now() });
            try { localStorage.setItem('pp_local_backup', JSON.stringify({ t: Date.now(), data: D })); } catch (e) {}
            await syncRemote(true);
            sendTgAlert(`💰 <b>Wallet Money Added (Razorpay)</b>\nUser: ${me.name} (${me.id})\nMobile: ${me.mobile || '-'}\nAdded: ₹${amt}\nNew Balance: ${rupee(me.wallet)}`);
            toast(`₹${amt} wallet me add ho gaya!`);
            render();
          } else {
            toast(vj.error || 'Payment verify failed');
          }
        } catch (err) {
          toast('Verify error: ' + (err && err.message || 'Network issue'));
        }
      }
    });
    rzpObj.on('payment.failed', resp => {
      toast((resp && resp.error && resp.error.description) || 'Payment failed');
    });
    rzpObj.open();
  } catch (e) {
    toast('Razorpay error: ' + (e && e.message || 'Server error'));
  }
}

function ordersTable(list) {
  return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Type</th><th>Price</th><th>Status</th><th>Result / Reason</th></tr>${list.map(o => {
    const hasImg = !!o.resultImage;
    const reasonHtml = o.status === 'Rejected'
      ? `<span style="color:#dc2626;font-weight:700">${esc(o.rejectReason || o.errorMsg || 'Rejected')}</span>`
      : hasImg
        ? `<a href="${o.resultImage}" download="${esc(o.resultFileName || (o.id + '.png'))}" class="btn s g">⬇ Download File</a>`
        : `<small style="color:var(--mut)">${esc(o.adminNote || '-')}</small>`;
    return `<tr><td><b>#${esc(o.id)}</b></td><td>${esc(o.sname)}</td><td>${o.isApi?'API':'Manual'}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td><td>${reasonHtml}</td></tr>`;
  }).join('')}</table></div>` : '<p style="padding:14px;color:var(--mut)">No orders</p>';
}

window.addEventListener('DOMContentLoaded', init);

// --- ADDITIVE RC PDF / OPEN & DOWNLOAD BUTTON FIX ---
window.PP_ADDONS = window.PP_ADDONS || {};
window.PP_ADDONS.rcPdf = {
  extractPdfBase64(order) {
    const r = order && order.apiResult;
    if (!r) return '';
    return r.pdf_base64 || (r.data && r.data.pdf_base64) || '';
  },
  extractFilename(order) {
    const r = order && order.apiResult;
    return (r && (r.filename || (r.data && r.data.filename))) || ((order && order.id) ? `${order.id}.pdf` : 'document.pdf');
  },
  openPdfInNewTab(orderOrId) {
    const order = typeof orderOrId === 'string'
      ? (D.orders || []).find(x => x && x.id === orderOrId)
      : orderOrId;
    const b64 = this.extractPdfBase64(order);
    if (!b64) return toast('PDF data nahi mila');
    try {
      const clean = String(b64).replace(/^data:application\/pdf;base64,/, '');
      const bin = atob(clean);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      window.open(url, '_blank', 'noopener');
      setTimeout(() => URL.revokeObjectURL(url), 15000);
    } catch (e) {
      toast('PDF open nahi ho saki');
    }
  },
  downloadPdfById(orderId) {
    const order = (D.orders || []).find(x => x && x.id === orderId);
    const b64 = this.extractPdfBase64(order);
    if (!b64) return toast('PDF data nahi mila');
    downloadBase64Pdf(b64, this.extractFilename(order));
  }
};

const __origOrdersTable = ordersTable;
ordersTable = function(list) {
  const html = __origOrdersTable(list);
  if (!Array.isArray(list) || !list.length) return html;
  const pdfOrders = list.filter(o => window.PP_ADDONS.rcPdf.extractPdfBase64(o));
  if (!pdfOrders.length) return html;
  const btns = pdfOrders.map(o => `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid #d9e5f5">
      <span><b>#${esc(o.id)}</b> — ${esc(o.sname)}</span>
      <span style="display:flex;gap:6px">
        <button class="btn s" onclick="window.PP_ADDONS.rcPdf.openPdfInNewTab('${esc(o.id)}')">👁️ Open PDF</button>
        <button class="btn s g" onclick="window.PP_ADDONS.rcPdf.downloadPdfById('${esc(o.id)}')">⬇ Download PDF</button>
      </span>
    </div>`).join('');
  return html + `<div style="margin-top:10px;padding:10px 12px;border:1px solid #bfd3f0;border-radius:12px;background:#f4f8ff"><b>📄 API PDF Downloads</b>${btns}</div>`;
};
