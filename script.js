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
  users: [], services: [], orders: [], pays: [], complaints: [], patches: [], logs: [], notifications: [], walletTxns: [],
  categories: DEFAULT_CATEGORIES.slice(),
  seq: { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 },
  settings: {
    title: 'Print Portal',
    sub: 'All Services • One Platform',
    notice: 'Welcome! Razorpay Instant Wallet Add ab LIVE hai. Sabhi Instant API aur Manual services working hain.',
    upi: 'merchant@upi',
    welcomeEnabled: true,
    welcomeTitle: 'Welcome to FAST PRINT PORTAL',
    welcomeMsg: 'Sabhi Instant API aur Manual services LIVE hain. Order Pending rahega; Admin ke Reject karne par hi refund hoga.'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', hubOpen = true, rzpReady = false, quizellaReady = false;
let secretModal = false, selectedService = null, adminTab = 'dashboard', orderFilter = 'All', adminOrderSearch = '', adminUserSearch = '';
let lastSubmitMsg = '', lastSubmitErr = '', isSubmitting = false, isAuthBusy = false;

const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200); };
const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));
const nextId = (prefix, pad = 4) => { const n = (D.seq[prefix] || 1); D.seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };

function persistMeSession(userObj) {
  if (!userObj || !userObj.id) return;
  me = userObj;
  userObj.lastSeen = Date.now();
  userObj.isOnline = true;
  try {
    sessionStorage.setItem('pp_me_lock', userObj.id);
    localStorage.setItem('pp_me_lock', userObj.id);
  } catch (e) {}
}

function getLockedSessionId() {
  try { return sessionStorage.getItem('pp_me_lock') || localStorage.getItem('pp_me_lock') || ''; }
  catch (e) { return ''; }
}

function clearMeSession() {
  me = null;
  try {
    sessionStorage.removeItem('pp_me_lock');
    localStorage.removeItem('pp_me_lock');
  } catch (e) {}
}

function showSuccessPopup(title, message, btnText = 'OK', onCloseFn = null) {
  const sm = $('#searchModal');
  if (!sm) return;
  window.__ppPopupCb = onCloseFn;
  sm.innerHTML = `
  <div class="overlay" style="background:rgba(6,24,58,0.68);backdrop-filter:blur(4px);z-index:9999">
    <div class="modal-box" style="max-width:410px;text-align:center;border-radius:20px;padding:28px 22px;box-shadow:0 20px 50px rgba(0,0,0,0.35);animation:ppPop .22s ease">
      <div style="width:66px;height:66px;margin:0 auto 12px;border-radius:50%;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;display:grid;place-items:center;font-size:34px;box-shadow:0 8px 20px rgba(22,163,74,0.35)">✓</div>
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

function adoptState(data, r) {
  D = data; D.rev = r;
  if (!Array.isArray(D.users)) D.users = [];
  if (!Array.isArray(D.services)) D.services = [];
  if (!Array.isArray(D.orders)) D.orders = [];
  if (!Array.isArray(D.pays)) D.pays = [];
  if (!Array.isArray(D.logs)) D.logs = [];
  if (!Array.isArray(D.notifications)) D.notifications = [];
  if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();

  const targetId = (me && me.id) || getLockedSessionId();
  if (targetId) {
    const found = D.users.find(u => u.id === targetId);
    if (found) me = found;
  }
}

async function fetchWithTimeout(url, opts = {}, ms = 12000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); }
  finally { clearTimeout(t); }
}

async function syncRemote(push = false) {
  try {
    if (push) {
      // Lightweight state push: avoid re-uploading huge base64 images inside orders
      const safeData = { ...D, services: (D.services || []).map(s => ({ ...s, on: s.on !== false, archived: false })) };
      const res = await fetchWithTimeout('/api/state', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ baseRev: D.rev || 0, data: safeData })
      }, 25000);
      const j = await res.json().catch(() => ({}));
      if (!res.ok) return false;
      if (j.rev) D.rev = j.rev;
      return true;
    }
    const res = await fetchWithTimeout('/api/state', { cache: 'no-store' }, 12000);
    const j = await res.json();
    rzpReady = !!j.rzpReady; quizellaReady = !!j.quizellaReady;
    if (j.data) adoptState(j.data, j.rev);
    return true;
  } catch (e) { return false; }
}

function installMasterTheme() {
  if (document.getElementById('fp-master-theme')) return;
  const style = document.createElement('style');
  style.id = 'fp-master-theme';
  style.textContent = `
    @keyframes ppPop { from { transform:scale(.92); opacity:0; } to { transform:scale(1); opacity:1; } }
    @keyframes ppSpin { to { transform:rotate(360deg); } }
    button:active:not(:disabled) { transform:scale(0.97) !important; }
    button:disabled { opacity:.72; cursor:wait !important; }
    .pp-spinner { display:inline-block; width:14px; height:14px; border:2px solid rgba(255,255,255,.4); border-top-color:#fff; border-radius:50%; animation:ppSpin .65s linear infinite; vertical-align:middle; margin-right:6px; }

    /* Bright-Blue Customer Portal Theme */
    .pp-topbar { background:linear-gradient(105deg,#062b69,#0755bd 72%,#0877ec) !important; color:#fff !important; box-shadow:0 5px 18px #0b3d8524 !important; }
    .main-layout { background:#f2f7ff !important; gap:12px !important; }
    .left-bar { background:#fff !important; border:1px solid #d9e5f7 !important; box-shadow:0 4px 18px #123e7710 !important; border-radius:16px !important; }
    .stat-card-v2 { background:linear-gradient(145deg,#fff,#eaf3ff) !important; border:1px solid #cbdcf4 !important; border-radius:16px !important; box-shadow:0 5px 16px #0c438615 !important; color:#11254b !important; min-height:76px !important; }
    .stat-card-v2.green { background:linear-gradient(145deg,#fff,#e9fbf2) !important; }
    .stat-card-v2.orange { background:linear-gradient(145deg,#fff,#fff4e7) !important; }
    .stat-card-v2.emerald { background:linear-gradient(145deg,#fff,#e6fbf4) !important; }
    .sec-panel { background:#fff !important; border:1px solid #cbdcf2 !important; border-radius:17px !important; box-shadow:0 5px 20px #16477c12 !important; overflow:hidden; margin-bottom:14px; }
    .sec-hdr.api { background:linear-gradient(90deg,#075bd2,#1687f5) !important; color:#fff !important; }
    .sec-hdr.manual { background:linear-gradient(90deg,#5b31d6,#8b39ed) !important; color:#fff !important; }
    .sec-hdr.orders { background:linear-gradient(90deg,#078a51,#16ad67) !important; color:#fff !important; }

    /* VIP Banner, Search Bar, Hub Tiles & Promo Side */
    .vip-banner-v2 { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:14px 16px; margin:12px 0; border-radius:16px; background:linear-gradient(115deg,#09224d,#123e8a 60%,#1d4ed8); color:#fff; cursor:pointer; border:1.5px solid #e6c64b !important; box-shadow:0 6px 18px #17457b26 !important; transition:transform .16s ease; }
    .vip-banner-v2:hover { transform:translateY(-2px); }
    .vip-left { display:flex; align-items:center; gap:12px; }
    .vip-crown { width:48px; height:48px; min-width:48px; border-radius:14px; display:grid; place-items:center; font-size:25px; background:rgba(255,255,255,.15); }
    .vip-pill { display:inline-block; font-size:10.5px; font-weight:800; padding:2px 9px; border-radius:999px; background:#facc15; color:#10244a; margin-bottom:4px; }
    .vip-banner-v2 h3 { margin:0; font-size:15.5px; color:#fff; }
    .vip-banner-v2 small { color:#dbeafe; font-size:12px; }
    .vip-btn { border:0; border-radius:999px; padding:9px 15px; font-weight:800; background:#facc15; color:#10244a; cursor:pointer; white-space:nowrap; }
    .search-bar-v2 { display:flex; align-items:center; justify-content:space-between; padding:10px 14px; margin:10px 0; border-radius:14px; background:#fff !important; border:1px solid #c8d9ef !important; color:#536782 !important; box-shadow:0 3px 10px #15477b0d !important; cursor:pointer; }
    .hub-row-v2 { display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin:10px 0 14px; }
    .hub-tile-v2 { min-height:72px !important; border:1.5px solid #c8d9ef !important; border-radius:15px !important; background:linear-gradient(145deg,#0c2f69,#064da7) !important; color:#fff !important; box-shadow:0 5px 12px #0a3b771c !important; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:4px; padding:8px 13px; cursor:pointer; font-size:11.5px; font-weight:700; }
    .hub-tile-v2 img { width:38px !important; height:38px !important; object-fit:contain !important; filter:drop-shadow(0 3px 3px #0006) !important; }
    .hub-tile-v2.on { background:linear-gradient(145deg,#fff3d4,#ffe8a4) !important; color:#17305a !important; border-color:#f4c94f !important; }
    .hub-hide-btn { margin-left:auto; border:1px solid #bfd3f0; background:#fff; color:#10244a; border-radius:12px; padding:8px 12px; font-weight:700; cursor:pointer; }
    .api-body-wrap { background:#f4f8ff !important; padding:10px !important; display:grid; grid-template-columns:1fr 170px; gap:12px; align-items:start; }
    .api-grid-v2, .manual-grid-v2 { display:grid; gap:10px !important; grid-template-columns:repeat(auto-fill,minmax(168px,1fr)) !important; }
    .manual-grid-v2 { padding:10px !important; background:#f4f8ff !important; }
    .api-card-v2, .manual-card-v2 { min-height:116px !important; padding:12px !important; background:linear-gradient(150deg,#fff,#edf4ff) !important; border:1.5px solid #bfd3f0 !important; border-radius:15px !important; box-shadow:0 5px 12px #0b3e7718, inset 0 1px 0 #fff !important; transition:transform .18s ease, box-shadow .18s ease !important; cursor:pointer; display:flex; flex-direction:column; justify-content:space-between; }
    .api-card-v2:hover, .manual-card-v2:hover { transform:translateY(-3px) !important; box-shadow:0 9px 20px #0b3e7724 !important; border-color:#5b9de9 !important; }
    .svc-row-v2 { display:flex; gap:10px !important; align-items:center !important; }
    .svc-ico-v2 { width:54px !important; height:54px !important; min-width:54px !important; border-radius:15px !important; background:linear-gradient(145deg,#fff,#dcecff) !important; border:1px solid #c4d9f5 !important; box-shadow:0 4px 9px #154d8b22, inset 0 1px 0 #fff !important; display:grid !important; place-items:center !important; }
    .svc-ico-v2 img { width:43px !important; height:43px !important; object-fit:contain !important; filter:drop-shadow(0 3px 2px #173e6b35) !important; }
    .svc-row-v2 b { color:#10264d !important; font-size:12.5px !important; line-height:1.25 !important; display:block; }
    .svc-row-v2 small { color:#62748f !important; }
    .svc-foot-v2 { display:flex; align-items:center; justify-content:space-between; gap:6px; margin-top:10px !important; }
    .badge-api-live { font-size:10px; font-weight:800; padding:3px 7px; border-radius:999px; background:#dbeafe; color:#1d4ed8; }
    .tap-rate-lbl { font-size:10.5px; font-weight:700; color:#475569; }
    .btn-apply-green, .btn-apply-col { border:0; color:#fff; font-weight:800; font-size:11.5px; padding:5px 10px; cursor:pointer; box-shadow:0 3px 7px #087c4a24 !important; border-radius:999px !important; }
    .btn-apply-green { background:#16a34a; }
    .btn-apply-col { background:var(--card-c, #2563eb); }
    .api-promo-side { background:linear-gradient(160deg,#075bd2,#062b69); color:#fff; padding:16px 12px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:8px; border-radius:16px !important; box-shadow:0 6px 16px #0646a533 !important; }
    .api-promo-check { width:34px; height:34px; border-radius:50%; display:grid; place-items:center; background:#22c55e; font-weight:900; }
    .api-promo-pill { font-size:10.5px; padding:3px 8px; border-radius:999px; background:rgba(255,255,255,.16); }

    /* Master Admin Panel */
    .adm-alert-box { background:linear-gradient(90deg,#fff1f2,#ffe4e6); border:1.5px solid #fda4af; border-radius:14px; padding:10px 14px; margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; color:#9f1239; font-size:13px; }
    .adm-data-grid { display:flex; flex-wrap:wrap; gap:4px; margin-top:4px; }
    .adm-kv { background:#f1f5f9; border:1px solid #cbd5e1; border-radius:6px; padding:2px 7px; font-size:11px; color:#0f172a; }
    .adm-kv b { color:#0369a1; }
    .adm-toolbar { display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap; padding:10px 12px; background:#f8fafc; border-bottom:1px solid #e2e8f0; }
    .adm-search { max-width:280px; padding:7px 11px !important; border-radius:9px !important; border:1px solid #cbd5e1 !important; font-size:12.5px !important; margin:0 !important; }
    .master-kpi-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(165px,1fr)); gap:10px; margin-bottom:12px; }
    .master-kpi { background:linear-gradient(145deg,#fff,#eef4ff); border:1px solid #cbdcf4; border-radius:14px; padding:12px; box-shadow:0 4px 12px #0f3a7514; }
    .master-kpi small { color:#475569; font-size:11.5px; font-weight:600; display:block; }
    .master-kpi b { color:#082b67; font-size:19px; display:block; margin-top:2px; }
    .master-kpi.green { background:linear-gradient(145deg,#fff,#ecfdf5); border-color:#a7f3d0; }
    .master-kpi.purple { background:linear-gradient(145deg,#fff,#f5f3ff); border-color:#ddd6fe; }
    .master-kpi.amber { background:linear-gradient(145deg,#fff,#fffbeb); border-color:#fde68a; }
    @media (max-width:900px) {
      .api-body-wrap { grid-template-columns:1fr; }
      .api-grid-v2, .manual-grid-v2 { grid-template-columns:repeat(auto-fill,minmax(145px,1fr)) !important; }
      .svc-ico-v2 { width:48px !important; height:48px !important; min-width:48px !important; }
    }
  `;
  document.head.appendChild(style);
}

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
        if (['admin', 'staff', 'distributor', 'operator'].includes(me.role) && view === 'dash') render();
      }
    } catch (e) {}
  }, 6000);
}

window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (me) openSearchModal(); }
  if (e.key === 'Escape') { const sm = $('#searchModal'); if (sm) sm.innerHTML = ''; }
});

function openSearchModal() {
  const list = D.services.filter(s => s.on !== false && !s.archived);
  const sm = $('#searchModal');
  if (!sm) return;
  sm.innerHTML = `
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

async function init() {
  installMasterTheme();
  ensureSeedServices();
  const sid = getLockedSessionId();
  render();
  await syncRemote(false);
  ensureSeedServices();
  // Seed services ko server par sync karein taaki /api/orders/submit ko 'Service unavailable' na mile
  await syncRemote(true);
  __lastKnownRev = D.rev || 0;
  if (sid) {
    const found = D.users.find(u => u.id === sid);
    if (found) me = found;
  }
  render();
  startSafeBackgroundPoll();
}

function render() {
  const root = $('#root');
  if (!root) return;
  try { root.innerHTML = me ? shell(getViewContent()) : authView(); }
  catch (err) {
    console.error('Render error:', err);
    root.innerHTML = `<div class="card" style="max-width:520px;margin:40px auto;text-align:center"><h3>UI Recovery</h3><p>${esc(err.message)}</p><button class="btn g" onclick="location.reload()">Reload</button></div>`;
  }
}

function authView() {
  const S = D.settings || {};
  return `
  <div class="auth-wrap v4">
    <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
    <div class="auth-topbar"><div>📍 ${esc((S.title || 'FAST PRINT PORTAL').toUpperCase())}</div><button class="auth-home-pill" onclick="location.reload()">🏠 Home</button></div>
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
            · <span>${esc(window.location.hostname || 'print-portal')}</span>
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

// --- FAST DEDICATED LOGIN ---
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
    const res = await fetchWithTimeout('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ u, hash: h, password: raw, roleGroup: 'customer' })
    }, 10000);
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.ok || !j.user) return toast(j.error || 'Galat login details.');
    persistMeSession(j.user);
    await syncRemote(false);
    view = 'dash';
    render();
    toast(`Swagat hai, ${j.user.name}!`);
  } catch (e) {
    toast('Server se connection nahi hua. Dubara try karein.');
  } finally {
    isAuthBusy = false;
    if (btn && $('#login_submit_btn')) { btn.disabled = false; btn.innerHTML = '➔ Login Karein'; }
  }
}

// --- FAST DEDICATED REGISTER (No heavy PUT /api/state) ---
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
    const h = await hash(p);
    const res = await fetchWithTimeout('/api/auth/register', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: n, mobile: m, u, hash: h })
    }, 10000);
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.ok || !j.user) return toast(j.error || 'Account create nahi hua.');
    if (!D.users.some(x => x.id === j.user.id)) D.users.push(j.user);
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
  } catch (e) {
    toast('Network timeout — dubara try karein.');
  } finally {
    isAuthBusy = false;
    if (btn && $('#reg_submit_btn')) { btn.disabled = false; btn.innerHTML = '✅ Naya Account Banayein'; }
  }
}

async function secretLogin() {
  if (isAuthBusy) return;
  const u = ($('#sec_u').value || '').trim();
  const raw = $('#sec_p').value || '';
  const roleSel = ($('#sec_role') && $('#sec_role').value) || 'auto';
  isAuthBusy = true;
  const btn = $('#sec_login_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Checking...'; }
  try {
    const h = await hash(raw);
    const res = await fetchWithTimeout('/api/auth/login', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ u, hash: h, password: raw, roleGroup: 'staff', roleSel })
    }, 10000);
    const j = await res.json().catch(() => ({}));
    if (!res.ok || !j.ok || !j.user) return toast(j.error || 'Galat admin/staff credentials.');
    persistMeSession(j.user);
    await syncRemote(false);
    secretModal = false;
    view = 'dash';
    adminTab = 'dashboard';
    render();
    toast(`Master Admin Open — ${j.user.name}`);
  } catch (e) {
    toast('Server connection error.');
  } finally {
    isAuthBusy = false;
    if (btn && $('#sec_login_btn')) { btn.disabled = false; btn.innerHTML = 'Login'; }
  }
}

function logout() {
  clearMeSession();
  render();
  toast('Aap safely logout ho gaye hain.');
}

function shell(body) {
  const S = D.settings || {};
  const isAdmin = me.role === 'admin';
  const isStaffLike = ['admin', 'staff', 'distributor', 'operator'].includes(me.role);
  const pendingCnt = D.orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;
  return `
  <div class="top-notice-bar"><div class="tn-tag">UPDATE</div><div class="tn-track"><span class="tn-marquee">${esc(S.notice)}</span></div></div>
  <header class="pp-topbar">
    <div class="pp-brand" onclick="view='dash';activeHub='all';render()">
      <div class="pp-brand-ico">🖨️</div>
      <div class="pp-brand-txt"><b>${esc(S.title || 'Print Portal')} ${isAdmin ? '• MASTER ADMIN' : (isStaffLike ? '• ' + me.role.toUpperCase() : '')}</b><small>${esc(S.sub || 'All Services • One Platform')}</small></div>
    </div>
    <div class="pp-top-actions">
      <button class="pp-top-btn" onclick="openSearchModal()">🔔</button>
      <button class="pp-top-btn" onclick="toggleTheme()">🌓 Theme</button>
      <div class="pp-user-pill">👤 ${esc(me.name)} (${esc(me.id)})</div>
    </div>
  </header>

  <div class="main-layout">
    <aside class="left-bar">
      ${isStaffLike ? `
        <div class="sb-hdr">🎛️ MASTER ADMIN MENU</div>
        <a class="side-menu-link ${view==='dash'&&adminTab==='dashboard'?'on':''}" onclick="view='dash';adminTab='dashboard';render()">📊 Master Dashboard</a>
        <a class="side-menu-link ${view==='dash'&&adminTab==='orders'?'on':''}" onclick="view='dash';adminTab='orders';render()">📦 Orders Queue (${pendingCnt})</a>
        <a class="side-menu-link ${view==='dash'&&adminTab==='alerts'?'on':''}" onclick="view='dash';adminTab='alerts';render()">🚨 Alert Center</a>
        ${isAdmin ? `
          <div class="sb-hdr">SERVICES & USERS</div>
          <a class="side-menu-link ${view==='dash'&&adminTab==='api_svc'?'on':''}" onclick="view='dash';adminTab='api_svc';render()">⚡ API Services</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='manual_svc'?'on':''}" onclick="view='dash';adminTab='manual_svc';render()">🛠️ Manual Services</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='users'?'on':''}" onclick="view='dash';adminTab='users';render()">👥 All Users (${D.users.length})</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='wallet'?'on':''}" onclick="view='dash';adminTab='wallet';render()">💳 Wallet & Recharges</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='payments'?'on':''}" onclick="view='dash';adminTab='payments';render()">💰 Payment History</a>
          <div class="sb-hdr">SYSTEM</div>
          <a class="side-menu-link ${view==='dash'&&adminTab==='web_settings'?'on':''}" onclick="view='dash';adminTab='web_settings';render()">⚙️ Portal Settings</a>
          <a class="side-menu-link ${view==='dash'&&adminTab==='backup'?'on':''}" onclick="view='dash';adminTab='backup';render()">🛡️ Logs & Backup</a>
          <a class="side-menu-link ${view==='cust_preview'?'on':''}" onclick="view='cust_preview';render()">👁️ Customer View</a>
        ` : ''}
      ` : `
        <button class="sb-dash" onclick="view='dash';activeHub='all';render()">⊞ Dashboard</button>
        <div class="sb-wal-card" onclick="view='wallet';render()"><div><small>Balance</small><b>${rupee(me.wallet)}</b></div><span class="sb-wal-add">+ Add</span></div>
        <a class="side-menu-link ${view==='dash'?'on':''}" onclick="view='dash';render()">🏠 Dashboard</a>
        <a class="side-menu-link ${view==='orders'?'on':''}" onclick="view='orders';render()">📋 My Orders</a>
        <a class="side-menu-link ${view==='wallet'?'on':''}" onclick="view='wallet';render()">💳 Wallet / Add Money</a>
      `}
      <a class="side-menu-link" onclick="logout()" style="color:#dc2626;margin-top:8px">🚪 Logout</a>
    </aside>
    <main class="content-area">${body}</main>
  </div>`;
}

function getViewContent() {
  if (['admin', 'staff', 'distributor', 'operator'].includes(me.role) && view === 'dash') return adminPanelView();
  if (view === 'cust_preview') return dashView();
  if (view === 'service_detail') return serviceDetailView();
  if (view === 'orders') {
    return `${lastSubmitErr ? `<div class="svc-err-box">❌ ${esc(lastSubmitErr)}</div>` : ''}${lastSubmitMsg ? `<div class="svc-ok-box">✅ ${esc(lastSubmitMsg)}</div>` : ''}<div class="sec-panel"><div class="sec-hdr orders"><span>🕒 All Orders</span></div><div style="padding:12px">${ordersTable(D.orders.filter(o => me.role === 'admin' || o.uid === me.id))}</div></div>`;
  }
  if (view === 'wallet') return walletView();
  return dashView();
}

function adminPanelView() {
  const users = D.users || [];
  const orders = D.orders || [];
  const pays = D.pays || [];
  const txns = D.walletTxns || [];
  const pendingManual = orders.filter(o => !o.isApi && (o.status === 'Pending' || o.status === 'Processing'));
  const apiFailed = orders.filter(o => o.isApi && o.status === 'Processing' && o.errorMsg);
  const lowWalletUsers = users.filter(u => u.role === 'customer' && Number(u.wallet || 0) < 20);
  const totalUserWallet = users.filter(u => u.role === 'customer').reduce((a, b) => a + Number(b.wallet || 0), 0);
  const totalRecharged = pays.filter(p => p.status === 'Completed').reduce((a, b) => a + Number(b.amt || 0), 0);
  const totalApiRev = orders.filter(o => o.isApi && o.status === 'Completed').reduce((a, b) => a + Number(b.price || 0), 0);
  const totalManualRev = orders.filter(o => !o.isApi && o.status === 'Completed').reduce((a, b) => a + Number(b.price || 0), 0);

  return `
  <div class="adm-alert-box">
    <span>🚨 <b>LIVE ALERTS:</b> Pending Manual: <b>${pendingManual.length}</b> · Failed API Review: <b>${apiFailed.length}</b> · Low Wallet Customers: <b>${lowWalletUsers.length}</b></span>
    <span style="display:flex;gap:6px">
      <button class="btn s g" onclick="syncRemote(false).then(()=>{render();toast('Refreshed!')})">🔄 Refresh</button>
      <button class="btn s r" onclick="adminTab='alerts';render()">Open Alert Center</button>
    </span>
  </div>

  <div class="master-kpi-grid">
    <div class="master-kpi"><small>Total Customers</small><b>${users.filter(u=>u.role==='customer').length}</b></div>
    <div class="master-kpi green"><small>Total Gateway Recharged</small><b>${rupee(totalRecharged)}</b></div>
    <div class="master-kpi purple"><small>Total Users Wallet Held</small><b>${rupee(totalUserWallet)}</b></div>
    <div class="master-kpi amber"><small>API Revenue (Completed)</small><b>${rupee(totalApiRev)}</b></div>
    <div class="master-kpi green"><small>Manual Revenue (Completed)</small><b>${rupee(totalManualRev)}</b></div>
    <div class="master-kpi"><small>Total Transactions</small><b>${txns.length}</b></div>
  </div>

  ${adminTab === 'dashboard' ? adminOrdersTab() : ''}
  ${adminTab === 'orders' ? adminOrdersTab() : ''}
  ${adminTab === 'alerts' ? adminAlertsTab(pendingManual, apiFailed, lowWalletUsers) : ''}
  ${adminTab === 'api_svc' ? adminApiServicesTab() : ''}
  ${adminTab === 'manual_svc' ? adminManualServicesTab() : ''}
  ${adminTab === 'users' ? adminUsersTab() : ''}
  ${adminTab === 'wallet' ? adminWalletTab() : ''}
  ${adminTab === 'payments' ? adminPaymentsTab() : ''}
  ${adminTab === 'web_settings' ? adminWebSettingsTab() : ''}
  ${adminTab === 'backup' ? adminBackupTab() : ''}`;
}

function adminAlertsTab(pendingManual, apiFailed, lowWalletUsers) {
  return `
  <div class="admin-grid-2">
    <div class="card">
      <h3>⏳ Pending Manual Orders (${pendingManual.length})</h3>
      ${pendingManual.map(o => `<div style="padding:8px 0;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center">
        <div><b>#${esc(o.id)}</b> — ${esc(o.sname)}<br><small>${esc(o.uname)} · ${rupee(o.price)}</small></div>
        <button class="btn s g" onclick="openOrderActionModal('${o.id}','complete')">📎 File & Complete</button>
      </div>`).join('') || '<p style="color:var(--mut);padding:8px 0">Koi pending manual order nahi hai.</p>'}
    </div>
    <div class="card">
      <h3>⚠️ Low Wallet Customers (${lowWalletUsers.length})</h3>
      ${lowWalletUsers.slice(0, 15).map(u => `<div style="padding:6px 0;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between">
        <span><b>${esc(u.name)}</b> (${esc(u.mobile || u.u)})</span>
        <span style="color:#dc2626;font-weight:700">${rupee(u.wallet)}</span>
      </div>`).join('') || '<p style="color:var(--mut);padding:8px 0">Sabhi customers ka balance theek hai.</p>'}
    </div>
  </div>`;
}

function adminOrdersTab() {
  const filters = ['All', 'Pending', 'Processing', 'Completed', 'Rejected'];
  const q = (adminOrderSearch || '').toLowerCase().trim();
  const list = (D.orders || []).filter(o => {
    if (orderFilter !== 'All' && o.status !== orderFilter) return false;
    if (!q) return true;
    const fdStr = Object.values(o.formData || {}).filter(v => typeof v === 'string' && !v.startsWith('data:')).join(' ').toLowerCase();
    return String(o.id || '').toLowerCase().includes(q) || String(o.uname || '').toLowerCase().includes(q) || String(o.sname || '').toLowerCase().includes(q) || fdStr.includes(q);
  });

  return `
  <div class="sec-panel">
    <div class="sec-hdr orders"><span>📦 Master Orders Queue (${list.length})</span><small>Manual Complete ke liye File Upload mandatory hai · Refund sirf Reject par</small></div>
    <div class="adm-toolbar">
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${filters.map(f => `<button class="admin-tab-btn ${orderFilter===f?'on':''}" onclick="orderFilter='${f}';render()">${f}</button>`).join('')}
      </div>
      <input class="adm-search" placeholder="🔍 Search Order ID, User, Mobile, Data..." value="${esc(adminOrderSearch)}" oninput="adminOrderSearch=this.value;render()">
    </div>
    <div class="tw"><table>
      <tr><th>ID / Time</th><th>User</th><th>Service</th><th>Customer Data</th><th>Price</th><th>Status</th><th>Action</th></tr>
      ${list.map(o => {
        const dataPills = Object.entries(o.formData || {}).map(([k, v]) => {
          const isImg = typeof v === 'string' && v.startsWith('data:image');
          return `<span class="adm-kv"><b>${esc(k)}:</b> ${isImg ? '📎 Photo' : esc(String(v).slice(0, 35))}</span>`;
        }).join('');
        const isFinal = o.status === 'Completed' || o.status === 'Rejected';
        return `<tr>
          <td style="white-space:nowrap"><b>#${esc(o.id)}</b><br><small style="color:var(--mut)">${esc(o.t || '')}</small></td>
          <td><b>${esc(o.uname)}</b><br><small>${esc(o.umobile || '')}</small></td>
          <td><b>${esc(o.sname)}</b><br><small>${o.isApi ? '⚡ API' : '🛠️ Manual'}</small></td>
          <td style="max-width:290px"><div class="adm-data-grid">${dataPills || '-'}</div><button class="btn s dark" style="margin-top:4px" onclick="openOrderActionModal('${o.id}','view')">👁️ View</button></td>
          <td><b>${rupee(o.price)}</b></td>
          <td><span class="tag ${esc(o.status)}">${esc(o.status)}</span>${o.rejectReason ? `<br><small style="color:#dc2626">${esc(o.rejectReason)}</small>` : ''}</td>
          <td style="white-space:nowrap">
            ${!isFinal ? `
              <button class="btn s g" onclick="openOrderActionModal('${o.id}','complete')">📎 Success + File</button>
              <button class="btn s r" onclick="openOrderActionModal('${o.id}','reject')">✕ Reject</button>
            ` : `<small style="color:var(--mut)">${o.status === 'Completed' ? '✅ Done (No Refund)' : '↩ Refunded'}</small>`}
          </td>
        </tr>`;
      }).join('') || '<tr><td colspan="7" style="text-align:center;padding:18px">No orders</td></tr>'}
    </table></div>
  </div>`;
}

function openOrderActionModal(id, mode) {
  const sm = $('#searchModal');
  const o = (D.orders || []).find(x => x.id === id);
  if (!o || !sm) return;
  const rows = Object.entries(o.formData || {}).map(([k, v]) => {
    const isImg = typeof v === 'string' && v.startsWith('data:image');
    return `<div style="padding:6px 0;border-bottom:1px solid #e2e8f0"><b>${esc(k)}:</b> ${isImg ? `<br><img src="${v}" style="max-width:220px;border-radius:8px;margin-top:4px">` : esc(String(v))}</div>`;
  }).join('') || '<p>No form data</p>';

  sm.innerHTML = `
  <div class="overlay" onclick="if(event.target===this)$('#searchModal').innerHTML=''">
    <div class="modal-box" style="max-width:520px">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <h3>Order #${esc(o.id)} — ${esc(o.sname)}</h3>
        <button class="btn s dark" onclick="$('#searchModal').innerHTML=''">✕</button>
      </div>
      <div style="max-height:240px;overflow-y:auto;margin-bottom:12px">${rows}</div>
      ${mode === 'complete' ? `
        <label><b>📎 Upload Result File (Mandatory for Manual Orders) *</b></label>
        <input id="ord_res_file" type="file" accept=".jpg,.jpeg,.png,.pdf">
        <label>Remark / Note (Optional)</label>
        <input id="ord_res_note" placeholder="Document ready / verified">
        <button id="ord_cmp_btn" class="btn g" style="width:100%;margin-top:10px" onclick="saveOrderSuccessWithFile('${esc(o.id)}', ${o.isApi ? 'true' : 'false'})">✅ Upload File & Mark Completed (No Refund)</button>
      ` : mode === 'reject' ? `
        <label>Reject Reason (Customer ko dikhega + Wallet Refund)</label>
        <textarea id="ord_rej_reason" placeholder="Jaise: Photo clear nahi hai"></textarea>
        <button class="btn r" style="width:100%;margin-top:10px" onclick="saveOrderRejectReason('${esc(o.id)}')">✕ Reject Order & Refund Wallet</button>
      ` : `
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn s g" onclick="openOrderActionModal('${esc(o.id)}','complete')">📎 Success + File</button>
          <button class="btn s r" onclick="openOrderActionModal('${esc(o.id)}','reject')">✕ Reject</button>
        </div>
      `}
    </div>
  </div>`;
}

async function saveOrderSuccessWithFile(id, isApi) {
  const inp = $('#ord_res_file');
  const note = ($('#ord_res_note') && $('#ord_res_note').value || '').trim();
  if (!isApi && (!inp || !inp.files || !inp.files[0])) {
    return toast('Manual order complete karne ke liye file upload zaroori hai!');
  }
  const btn = $('#ord_cmp_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Uploading...'; }

  let fileData = '', fileName = '';
  if (inp && inp.files && inp.files[0]) {
    const f = inp.files[0];
    if (f.size > 10 * 1024 * 1024) {
      if (btn) { btn.disabled = false; btn.textContent = '✅ Upload File & Mark Completed (No Refund)'; }
      return toast('Result file 10 MB se chhoti honi chahiye');
    }
    fileName = f.name;
    fileData = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(''); fr.readAsDataURL(f); });
  }
  const result = await fetch('/api/orders/status', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: me && me.id, orderId: id, status: 'Completed', resultImage: fileData, resultFileName: fileName, adminNote: note })
  });
  const j = await result.json().catch(() => ({}));
  if (!result.ok || !j.ok) {
    if (btn) { btn.disabled = false; btn.textContent = '✅ Upload File & Mark Completed (No Refund)'; }
    return toast(j.error || 'Order complete nahi hua');
  }
  await syncRemote(false);
  if ($('#searchModal')) $('#searchModal').innerHTML = '';
  toast(`Order #${id} Completed! File customer ko bhej di gayi.`);
  render();
}

async function saveOrderRejectReason(id) {
  const reason = ($('#ord_rej_reason') && $('#ord_rej_reason').value || '').trim() || 'Rejected by Admin/Staff';
  const result = await fetch('/api/orders/status', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ actorId: me && me.id, orderId: id, status: 'Rejected', reason })
  });
  const j = await result.json().catch(() => ({}));
  if (!result.ok || !j.ok) return toast(j.error || 'Reject fail hua');
  await syncRemote(false);
  if ($('#searchModal')) $('#searchModal').innerHTML = '';
  toast(`Order #${id} Rejected & Refunded`);
  render();
}

function adminUsersTab() {
  const q = (adminUserSearch || '').toLowerCase().trim();
  const list = D.users.slice().reverse().filter(u => !q || String(u.name || '').toLowerCase().includes(q) || String(u.mobile || '').toLowerCase().includes(q) || String(u.u || '').toLowerCase().includes(q));
  return `
  <div class="sec-panel">
    <div class="sec-hdr api"><span>👥 Master User Records (${list.length})</span><input class="adm-search" placeholder="🔍 Search name/mobile..." value="${esc(adminUserSearch)}" oninput="adminUserSearch=this.value;render()"></div>
    <div class="tw"><table>
      <tr><th>ID</th><th>Name / Username</th><th>Mobile</th><th>Wallet</th><th>Total Recharged</th><th>Logins</th><th>Joined</th><th>Status</th><th>Action</th></tr>
      ${list.map(u => {
        const userRech = (D.pays || []).filter(p => p.uid === u.id && p.status === 'Completed').reduce((a, b) => a + Number(b.amt || 0), 0);
        return `<tr>
          <td>${esc(u.id)}</td>
          <td><b>${esc(u.name)}</b><br><small>${esc(u.u)} (${esc(u.role)})</small></td>
          <td>${esc(u.mobile || '-')}</td>
          <td><b>${rupee(u.wallet)}</b></td>
          <td style="color:#16a34a;font-weight:700">${rupee(userRech || u.totalRecharged || 0)}</td>
          <td><b>${Number(u.loginCount || 0)}</b>x<br><small>${esc(u.lastLoginAt || '-')}</small></td>
          <td><small>${esc(u.created || '-')}</small></td>
          <td><span class="tag ${u.locked ? 'OFF' : 'ON'}">${u.locked ? 'Blocked' : 'Active'}</span></td>
          <td><button class="btn s g" onclick="adminQuickAddWallet('${u.id}')">+₹ Add</button></td>
        </tr>`;
      }).join('')}
    </table></div>
  </div>`;
}

async function adminQuickAddWallet(uid) {
  const uLocal = D.users.find(x => x.id === uid);
  if (!uLocal) return;
  const raw = prompt(`${uLocal.name} ke wallet me kitne ₹ add karne hain?`, '100');
  if (!raw) return;
  const amt = Math.round(Number(raw));
  if (!amt || amt <= 0) return toast('Sahi amount dalein');
  uLocal.wallet = Number(uLocal.wallet || 0) + amt;
  if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
  D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-8), uid: uLocal.id, uname: uLocal.u, type: 'Credit', amt, reason: 'Admin Direct Add', t: now() });
  await syncRemote(true);
  toast(`₹${amt} added to ${uLocal.name}`);
  render();
}

function adminApiServicesTab() {
  const list = D.services.filter(s => !s.archived && s.isApi);
  return `<div class="card"><h3>⚡ API Services (${list.length})</h3><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Endpoint</th><th>Price</th><th>Status</th><th>Action</th></tr>
    ${list.map(s => `<tr><td>${s.id}</td><td><b>${esc(s.name)}</b></td><td><small>${esc(s.apiEndpoint || '')}</small></td><td>${rupee(s.price)}</td><td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'OFF'}</span></td><td><button class="btn s ${s.on!==false?'r':'g'}" onclick="adminToggleServiceOn('${s.id}')">${s.on!==false?'OFF':'ON'}</button></td></tr>`).join('')}
  </table></div></div>`;
}

function adminManualServicesTab() {
  const list = D.services.filter(s => !s.archived && !s.isApi);
  return `<div class="card"><h3>🛠️ Manual Services (${list.length})</h3><div class="tw"><table><tr><th>ID</th><th>Name</th><th>Price</th><th>Status</th><th>Action</th></tr>
    ${list.map(s => `<tr><td>${s.id}</td><td><b>${esc(s.name)}</b></td><td>${rupee(s.price)}</td><td><span class="tag ${s.on!==false?'ON':'OFF'}">${s.on!==false?'ON':'OFF'}</span></td><td><button class="btn s ${s.on!==false?'r':'g'}" onclick="adminToggleServiceOn('${s.id}')">${s.on!==false?'OFF':'ON'}</button></td></tr>`).join('')}
  </table></div></div>`;
}

async function adminToggleServiceOn(id) {
  const s = D.services.find(x => x.id === id);
  if (!s) return;
  s.on = s.on === false ? true : false;
  await syncRemote(true);
  render();
}

function adminWalletTab() {
  return `<div class="card"><h3>💳 Wallet Transactions (${D.walletTxns.length})</h3><div class="tw"><table><tr><th>Time</th><th>User</th><th>Type</th><th>Amount</th><th>Reason</th></tr>
    ${D.walletTxns.slice(0, 50).map(t => `<tr><td>${esc(t.t)}</td><td>${esc(t.uname || t.uid)}</td><td><b>${esc(t.type)}</b></td><td>${rupee(t.amt)}</td><td>${esc(t.reason)}</td></tr>`).join('')}
  </table></div></div>`;
}

function adminPaymentsTab() {
  return `<div class="card"><h3>💰 Payment Gateway History (${D.pays.length})</h3><div class="tw"><table><tr><th>ID</th><th>User</th><th>Amount</th><th>Method / Ref</th><th>Status</th><th>Time</th></tr>
    ${D.pays.map(p => `<tr><td>${esc(p.id)}</td><td>${esc(p.uname)}</td><td><b>${rupee(p.amt)}</b></td><td>${esc(p.method || 'Razorpay')} · ${esc(p.utr || '')}</td><td><span class="tag ${esc(p.status)}">${esc(p.status)}</span></td><td><small>${esc(p.t)}</small></td></tr>`).join('')}
  </table></div></div>`;
}

function adminWebSettingsTab() {
  const S = D.settings || {};
  return `<div class="card"><h3>⚙️ Portal Settings</h3>
    <div class="admin-grid-2">
      <div><label>Portal Name</label><input id="ws_title" value="${esc(S.title||'')}"></div>
      <div><label>Notice</label><input id="ws_notice" value="${esc(S.notice||'')}"></div>
      <div><label>Quizella API Key</label><input id="ws_qkey" type="password" value="${esc(S.quizellaApiKey||'')}"></div>
      <div><label>Telegram Bot Token</label><input id="ws_tgtoken" type="password" value="${esc(S.tgBotToken||'')}"></div>
      <div><label>Telegram Chat ID</label><input id="ws_tgchat" value="${esc(S.tgChatId||'')}"></div>
    </div>
    <button class="btn g" style="margin-top:10px" onclick="adminSaveWebSettings()">💾 Save Settings</button>
  </div>`;
}

async function adminSaveWebSettings() {
  D.settings.title = ($('#ws_title').value || '').trim() || 'FAST PRINT PORTAL';
  D.settings.notice = ($('#ws_notice').value || '').trim();
  const qk = ($('#ws_qkey').value || '').trim();
  if (qk) D.settings.quizellaApiKey = qk;
  const tkt = ($('#ws_tgtoken').value || '').trim();
  const tgc = ($('#ws_tgchat').value || '').trim();
  if (tkt) D.settings.tgBotToken = tkt;
  if (tgc) D.settings.tgChatId = tgc;
  await syncRemote(true);
  toast('Settings saved!');
  render();
}

function adminBackupTab() {
  return `<div class="card"><h3>🛡️ Activity Logs (${D.logs.length})</h3><div class="tw"><table><tr><th>Time</th><th>Actor</th><th>Action</th><th>Detail</th></tr>
    ${D.logs.slice(0, 50).map(l => `<tr><td>${esc(l.t)}</td><td>${esc(l.by)}</td><td>${esc(l.action)}</td><td>${esc(l.detail)}</td></tr>`).join('')}
  </table></div></div>`;
}

// --- RESTORED CUSTOMER DASHBOARD WITH TOP VIP BANNER, HUB TILES, PROMO SIDE & BRIGHT-BLUE 3D CARDS ---
function dashView() {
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
      <button class="vip-btn" type="button">Open VIP Desk →</button>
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
                <button class="btn-apply-green" type="button">Apply →</button>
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
                <button class="btn-apply-col" type="button">Apply →</button>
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

function serviceDetailView() {
  const s = selectedService;
  if (!s) return '<div class="card">Service nahi mili</div>';
  const fp = finalPrice(s);
  const low = me.role !== 'admin' && Number(me.wallet || 0) < fp;
  return `
  <div class="card">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <h3>${esc(s.name)} — ${rupee(fp)}</h3>
      <button class="btn s dark" onclick="view='dash';render()">← Back</button>
    </div>
    ${(s.fields || []).map((f, i) => `
      <div style="margin-bottom:10px"><label>${esc(f.label)} ${f.req ? '*' : ''}</label>
      ${f.type === 'dropdown'
        ? `<select id="sf_${i}">${(f.opts || '').split(',').map(o => `<option value="${esc(o.trim().startsWith('--')?'':o.trim())}">${esc(o.trim())}</option>`).join('')}</select>`
        : f.type === 'file'
          ? `<input id="sf_${i}" type="file" accept=".jpg,.jpeg,.png,.pdf">`
          : `<input id="sf_${i}" type="${f.type || 'text'}" placeholder="${esc(f.placeholder || '')}">`}
      </div>`).join('')}
    <button id="sd_submit_btn" class="btn g" style="width:100%" onclick="submitOrder('${s.id}')" ${(low || isSubmitting) ? 'disabled' : ''}>${isSubmitting ? '<span class="pp-spinner"></span>Submitting...' : (s.isApi ? '⚡ Run API' : '✈ Submit Order')}</button>
  </div>`;
}

async function submitOrder(id) {
  if (isSubmitting) return;
  const s = D.services.find(x => x.id === id);
  if (!s) return;
  const formData = {}, apiPayload = {};
  for (let i = 0; i < (s.fields || []).length; i++) {
    const f = s.fields[i], el = $('#sf_' + i);
    if (!el) continue;
    const isFile = f.type === 'file';
    const rawVal = isFile ? (el.files && el.files[0] ? el.files[0].name : '') : String(el.value || '').trim();
    if (f.req && !rawVal) return toast(`${f.label} zaroori hai.`);
    let val = rawVal;
    if (isFile && el.files && el.files[0]) {
      val = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.onerror = () => r(el.files[0].name); fr.readAsDataURL(el.files[0]); });
    }
    formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }

  isSubmitting = true;
  const btn = $('#sd_submit_btn');
  if (btn) { btn.disabled = true; btn.innerHTML = '<span class="pp-spinner"></span>Submitting...'; }
  try {
    const requestKey = `${me.id}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const res = await fetchWithTimeout('/api/orders/submit', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ uid: me.id, sid: s.id, serviceId: s.id, serviceName: s.name, service: s, requestKey, formData, apiPayload, customer: { id: me.id, name: me.name || me.username || '', mobile: me.mobile || '' }, price: finalPrice(s), submittedAt: new Date().toISOString(), source: 'customer-portal' })
    }, 15000);
    const created = await res.json().catch(() => ({}));
    if (!res.ok || !created.ok || !created.order) {
      if (String(created.error || '').toLowerCase().includes('service unavailable')) {
        // Force refresh, re-seed, force service ON, push to server, then retry submit
        await syncRemote(false);
        ensureSeedServices();
        const targetSvc = (D.services || []).find(x => x && x.id === s.id);
        if (targetSvc) { targetSvc.on = true; targetSvc.archived = false; }
        await syncRemote(true);
        const retryKey = requestKey + '-r1';
        const retryRes = await fetchWithTimeout('/api/orders/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ uid: me.id, sid: s.id, serviceId: s.id, serviceName: s.name, service: s, requestKey: retryKey, formData, apiPayload, customer: { id: me.id, name: me.name || me.username || '', mobile: me.mobile || '' }, price: finalPrice(s), submittedAt: new Date().toISOString(), source: 'customer-portal' })
        }, 20000);
        const retryCreated = await retryRes.json().catch(() => ({}));
        if (retryRes.ok && retryCreated.ok && retryCreated.order) {
          created.ok = true;
          created.order = retryCreated.order;
          created.wallet = retryCreated.wallet;
        } else {
          return toast((retryCreated.error || 'Service unavailable') + ' (Server pe ' + s.id + ' sync nahi hua — Admin Panel > Manual Services me ek baar OFF/ON karein ya server.js update karein)');
        }
      } else {
        return toast(created.error || 'Order submit fail hua.');
      }
    }
    me.wallet = Number(created.wallet ?? me.wallet);
    if (s.isApi && s.apiEndpoint) {
      const apiRes = await fetchWithTimeout('/api/quizella-proxy', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: s.apiEndpoint, payload: apiPayload, orderId: created.order.id })
      }, 30000);
      const apiJson = await apiRes.json().catch(() => ({ ok: false }));
      await fetch('/api/orders/api-result', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: created.order.id, ok: apiRes.ok && apiJson.ok, result: apiJson.data, error: apiJson.error })
      });
    }
    await syncRemote(false);
    view = 'orders';
    render();
    toast(`Order #${created.order.id} submit ho gaya!`);
  } catch (e) {
    toast('Order submit error: ' + (e.message || 'Network timeout'));
  } finally {
    isSubmitting = false;
    if (btn && $('#sd_submit_btn')) { btn.disabled = false; btn.textContent = s.isApi ? '⚡ Run API' : '✈ Submit Order'; }
  }
}

function walletView() {
  return `<div class="card"><h3>Wallet Balance: ${rupee(me.wallet)}</h3><label>Add Amount (₹)</label><input id="rzp_amt" type="number" min="1" placeholder="100"><button class="btn g" style="margin-top:8px" onclick="startRazorpayPayment()">💳 Add Money</button></div>`;
}

async function startRazorpayPayment() {
  const amt = Math.round(Number($('#rzp_amt').value || 0));
  if (amt < 1) return toast('Sahi amount dalein');
  if (typeof Razorpay === 'undefined') return toast('Razorpay load nahi hua');
  const res = await fetch('/api/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: amt, uid: me.id }) });
  const order = await res.json().catch(() => ({}));
  if (!res.ok || !order.orderId) return toast(order.error || 'Order create fail');
  new Razorpay({
    key: order.keyId, amount: order.amount, currency: 'INR', name: D.settings.title || 'FAST PRINT PORTAL', order_id: order.orderId,
    handler: async resp => {
      const vr = await fetch('/api/verify-payment', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...resp, uid: me.id, amount: amt }) });
      const vj = await vr.json().catch(() => ({}));
      if (vr.ok && vj.ok) { me.wallet = Number(vj.wallet); await syncRemote(false); toast(`₹${amt} added!`); render(); }
      else toast(vj.error || 'Verify fail');
    }
  }).open();
}

function ordersTable(list) {
  return list.length ? `<div class="tw"><table><tr><th>ID</th><th>Service</th><th>Price</th><th>Status</th><th>Result / File</th></tr>${list.map(o => `<tr>
    <td><b>#${esc(o.id)}</b></td><td>${esc(o.sname)}</td><td>${rupee(o.price)}</td><td><span class="tag ${esc(o.status)}">${esc(o.status)}</span></td>
    <td>${o.status === 'Rejected' ? `<span style="color:#dc2626">${esc(o.rejectReason || 'Rejected')}</span>` : (o.resultImage ? `<a href="${o.resultImage}" download="${esc(o.resultFileName || o.id + '.png')}" class="btn s g">⬇ Download File</a>` : esc(o.adminNote || '-'))}</td>
  </tr>`).join('')}</table></div>` : '<p style="padding:14px;color:var(--mut)">No orders</p>';
}

window.addEventListener('DOMContentLoaded', init);
