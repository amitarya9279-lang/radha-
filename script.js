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
    welcomeMsg: 'Sabhi Instant API aur Manual services LIVE hain. Reject hone par paisa wallet me auto-refund hota hai.'
  }
};

let me = null, view = 'dash', activeTab = 'in', activeHub = 'all', hubOpen = true, rzpReady = false, quizellaReady = false;
let secretModal = false, selectedService = null, adminTab = 'dashboard', orderFilter = 'All', lastSubmitMsg = '', lastSubmitErr = '', isSubmitting = false;
let cap = {};
const newCap = () => { cap = { a: 1 + Math.floor(Math.random() * 9), b: 1 + Math.floor(Math.random() * 9) }; };
newCap();
const now = () => new Date().toLocaleString('en-IN');
const rupee = n => '₹' + Number(n || 0).toFixed(2);
const toast = m => { const t = $('#toast'); if (!t) return; t.textContent = m; t.style.display = 'block'; clearTimeout(window.__tt); window.__tt = setTimeout(() => t.style.display = 'none', 3200); };
const finalPrice = s => Math.max(0, Number(s.price || 0) - Number(s.discount || 0));
const nextId = (prefix, pad = 4) => { const n = (D.seq[prefix] || 1); D.seq[prefix] = n + 1; return prefix + String(n).padStart(pad, '0'); };

function persistMeSession(userObj) {
  me = userObj;
  userObj.lastSeen = Date.now();
  userObj.isOnline = true;
  try {
    sessionStorage.setItem('pp_me', me.id);
    localStorage.setItem('pp_me', me.id);
    localStorage.setItem('pp_me_persist', me.id);
  } catch (e) {}
}

function clearMeSession() {
  me = null;
  try {
    sessionStorage.removeItem('pp_me');
    localStorage.removeItem('pp_me');
    localStorage.removeItem('pp_me_persist');
  } catch (e) {}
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
  if (!D.logs) D.logs = [];
  if (!D.seq) D.seq = { CUS: 1, STF: 1, SRV: 1, ORD: 1, PAY: 1, TKT: 1, PTC: 1 };
  ensureSeedServices();

  const savedId = sessionStorage.getItem('pp_me') || localStorage.getItem('pp_me') || localStorage.getItem('pp_me_persist');
  const targetId = (me && me.id) || savedId;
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
        // Conflict hone par server se latest rev + users/orders merge karke retry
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
    :root { color-scheme: light; --fp-blue:#0968df; --fp-navy:#082b67; --fp-bg:#f2f7ff; --fp-line:#c8d9f2; }
    html, body { background:#f2f7ff !important; color:#10244a !important; }
    body { font-family:Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif; }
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
    .api-card-v2,.manual-card-v2 { min-height:116px !important; padding:12px !important; background:linear-gradient(150deg,#fff,#edf4ff) !important; border:1.5px solid #bfd3f0 !important; border-radius:15px !important; box-shadow:0 5px 12px #0b3e7718, inset 0 1px 0 #fff !important; transition:transform .18s ease,box-shadow .18s ease !important; }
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
    .tw td { color:#172b4d !important; border-color:#d9e5f5 !important; }
    .card,.modal-box { background:#fff !important; border-color:#d4e1f2 !important; color:#172b4d !important; }
    @media (max-width:900px) { .api-grid-v2,.manual-grid-v2 { grid-template-columns:repeat(auto-fill,minmax(145px,1fr)) !important; } .svc-ico-v2 { width:48px !important;height:48px !important;min-width:48px !important; } }
  `;
  document.head.appendChild(style);
}

// Background sync only (no forced render while typing or on login page)
function startSafeBackgroundPoll() {
  if (window.__ppSafePoll) clearInterval(window.__ppSafePoll);
  window.__ppSafePoll = setInterval(async () => {
    if (!me || isSubmitting) return;
    await syncRemote(false);
    // Sirf admin orders/users view me aur jab koi input focused na ho tabhi refresh karein
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (me && (me.role === 'admin' || me.role === 'staff' || me.role === 'distributor') && !isSubmitting && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
      render();
    }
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
  const sid = sessionStorage.getItem('pp_me') || localStorage.getItem('pp_me') || localStorage.getItem('pp_me_persist');
  if (sid) me = D.users.find(u => u.id === sid) || null;
  render();
  await syncRemote(false);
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
          <div class="login-warn-v4">⚠️ Zaroori Soochna: Reject hone par paisa wallet me auto-refund hota hai.</div>
          <div class="login-tabs-v4">
            <button class="${activeTab === 'in' ? 'on' : ''}" onclick="activeTab='in';render()">+ Login</button>
            <button class="${activeTab === 'up' ? 'on' : ''}" onclick="activeTab='up';render()">+ Naya Account</button>
          </div>
          ${activeTab === 'in' ? `
            <label>Mobile / Username</label>
            <input id="u_name" placeholder="9279871975">
            <label>Password</label>
            <input id="u_pass" type="password" placeholder="••••••••" onkeydown="if(event.key==='Enter')custLogin()">
            <button class="login-submit-v4" onclick="custLogin()">➔ Login Karein</button>
          ` : `
            <label>Full Name</label><input id="reg_n" placeholder="Poora Naam">
            <label>Mobile</label><input id="reg_m" placeholder="10-digit mobile">
            <label>Username</label><input id="reg_u" placeholder="Username">
            <label>Password (min 8)</label><input id="reg_p" type="password" placeholder="Password">
            <button id="reg_submit_btn" class="login-submit-v4" style="background:linear-gradient(135deg,#16a34a,#15803d)" onclick="custReg()">+ Naya Account Banayein</button>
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
  return `<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}"><div class="modal-box" style="max-width:400px"><h3 style="text-align:center;margin-bottom:10px">🔐 Master Terminal</h3><label>PANEL TYPE</label><select id="sec_role"><option value="auto">Auto (Admin / Staff)</option><option value="admin">Admin Login</option><option value="staff">Staff Login</option></select><label>USERNAME</label><input id="sec_u" value="admin"><label>PASSWORD</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()"><button class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Login</button></div></div>`;
}

async function custLogin() {
  const u = ($('#u_name').value || '').trim();
  const raw = ($('#u_pass').value || '');
  if (!u || !raw) return toast('Username/Mobile aur Password dalein');
  const h = await hash(raw);

  await syncRemote(false);
  const user = D.users.find(x => x.role === 'customer' && (x.u === u || x.mobile === u) && x.hash === h);
  if (!user) return toast('Galat login details');
  if (user.locked) return toast('Aapka account block hai. Admin se sampark karein.');

  persistMeSession(user);
  view = 'dash';
  render();
  syncRemote(true);
}

async function custReg() {
  const n = ($('#reg_n').value || '').trim();
  const m = ($('#reg_m').value || '').trim();
  const u = ($('#reg_u').value || '').trim();
  const p = ($('#reg_p').value || '');
  if (!n || !m || !u || p.length < 8) return toast('Sabhi field sahi se bharein (min 8 char password)');

  const btn = $('#reg_submit_btn');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Creating...'; }

  await syncRemote(false);
  if (D.users.some(x => x.u === u || (m && x.mobile === m))) {
    if (btn) { btn.disabled = false; btn.textContent = '+ Naya Account Banayein'; }
    return toast('Yeh Username ya Mobile pehle se registered hai');
  }
  const nc = {
    id: nextId('CUS', 4), u, name: n, mobile: m, role: 'customer',
    hash: await hash(p), wallet: 0, created: now(), isOnline: false, lastSeen: Date.now()
  };
  D.users.push(nc);
  const ok = await syncRemote(true);
  if (!ok) {
    if (btn) { btn.disabled = false; btn.textContent = '+ Naya Account Banayein'; }
    return toast('Server save fail hua — dubara try karein');
  }

  sendTgAlert(`🆕 <b>New Customer Registered</b>\nID: ${nc.id}\nName: ${nc.name}\nUser: ${nc.u}\nMobile: ${nc.mobile}\nWallet: ₹0.00\nTime: ${nc.created}`);
  activeTab = 'in';
  toast('Account ban gaya! Ab Login karein');
  render();
}

async function secretLogin() {
  const u = ($('#sec_u').value || '').trim();
  const rawPass = $('#sec_p').value || '';
  const roleSel = ($('#sec_role') && $('#sec_role').value) || 'auto';
  const h = await hash(rawPass);
  let user = D.users.find(x => (x.role === 'admin' || x.role === 'staff') && x.u === u && x.hash === h);
  if (!user) {
    await syncRemote(false);
    user = D.users.find(x => (x.role === 'admin' || x.role === 'staff') && x.u === u && x.hash === h);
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
  syncRemote(true);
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
      <div class="pp-brand-txt"><b>${esc(S.title || 'Print Portal')} ${isAdmin ? '• ADMIN' : (me.role === 'staff' ? '• STAFF' : '')}</b><small>${esc(S.sub || 'All Services • One Platform')}</small></div>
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
      <button class="sb-dash" onclick="view='dash';activeHub='all';render()">${isAdmin ? '🎛️ Admin Panel' : (me.role === 'staff' ? '🧑‍💼 Staff Panel' : '⊞ Dashboard')}</button>
      ${isCust ? `
        <div class="sb-wal-card" onclick="view='wallet';render()">
          <div><small>Balance</small><b>${rupee(me.wallet)}</b></div>
          <span class="sb-wal-add">+ Add</span>
        </div>
      ` : ''}

      ${(isAdmin || me.role === 'staff') ? `
        <div class="sb-hdr">${isAdmin ? 'ADMIN CONTROL' : 'STAFF DESK'}</div>
        <a class="side-menu-link ${view==='dash'&&adminTab==='orders'?'on':''}" onclick="view='dash';adminTab='orders';render()">📦 Orders Queue (${D.orders.filter(o=>o.status==='Pending').length})</a>
        ${isAdmin ? `
          <a class="side-menu-link ${view==='dash'&&adminTab==='api_svc'?'on':''}" onclick="view='dash';adminTab='api_svc';render()">⚡ Add API & Manual Service</a>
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
  if ((me.role === 'admin' || me.role === 'staff') && view === 'dash') return adminPanelView();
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
    ['api_svc', `2. API Services (${apiServices.length})`],
    ['manual_svc', `3. Manual Services (${manualServices.length})`],
    ['orders', `4. Orders (${orders.length})`],
    ['users', `5. Users (${users.length})`],
    ['wallet', '6. Wallet'],
    ['payments', `7. Payments (${pays.filter(p=>p.status==='Pending').length})`],
    ['complaints', `8. Complaints (${complaints.filter(c=>c.status==='Open').length})`],
    ['web_settings', '9. Website Settings'],
    ['admin_settings', '10. Admin Settings'],
    ['reports', '11. Reports'],
    ['backup', '12. Backup & Logs']
  ];

  return `
  <div class="admin-notif-bar">
    <span>🔔 User Notifications Queue: <b>${unreadNotifs}</b> unread · API Status: <b>${quizellaReady ? 'ONLINE' : 'ENV CHECK'}</b></span>
    <span style="display:flex;gap:6px;flex-wrap:wrap">
      <button class="btn s g" onclick="adminTestTelegram()">✈ Test Telegram Alert</button>
      <button class="btn s" onclick="adminSendNotification()">✉ Send User Notification</button>
    </span>
  </div>

  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">👥</div><div><small>Total Users</small><b>${users.length}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Total Orders</small><b>${orders.length}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">💰</div><div><small>Revenue</small><b>${rupee(totalRev)}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending Orders</small><b>${pendingOrds.length}</b></div></div>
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
  const list = (D.orders || []).filter(o => orderFilter === 'All' || o.status === orderFilter);
  return `
  <div class="sec-panel">
    <div class="sec-hdr orders"><span>📦 Orders Management (${list.length})</span></div>
    <div style="padding:10px;display:flex;gap:6px;flex-wrap:wrap">
      ${filters.map(f => `<button class="admin-tab-btn ${orderFilter===f?'on':''}" onclick="orderFilter='${f}';render()">${f}</button>`).join('')}
    </div>
    <div class="tw"><table>
      <tr><th>ID</th><th>User</th><th>Service</th><th>Customer Data</th><th>Price</th><th>Status</th><th>Note / Proof</th><th>Action</th></tr>
      ${list.map(o => {
        const fd = o.formData || {};
        const pairs = Object.entries(fd).filter(([k,v]) => typeof v === 'string' && !v.startsWith('data:')).slice(0,2);
        const summary = pairs.map(([k,v]) => `${k}: ${v}`).join(' · ') || o.id;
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
    return `<div style="padding:6px 0;border-bottom:1px solid var(--border)"><b>${esc(k)}:</b> ${isImg ? `<br><img src="${v}" style="max-width:180px;border-radius:8px;margin-top:4px">` : `<span>${esc(String(v))}</span>`}</div>`;
  }).join('') || '<p>No form data</p>';

  sm.innerHTML = `
  <div class="overlay" onclick="if(event.target===this){activeOrderModalId=null;$('#searchModal').innerHTML=''}">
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
      ` : mode === 'reject' ? `
        <label>Reject Reason (Customer ko dikhega + Auto Refund)</label>
        <textarea id="ord_rej_reason" placeholder="Jaise: Photo clear nahi hai ya Application No galat hai"></textarea>
        <button class="btn r" style="width:100%;margin-top:10px" onclick="saveOrderRejectReason('${esc(o.id)}')">✕ Reject Order & Refund Wallet</button>
      ` : `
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
  pushUserNotification(o.uid, `Order #${id} Completed`, `Aapka order #${id} (${o.sname}) complete ho gaya hai.${fileData ? ' File attach kar di gayi hai.' : ''}`, 'success');
  recordAuditLog('Order Complete', `#${id} ${fileName || ''}`);
  sendTgAlert(`✅ <b>Order #${id} Completed</b>\nService: ${o.sname}\nUser: ${o.uname}${fileName ? '\nFile: ' + fileName : ''}`);
  await syncRemote(true);
  $('#searchModal').innerHTML = '';
  toast(`Order #${id} Completed`);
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
  pushUserNotification(o.uid, `Order #${id} Rejected`, `Reason: ${reason} — ₹${o.price} wallet me refund ho gaya.`, 'error');
  recordAuditLog('Order Reject', `#${id}: ${reason}`);
  sendTgAlert(`❌ <b>Order #${id} Rejected & Refunded</b>\nService: ${o.sname}\nUser: ${o.uname}\nReason: ${reason}`);
  await syncRemote(true);
  $('#searchModal').innerHTML = '';
  toast(`Order #${id} Rejected & Refunded`);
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
  pushUserNotification(o.uid, `Order #${id} ${status}`, `Aapke order #${id} (${o.sname}) ka status ${status} ho gaya hai.`, status === 'Completed' ? 'success' : 'info');
  recordAuditLog('Order Status', `#${id} -> ${status}`);
  await syncRemote(true);
  toast(`Order #${id} → ${status}`);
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
  recordAuditLog('Create Staff', `${stf.id} (${u})`);
  await syncRemote(true);
  toast(`Staff ID created: ${u}`);
  render();
}

async function adminResetUserPass(uid) {
  const u = D.users.find(x => x.id === uid);
  if (!u) return;
  const np = prompt(`${u.name} (${u.u}) ke liye naya password dalein (min 8 chars):`);
  if (!np || np.length < 8) return toast('Min 8 character password dalein');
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
  <div class="sec-panel"><div class="sec-hdr api"><span>👥 Customers & Staff Details (${D.users.length})</span></div><div class="tw"><table>
    <tr><th>ID</th><th>Name</th><th>Username</th><th>Mobile</th><th>Role</th><th>Wallet</th><th>Online</th><th>Created</th><th>Status</th><th>Action</th></tr>
    ${D.users.slice().reverse().map(u => {
      const online = u.isOnline && (Date.now() - Number(u.lastSeen || 0) < 120000);
      return `<tr>
        <td>${esc(u.id)}</td><td><b>${esc(u.name)}</b></td><td>${esc(u.u)}</td><td>${esc(u.mobile||'-')}</td><td>${esc(u.role)}</td>
        <td><b>${rupee(u.wallet)}</b></td>
        <td><span class="tag ${online?'ON':'OFF'}">${online?'🟢 Online':'⚪ Offline'}</span></td>
        <td><small>${esc(u.created||'-')}</small></td>
        <td><span class="tag ${u.locked?'OFF':'ON'}">${u.locked?'Blocked':'Active'}</span></td>
        <td style="white-space:nowrap">
          <button class="btn s g" onclick="adminQuickAddWallet('${u.id}')">+₹ Add</button>
          <button class="btn s o" onclick="adminResetUserPass('${u.id}')">🔑 Reset Pass</button>
          <button class="btn s ${u.locked?'g':'r'}" onclick="adminToggleUserLock('${u.id}')">${u.locked?'Unblock':'Block'}</button>
        </td>
      </tr>`;
    }).join('')}
  </table></div></div>`;
}

async function adminToggleUserLock(uid) {
  await syncRemote(false);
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
  await syncRemote(false);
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
  await syncRemote(false);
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
  await syncRemote(false);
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
      <div style="grid-column:1/-1"><label>Welcome Popup Message</label><textarea id="ws_wel_msg" rows="2">${esc(S.welcomeMsg||'Sabhi Instant API aur Manual services LIVE hain. Reject hone par paisa wallet me auto-refund hota hai.')}</textarea></div>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn g" onclick="adminSaveWebSettings()">💾 Save Website Settings</button>
      <button class="btn" onclick="adminTestTelegram()">✈ Test Telegram Alert</button>
    </div>
  </div>`;
}

async function adminSaveWebSettings() {
  await syncRemote(false);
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
      <div><label>New Password (min 8)</label><input id="as_pass" type="password" placeholder="Leave blank to keep current"></div>
    </div>
    <button class="btn g" style="margin-top:10px" onclick="adminSaveAdminAccount()">💾 Update Admin Profile</button>
  </div>`;
}

async function adminSaveAdminAccount() {
  await syncRemote(false);
  const u = D.users.find(x => x.id === me.id);
  if (!u) return;
  u.name = ($('#as_name').value || '').trim() || u.name;
  const np = ($('#as_pass').value || '').trim();
  if (np) {
    if (np.length < 8) return toast('Password min 8 chars hona chahiye');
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
  await syncRemote(false);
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
          <small>${esc(vipSvc.desc || 'Sabse premium service — Reject par poora paisa turant wallet me wapas.')}</small>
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
          <button id="sd_submit_btn" class="sd-submit-cell" onclick="submitOrder('${s.id}')" ${(low||isSubmitting)?'disabled':''}>${isSubmitting ? '⏳ Processing...' : (s.isApi?'⚡ Generate / Run API':'✈ Submit Order')}</button>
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
        <ul class="sd-list"><li>✅ Instant processing & auto-refund on failure</li><li>✅ 1-click download from Recent Downloads</li></ul>
        <div class="sd-sec-title">⚙ How It Works:</div>
        <ol class="sd-steps">${(s.instructions||['Details bharein aur submit karein.']).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
        <div class="sd-warn-box">⚠️ Sahi details fill karein; fail hone par paisa wallet me auto-refund hoga.</div>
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
  lastSubmitMsg = '';
  lastSubmitErr = '';
  const btn = $('#sd_submit_btn');
  if (btn) { btn.disabled = true; btn.textContent = '⏳ Processing...'; }
  const smProc = $('#searchModal');
  if (smProc) {
    smProc.innerHTML = `
    <div class="overlay">
      <div class="modal-box" style="max-width:400px;text-align:center">
        <div style="font-size:38px;margin-bottom:8px">⏳</div>
        <h3>Processing Request...</h3>
        <p style="font-size:13px;color:var(--mut);margin-top:6px">Kripya rukें, request submit ho rahi hai.</p>
      </div>
    </div>`;
  }
  const closeProc = () => { const m = $('#searchModal'); if (m) m.innerHTML = ''; };
  if (!me) { closeProc(); isSubmitting = false; return toast('Pehle login karein'); }
  const s = D.services.find(x => x.id === id);
  if (!s || s.archived) {
    closeProc();
    lastSubmitErr = 'Service unavailable hai.';
    render();
    isSubmitting = false;
    return toast(lastSubmitErr);
  }
  if (s.on === false) {
    closeProc();
    lastSubmitErr = 'Yeh service abhi Admin ne OFF ki hui hai.';
    render();
    isSubmitting = false;
    return toast(lastSubmitErr);
  }

  // Strict server-synced wallet check (blocks zero balance orders)
  await syncRemote(false);
  const fp = finalPrice(s);
  const userObjCheck = D.users.find(u => u.id === me.id) || me;
  const bal = Number(userObjCheck.wallet || 0);
  if (me.role !== 'admin' && (bal <= 0 || bal < fp)) {
    closeProc();
    isSubmitting = false;
    lastSubmitErr = `Insufficient Wallet Balance (${rupee(bal)}). Minimum ${rupee(fp)} chahiye. Pehle Add Money karein.`;
    render();
    return toast('Balance kam hai — zero balance par order allowed nahi');
  }

  const formData = {}, apiPayload = {};
  const fields = s.fields || [];
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    const el = $('#sf_' + i);
    if (!el) continue;
    const isFile = f.type === 'file';
    const rawVal = isFile ? (el.files && el.files[0] ? el.files[0].name : '') : String(el.value || '').trim();
    if (f.req && !rawVal) {
      lastSubmitErr = `${f.label} zaroori hai.`;
      closeProc();
      isSubmitting = false;
      render();
      return toast(lastSubmitErr);
    }
    let val = rawVal;
    if (isFile && el.files && el.files[0]) {
      const fileObj = el.files[0];
      if (fileObj.size > 350 * 1024) {
        val = `[File: ${fileObj.name} (${Math.round(fileObj.size/1024)}KB)]`;
      } else {
        val = await new Promise(r => {
          const fr = new FileReader();
          fr.onload = () => r(fr.result);
          fr.onerror = () => r(fileObj.name);
          fr.readAsDataURL(fileObj);
        });
      }
    }
    formData[f.label] = val;
    if (val) apiPayload[f.param || f.label] = val;
  }

  const userObj = D.users.find(u => u.id === me.id) || me;
  userObj.wallet = Math.max(0, Number(userObj.wallet || 0) - fp);
  me.wallet = userObj.wallet;

  const ordId = nextId('ORD', 6);
  const newOrder = {
    id: ordId, sid: s.id, sname: s.name, uid: me.id, uname: me.u,
    price: fp, formData, apiPayload, isApi: !!s.isApi,
    status: s.isApi ? 'Processing' : 'Pending',
    errorMsg: '', t: now()
  };

  if (!Array.isArray(D.walletTxns)) D.walletTxns = [];
  D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: me.id, uname: me.u, type: 'Debit', amt: fp, reason: `Order #${ordId} (${s.name})`, t: now() });

  if (s.isApi && s.apiEndpoint) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 25000);
      const res = await fetch('/api/quizella-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ endpoint: s.apiEndpoint, payload: apiPayload, orderId: ordId }),
        signal: controller.signal
      });
      clearTimeout(timer);
      const aj = await res.json().catch(() => ({ ok: false, error: 'Invalid API response' }));
      if (res.ok && aj && aj.ok) {
        newOrder.status = 'Completed';
        newOrder.apiResult = aj.data;
        lastSubmitMsg = `Order #${ordId} API se Completed ho gaya.`;
        pushUserNotification(me.id, 'Order Completed', `Aapka order #${ordId} (${s.name}) complete ho gaya hai.`, 'success');
      } else {
        userObj.wallet = Number(userObj.wallet || 0) + fp;
        me.wallet = userObj.wallet;
        newOrder.status = 'Rejected';
        newOrder.errorMsg = (aj && (aj.error || aj.message)) || 'API failed (auto-refunded)';
        lastSubmitErr = `API Error: ${newOrder.errorMsg} — ₹${fp} wallet me auto-refund ho gaya.`;
        D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: me.id, uname: me.u, type: 'Refund', amt: fp, reason: `Auto-refund #${ordId}`, t: now() });
        pushUserNotification(me.id, 'API Error / Auto-Refund', `Order #${ordId} fail hua (${newOrder.errorMsg}). ₹${fp} refund kiya gaya.`, 'error');
      }
    } catch (e) {
      userObj.wallet = Number(userObj.wallet || 0) + fp;
      me.wallet = userObj.wallet;
      newOrder.status = 'Rejected';
      newOrder.errorMsg = (e && e.name === 'AbortError') ? 'API timeout' : (e && e.message) || 'Network error';
      lastSubmitErr = `API Error: ${newOrder.errorMsg} — ₹${fp} wallet me auto-refund ho gaya.`;
      D.walletTxns.unshift({ id: 'TXN' + Date.now().toString().slice(-6), uid: me.id, uname: me.u, type: 'Refund', amt: fp, reason: `Auto-refund #${ordId}`, t: now() });
      pushUserNotification(me.id, 'API Error / Auto-Refund', `Order #${ordId} fail hua (${newOrder.errorMsg}). ₹${fp} refund kiya gaya.`, 'error');
    }
  } else {
    newOrder.status = 'Pending';
    lastSubmitMsg = `Order #${ordId} submit ho gaya (Pending).`;
    pushUserNotification(me.id, 'Order Submitted', `Aapka order #${ordId} (${s.name}) Pending queue me hai.`, 'info');
  }

  D.orders.unshift(newOrder);
  recordAuditLog('Order Submit', `#${ordId} ${s.name} -> ${newOrder.status}`);
  sendTgAlert(`🆕 <b>New Order #${ordId}</b>\nUser: ${me.name} (${me.u})\nMobile: ${me.mobile || '-'}\nService: ${s.name}\nAmount: ₹${fp}\nStatus: ${newOrder.status}`);
  try { localStorage.setItem('pp_local_backup', JSON.stringify({ t: Date.now(), data: D })); } catch (e) {}

  await syncRemote(true);
  closeProc();
  toast(lastSubmitErr || lastSubmitMsg);
  isSubmitting = false;
  view = 'orders';
  render();

  if (s.isApi) {
    const resObj = newOrder.apiResult;
    const prettyJson = resObj ? esc(JSON.stringify(resObj, null, 2).slice(0, 2400)) : esc(newOrder.errorMsg || 'No response');
    const smDone = $('#searchModal');
    if (smDone) {
      smDone.innerHTML = `
      <div class="overlay" onclick="if(event.target===this)$('#searchModal').innerHTML=''">
        <div class="modal-box" style="max-width:560px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h3>${newOrder.status==='Completed'?'✅ API Response':'❌ API Error / Refunded'} — #${esc(ordId)}</h3>
            <button class="btn s dark" onclick="$('#searchModal').innerHTML=''">✕</button>
          </div>
          <pre class="json-box" style="max-height:320px;overflow:auto">${prettyJson}</pre>
          <button class="btn g" style="width:100%;margin-top:10px" onclick="$('#searchModal').innerHTML=''">OK</button>
        </div>
      </div>`;
    }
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


/* ============================================================
   DATAWORK PRO / FAST PRINT PORTAL — ADDITIVE ADMIN SUITE
   Existing server.js API Gateway and Razorpay routes are not changed.
   ============================================================ */
(function installAdminSuite() {
  const baseAdminPanelView = adminPanelView;
  const adminSuiteTabs = [
    ['dashboard', 'Dashboard'],
    ['users', 'Users & Accounts'],
    ['orders', 'Orders'],
    ['complaints', 'Complaints'],
    ['wallet', 'Wallet & Ledger'],
    ['payments', 'Payment Requests'],
    ['api_svc', 'API Services'],
    ['manual_svc', 'Manual Services'],
    ['kyc', 'KYC Review'],
    ['login_history', 'Login History'],
    ['api_logs', 'API / Error Logs'],
    ['providers', 'API Providers'],
    ['commissions', 'Commission'],
    ['coupons', 'Coupons'],
    ['notices', 'Notices & Alerts'],
    ['premium', 'Premium Services'],
    ['roles', 'Roles & Permissions'],
    ['web_settings', 'Website Settings'],
    ['admin_settings', 'Admin Profile'],
    ['reports', 'Reports'],
    ['backup', 'Backup & Logs']
  ];

  function adminSuiteHeader() {
    const counts = {
      pending: (D.orders || []).filter(o => o.status === 'Pending' || o.status === 'Processing').length,
      pay: (D.pays || []).filter(p => p.status === 'Pending').length,
      kyc: (D.users || []).filter(u => u.kycStatus === 'Pending').length
    };
    return `<div class="pp-admin-suite-head">
      <div><small>SECURE CONTROL CENTER</small><h2>⚡ System Gateway</h2><p>Admin Control • Live Operations • Audit Trail</p></div>
      <div class="pp-admin-shortcuts">
        <button class="btn s" onclick="adminTab='orders';render()">📦 Orders ${counts.pending}</button>
        <button class="btn s" onclick="adminTab='payments';render()">💳 Payments ${counts.pay}</button>
        <button class="btn s" onclick="adminTab='kyc';render()">🪪 KYC ${counts.kyc}</button>
        <button class="btn s dark" onclick="view='cust_preview';render()">👁 Client Preview</button>
      </div>
    </div>`;
  }

  adminPanelView = function () {
    const users = D.users || [], orders = D.orders || [];
    const completed = orders.filter(o => o.status === 'Completed');
    const rejected = orders.filter(o => o.status === 'Rejected');
    const pending = orders.filter(o => o.status === 'Pending');
    const processing = orders.filter(o => o.status === 'Processing');
    const revenue = completed.reduce((n, o) => n + Number(o.price || 0), 0);
    const walletTotal = users.reduce((n, u) => n + Number(u.wallet || 0), 0);
    const knownTabs = new Set(['dashboard','users','orders','wallet','payments','api_svc','manual_svc','web_settings','admin_settings','reports','backup','complaints']);
    if (!knownTabs.has(adminTab) && !['kyc','login_history','api_logs','providers','commissions','coupons','notices','premium','roles'].includes(adminTab)) adminTab = 'dashboard';
    let content = '';
    if (['dashboard','users','orders','wallet','payments','api_svc','manual_svc','web_settings','admin_settings','reports','backup','complaints'].includes(adminTab)) {
      content = baseAdminPanelView();
      // Base renderer includes its own navigation; remove that duplicate while retaining its active content.
      content = content.replace(/<div class="admin-tabs">[\s\S]*?<\/div>\s*/, '');
    } else {
      const renderers = {
        kyc: adminSuiteKyc,
        login_history: adminSuiteLoginHistory,
        api_logs: adminSuiteApiLogs,
        providers: adminSuiteProviders,
        commissions: adminSuiteCommissions,
        coupons: adminSuiteCoupons,
        notices: adminSuiteNotices,
        premium: adminSuitePremium,
        roles: adminSuiteRoles
      };
      content = renderers[adminTab]();
    }
    const topStats = `<div class="stat-grid-4 pp-admin-stat-grid">
      <div class="stat-card-v2 blue"><div class="stat-ico-circle">👥</div><div><small>Total Users</small><b>${users.length}</b></div></div>
      <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Total Orders</small><b>${orders.length}</b></div></div>
      <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending / Processing</small><b>${pending.length + processing.length}</b></div></div>
      <div class="stat-card-v2 emerald"><div class="stat-ico-circle">💰</div><div><small>Completed Revenue</small><b>${rupee(revenue)}</b></div></div>
    </div>
    <div class="pp-admin-mini-stats">
      <span>Completed <b>${completed.length}</b></span><span>Rejected <b>${rejected.length}</b></span>
      <span>Wallet Total <b>${rupee(walletTotal)}</b></span><span>Pending Payments <b>${(D.pays||[]).filter(p=>p.status==='Pending').length}</b></span>
    </div>`;
    return `${adminSuiteHeader()}${topStats}
      <nav class="pp-admin-nav">${adminSuiteTabs.map(([id,label]) =>
        `<button class="${adminTab===id?'active':''}" onclick="adminTab='${id}';render()">${label}</button>`
      ).join('')}</nav>${content}`;
  };

  function adminSuiteProviders() {
    const groups={};
    (D.services||[]).filter(s=>s.isApi&&!s.archived).forEach(s=>{
      const key=s.provider||'unspecified'; groups[key]=groups[key]||[]; groups[key].push(s);
    });
    return `<div class="card"><h3>🔌 API Provider Management</h3><p class="pp-admin-muted">Provider inventory and service mapping. Existing proxy, credentials and gateway routing are left untouched.</p>
      ${Object.entries(groups).map(([provider,services])=>`<div class="pp-provider-block"><h4>${esc(provider)} · ${services.length} services</h4><div class="tw"><table><tr><th>Service</th><th>Endpoint</th><th>Price</th><th>Enabled</th></tr>${services.map(s=>`<tr><td>${esc(s.name)}</td><td><code>${esc(s.apiEndpoint||'-')}</code></td><td>${rupee(s.price)}</td><td>${s.on===false?'OFF':'ON'}</td></tr>`).join('')}</table></div></div>`).join('')||'<p>No API provider services configured.</p>'}
    </div>`;
  }

  function adminSuiteKyc() {
    const list = (D.users || []).filter(u => u.kycStatus || u.kycData);
    return `<div class="card"><h3>🪪 KYC Management</h3><p class="pp-admin-muted">KYC records are stored per user. Review documents only when the customer has provided consent.</p>
      <div class="tw"><table><tr><th>User</th><th>Mobile</th><th>KYC Status</th><th>Submitted</th><th>Action</th></tr>
      ${list.map(u=>`<tr><td>${esc(u.name)} (${esc(u.u)})</td><td>${esc(u.mobile||'-')}</td><td><span class="tag ${u.kycStatus==='Approved'?'Completed':u.kycStatus==='Rejected'?'Rejected':'Pending'}">${esc(u.kycStatus||'Pending')}</span></td><td>${esc(u.kycUpdated||'-')}</td><td><button class="btn s g" onclick="adminSetKyc('${esc(u.id)}','Approved')">Approve</button> <button class="btn s r" onclick="adminSetKyc('${esc(u.id)}','Rejected')">Reject</button></td></tr>`).join('') || '<tr><td colspan="5">No KYC submissions yet.</td></tr>'}
      </table></div></div>`;
  }
  window.adminSetKyc = async function(uid, status) {
    await syncRemote(false);
    const u = (D.users||[]).find(x=>x.id===uid); if(!u) return toast('User not found');
    u.kycStatus = status; u.kycUpdated = now();
    recordAuditLog('KYC Review', `${uid} -> ${status}`);
    pushUserNotification(uid, 'KYC Update', `Your KYC status: ${status}`, status==='Approved'?'success':'error');
    await syncRemote(true); render(); toast(`KYC ${status}`);
  };

  function adminSuiteLoginHistory() {
    const rows = (D.loginHistory || []).slice(0,200);
    return `<div class="card"><h3>🔐 Login History</h3><div class="tw"><table><tr><th>Time</th><th>User</th><th>Role</th><th>Result</th><th>Device</th></tr>
      ${rows.map(x=>`<tr><td>${esc(x.t)}</td><td>${esc(x.user)}</td><td>${esc(x.role)}</td><td>${esc(x.result)}</td><td>${esc(x.device||'-')}</td></tr>`).join('')||'<tr><td colspan="5">No login records collected yet.</td></tr>'}
      </table></div></div>`;
  }
  function adminSuiteApiLogs() {
    const rows = (D.logs || []).filter(x=>/api|gateway|service|error|proxy/i.test(`${x.action} ${x.detail}`)).slice(0,200);
    return `<div class="card"><h3>⚡ API / Gateway Audit Logs</h3><p class="pp-admin-muted">This screen reads portal audit entries. It does not change or intercept the existing API Gateway.</p><div class="tw"><table><tr><th>Time</th><th>Action</th><th>Detail</th><th>By</th></tr>
      ${rows.map(x=>`<tr><td>${esc(x.t)}</td><td>${esc(x.action)}</td><td>${esc(x.detail)}</td><td>${esc(x.by)}</td></tr>`).join('')||'<tr><td colspan="4">No matching logs.</td></tr>'}
      </table></div></div>`;
  }
  function adminSuiteCommissions() {
    const rows = (D.users||[]).filter(u=>u.role!=='admin');
    return `<div class="card"><h3>📈 Commission Management</h3><p class="pp-admin-muted">Set a percentage commission for distributor/operator accounts. Existing service pricing is not altered.</p><div class="tw"><table><tr><th>User</th><th>Role</th><th>Commission %</th><th>Action</th></tr>
      ${rows.map(u=>`<tr><td>${esc(u.name)} (${esc(u.u)})</td><td>${esc(u.role)}</td><td>${Number(u.commissionRate||0)}%</td><td><button class="btn s" onclick="adminSetCommission('${esc(u.id)}')">Edit</button></td></tr>`).join('')||'<tr><td colspan="4">No users.</td></tr>'}
      </table></div></div>`;
  }
  window.adminSetCommission = async function(uid) {
    const u=(D.users||[]).find(x=>x.id===uid); if(!u)return;
    const raw=prompt('Commission percentage (0–100):',String(u.commissionRate||0));
    if(raw===null)return; const n=Number(raw);
    if(!Number.isFinite(n)||n<0||n>100)return toast('Enter a value from 0 to 100');
    u.commissionRate=n; recordAuditLog('Commission',`${uid} -> ${n}%`);
    await syncRemote(true); render(); toast('Commission updated');
  };

  function adminSuiteCoupons() {
    const coupons = (D.settings.coupons || []);
    return `<div class="card"><h3>🎟 Coupon / Discount Management</h3><div class="admin-grid-3">
      <div><label>Coupon Code</label><input id="pp_coupon_code" placeholder="WELCOME10"></div>
      <div><label>Discount %</label><input id="pp_coupon_pct" type="number" min="1" max="90" value="10"></div>
      <div><label>Usage Limit</label><input id="pp_coupon_limit" type="number" min="1" value="100"></div>
      </div><button class="btn g" style="margin-top:10px" onclick="adminAddCoupon()">+ Create Coupon</button>
      <div class="tw" style="margin-top:12px"><table><tr><th>Code</th><th>Discount</th><th>Limit</th><th>Used</th><th>Status</th><th>Action</th></tr>
      ${coupons.map((c,i)=>`<tr><td>${esc(c.code)}</td><td>${Number(c.percent)}%</td><td>${Number(c.limit)}</td><td>${Number(c.used||0)}</td><td>${c.active?'Active':'Disabled'}</td><td><button class="btn s" onclick="adminToggleCoupon(${i})">${c.active?'Disable':'Enable'}</button> <button class="btn s r" onclick="adminDeleteCoupon(${i})">Delete</button></td></tr>`).join('')||'<tr><td colspan="6">No coupons created.</td></tr>'}
      </table></div></div>`;
  }
  window.adminAddCoupon = async function() {
    const code=($('#pp_coupon_code').value||'').trim().toUpperCase();
    const percent=Number($('#pp_coupon_pct').value), limit=Number($('#pp_coupon_limit').value);
    if(!/^[A-Z0-9_-]{3,24}$/.test(code)||percent<1||percent>90||limit<1)return toast('Check coupon code, discount and limit');
    D.settings.coupons=D.settings.coupons||[];
    if(D.settings.coupons.some(c=>c.code===code))return toast('Coupon already exists');
    D.settings.coupons.push({code,percent,limit,used:0,active:true,created:now()});
    recordAuditLog('Coupon Created',code); await syncRemote(true); render(); toast('Coupon created');
  };
  window.adminToggleCoupon = async function(i) { const c=(D.settings.coupons||[])[i]; if(!c)return; c.active=!c.active; await syncRemote(true); render(); };
  window.adminDeleteCoupon = async function(i) { if(!confirm('Delete this coupon?'))return; D.settings.coupons.splice(i,1); await syncRemote(true); render(); };

  function adminSuiteNotices() {
    return `<div class="card"><h3>📣 Notice & Notification Center</h3><label>Send To</label><select id="pp_notice_target"><option value="ALL">All users</option>${(D.users||[]).map(u=>`<option value="${esc(u.id)}">${esc(u.name)} (${esc(u.role)})</option>`).join('')}</select>
      <label>Title</label><input id="pp_notice_title" placeholder="Important update">
      <label>Message</label><textarea id="pp_notice_msg" rows="4" placeholder="Write notification..."></textarea>
      <button class="btn g" style="margin-top:10px" onclick="adminSendSuiteNotice()">Send Notification</button></div>`;
  }
  window.adminSendSuiteNotice = async function() {
    const target=$('#pp_notice_target').value, title=($('#pp_notice_title').value||'').trim(), msg=($('#pp_notice_msg').value||'').trim();
    if(!title||!msg)return toast('Title and message are required');
    if(!Array.isArray(D.notifications))D.notifications=[];
    if(target==='ALL') (D.users||[]).forEach(u=>pushUserNotification(u.id,title,msg,'info'));
    else pushUserNotification(target,title,msg,'info');
    recordAuditLog('Notification Sent',`${target}: ${title}`);
    await syncRemote(true); render(); toast('Notification sent');
  };

  function adminSuitePremium() {
    const rows=(D.services||[]).filter(s=>!s.archived);
    return `<div class="card"><h3>👑 Premium Service Management</h3><div class="tw"><table><tr><th>Service</th><th>Price</th><th>Premium</th><th>Visibility</th><th>Action</th></tr>
      ${rows.map(s=>`<tr><td>${esc(s.name)}</td><td>${rupee(s.price)}</td><td>${s.premiumDark?'Premium':'Standard'}</td><td>${s.visCust===false?'Hidden':'Visible'}</td><td><button class="btn s" onclick="adminTogglePremium('${esc(s.id)}')">Toggle Premium</button></td></tr>`).join('')}</table></div></div>`;
  }
  window.adminTogglePremium = async function(id) { const s=D.services.find(x=>x.id===id); if(!s)return; s.premiumDark=!s.premiumDark; recordAuditLog('Premium Service',`${id} -> ${s.premiumDark}`); await syncRemote(true); render(); };

  function adminSuiteRoles() {
    return `<div class="card"><h3>🛡 Role & Permission Management</h3><p class="pp-admin-muted">Role labels and access notes. Server-side authorization is not implemented in the current project; do not treat this UI as a security boundary.</p>
      <div class="tw"><table><tr><th>Role</th><th>Current portal access</th><th>Notes</th></tr>
      <tr><td>Admin</td><td>Full existing admin panel</td><td>Owner-controlled</td></tr>
      <tr><td>Staff / Operator</td><td>Existing staff desk and order queue</td><td>Use least privilege</td></tr>
      <tr><td>Distributor</td><td>Account label only</td><td>Dedicated distributor permissions require server-side enforcement</td></tr>
      <tr><td>Customer / Client</td><td>Services, orders and own wallet UI</td><td>Customer role retained for backward compatibility</td></tr>
      </table></div></div>`;
  }

  // Admin account management additions: create roles without overwriting existing users.
  const originalUsersTab = adminUsersTab;
  adminUsersTab = function() {
    return `<div class="card" style="margin-bottom:12px"><h3>➕ Add Account</h3><div class="admin-grid-3">
      <div><label>Full Name</label><input id="pp_new_name" placeholder="Name"></div>
      <div><label>Username (unique)</label><input id="pp_new_user" placeholder="username"></div>
      <div><label>Mobile (unique)</label><input id="pp_new_mobile" placeholder="10-digit mobile"></div>
      <div><label>Password (min 8)</label><input id="pp_new_pass" type="password"></div>
      <div><label>Role</label><select id="pp_new_role"><option value="customer">Client / Customer</option><option value="staff">Operator / Staff</option><option value="distributor">Distributor</option></select></div>
      <div><label>Opening Wallet (₹)</label><input id="pp_new_wallet" type="number" min="0" value="0"></div>
      </div><button class="btn g" style="margin-top:10px" onclick="adminCreateSuiteUser()">Create Account</button></div>
      ${originalUsersTab()}`;
  };
  window.adminCreateSuiteUser = async function() {
    const name=($('#pp_new_name').value||'').trim(), username=($('#pp_new_user').value||'').trim().toLowerCase();
    const mobile=($('#pp_new_mobile').value||'').trim(), pass=$('#pp_new_pass').value||'';
    const role=$('#pp_new_role').value, wallet=Number($('#pp_new_wallet').value||0);
    if(!name||!username||pass.length<8||!Number.isFinite(wallet)||wallet<0)return toast('Please complete all fields; password min 8 characters');
    if(mobile && !/^\d{10}$/.test(mobile))return toast('Mobile must be 10 digits');
    await syncRemote(false);
    if((D.users||[]).some(u=>String(u.u||'').toLowerCase()===username||(mobile&&u.mobile===mobile)))return toast('Username or mobile already registered');
    const user={id:nextId(role==='staff'?'STF':'CUS',4),u:username,name,mobile,role,hash:await hash(pass),wallet,created:now(),isOnline:false,lastSeen:Date.now(),kycStatus:'Not Submitted'};
    D.users.push(user);
    if(wallet>0){D.walletTxns=D.walletTxns||[];D.walletTxns.unshift({id:'TXN'+Date.now(),uid:user.id,uname:user.u,type:'Credit',amt:wallet,reason:'Admin opening balance',t:now()});}
    recordAuditLog('Account Created',`${user.id} ${role}`);
    await syncRemote(true); render(); toast('Account created');
  };

  // Add Edit/Delete and KYC status controls to the existing user table without replacing existing actions.
  const originalToggleLock = adminToggleUserLock;
  window.adminDeleteSuiteUser = async function(uid) {
    if(!confirm('Delete this account? User history and orders will remain for audit.'))return;
    await syncRemote(false);
    const u=(D.users||[]).find(x=>x.id===uid);
    if(!u||u.role==='admin')return toast('Admin account cannot be deleted here');
    u.deleted=true; u.locked=true; u.deletedAt=now();
    recordAuditLog('User Deactivated',uid); await syncRemote(true); render(); toast('Account deactivated');
  };
  window.adminEditSuiteUser = async function(uid) {
    const u=(D.users||[]).find(x=>x.id===uid); if(!u)return;
    const name=prompt('Name:',u.name); if(name===null)return;
    const mobile=prompt('Mobile:',u.mobile||''); if(mobile===null)return;
    if(mobile && !/^\d{10}$/.test(mobile))return toast('Mobile must be 10 digits');
    if(mobile && D.users.some(x=>x.id!==uid&&x.mobile===mobile))return toast('Mobile already used');
    u.name=name.trim()||u.name; u.mobile=mobile; recordAuditLog('User Edited',uid);
    await syncRemote(true); render(); toast('User updated');
  };

  // Capture successful sign-ins for the new login-history view.
  const originalCustLogin = custLogin;
  custLogin = async function() {
    await originalCustLogin();
    if(me) {
      D.loginHistory=D.loginHistory||[];
      D.loginHistory.unshift({t:now(),user:me.u,role:me.role,result:'Success',device:navigator.userAgent.slice(0,90)});
      D.loginHistory=D.loginHistory.slice(0,500); await syncRemote(true);
    }
  };
  const originalSecretLogin = secretLogin;
  secretLogin = async function() {
    await originalSecretLogin();
    if(me) {
      D.loginHistory=D.loginHistory||[];
      D.loginHistory.unshift({t:now(),user:me.u,role:me.role,result:'Success',device:navigator.userAgent.slice(0,90)});
      D.loginHistory=D.loginHistory.slice(0,500); await syncRemote(true);
    }
  };


  // Add safe account action shortcuts alongside the legacy user list.
  const wrappedUsersTab = adminUsersTab;
  adminUsersTab = function() {
    const html = wrappedUsersTab();
    const actionTable = `<div class="card" style="margin-top:12px"><h3>🧰 Account Actions</h3><div class="tw"><table><tr><th>User</th><th>Role</th><th>Account Actions</th></tr>
      ${(D.users||[]).filter(u=>u.role!=='admin').map(u=>`<tr><td>${esc(u.name)} (${esc(u.u)})</td><td>${esc(u.role)}</td><td><button class="btn s" onclick="adminEditSuiteUser('${esc(u.id)}')">Edit</button> <button class="btn s r" onclick="adminDeleteSuiteUser('${esc(u.id)}')">Deactivate</button></td></tr>`).join('')}
      </table></div></div>`;
    return html + actionTable;
  };

  // Extend the existing System Gateway login to include distributor accounts.
  secretDeskView = function() {
    if (!secretModal) return '';
    return `<div class="overlay" onclick="if(event.target===this){secretModal=false;render()}"><div class="modal-box" style="max-width:420px"><h3 style="text-align:center;margin-bottom:10px">⚡ System Gateway</h3><label>PANEL TYPE</label><select id="sec_role"><option value="auto">Auto detect role</option><option value="admin">Admin</option><option value="staff">Operator / Staff</option><option value="distributor">Distributor</option></select><label>USERNAME</label><input id="sec_u" value="admin"><label>PASSWORD</label><input id="sec_p" type="password" onkeydown="if(event.key==='Enter')secretLogin()"><button class="btn" style="width:100%;margin-top:12px" onclick="secretLogin()">Enter Gateway</button></div></div>`;
  };
  secretLogin = async function() {
    const username=($('#sec_u').value||'').trim().toLowerCase();
    const password=$('#sec_p').value||'';
    const selected=($('#sec_role')&&$('#sec_role').value)||'auto';
    if(!username||!password)return toast('Username and password required');
    await syncRemote(false);
    const digest=await hash(password);
    const allowed=['admin','staff','distributor'];
    const user=(D.users||[]).find(u=>allowed.includes(u.role)&&String(u.u||'').toLowerCase()===username&&u.hash===digest);
    if(!user)return toast('Invalid Gateway credentials');
    if(selected!=='auto'&&user.role!==selected)return toast(`This account belongs to ${user.role}`);
    if(user.locked||user.deleted)return toast('Account is blocked or inactive');
    persistMeSession(user); secretModal=false; view='dash'; adminTab=user.role==='admin'?'dashboard':'orders';
    D.loginHistory=D.loginHistory||[];
    D.loginHistory.unshift({t:now(),user:user.u,role:user.role,result:'Success',device:navigator.userAgent.slice(0,90)});
    D.loginHistory=D.loginHistory.slice(0,500);
    await syncRemote(true); render();
  };

  // Ensure a rejected manual order gets one explicit refund ledger entry, never a second refund.
  const oldSaveReject = saveOrderRejectReason;
  saveOrderRejectReason = async function(id) {
    const before=(D.orders||[]).find(o=>o.id===id);
    const shouldRefund=!!before && before.status!=='Rejected';
    await oldSaveReject(id);
    if(shouldRefund) {
      const o=(D.orders||[]).find(x=>x.id===id);
      if(o && o.status==='Rejected') {
        D.walletTxns=D.walletTxns||[];
        D.walletTxns.unshift({id:'TXN'+Date.now(),uid:o.uid,uname:o.uname,type:'Refund',amt:Number(o.price||0),reason:`Reject refund #${id}`,t:now()});
        await syncRemote(true);
      }
    }
  };
  const oldAdminOrderStatus = adminOrderStatus;
  adminOrderStatus = async function(id,status) {
    const before=(D.orders||[]).find(o=>o.id===id);
    const shouldRefund=status==='Rejected' && before && before.status!=='Rejected';
    await oldAdminOrderStatus(id,status);
    if(shouldRefund) {
      const o=(D.orders||[]).find(x=>x.id===id);
      if(o && o.status==='Rejected') {
        D.walletTxns=D.walletTxns||[];
        D.walletTxns.unshift({id:'TXN'+Date.now(),uid:o.uid,uname:o.uname,type:'Refund',amt:Number(o.price||0),reason:`Reject refund #${id}`,t:now()});
        await syncRemote(true);
      }
    }
  };

  // Prevent duplicate local form submissions and normalize username/mobile comparisons.
  const originalCustReg = custReg;
  custReg = async function() {
    const u=($('#reg_u')?.value||'').trim().toLowerCase();
    const m=($('#reg_m')?.value||'').trim();
    if((D.users||[]).some(x=>String(x.u||'').toLowerCase()===u||(m&&x.mobile===m)))return toast('Username or mobile already registered');
    return originalCustReg();
  };


/* Distributor workspace: scoped customer and order overview. */
function ppDistributorPanel() {
  const mine=(D.users||[]).filter(u=>u.distributorId===me.id && !u.deleted);
  const ids=new Set(mine.map(u=>u.id));
  const orders=(D.orders||[]).filter(o=>ids.has(o.uid));
  const comm=orders.filter(o=>o.status==='Completed').reduce((n,o)=>n+Number(o.price||0)*Number(me.commissionRate||0)/100,0);
  return `<div class="pp-admin-suite-head"><div><small>PARTNER WORKSPACE</small><h2>🤝 Distributor Dashboard</h2><p>Manage your linked clients and track their orders.</p></div><div class="pp-admin-shortcuts"><span class="pp-admin-mini-stats">Wallet: <b>${rupee(me.wallet)}</b></span></div></div>
  <div class="stat-grid-4">
    <div class="stat-card-v2 blue"><div class="stat-ico-circle">👥</div><div><small>My Clients</small><b>${mine.length}</b></div></div>
    <div class="stat-card-v2 green"><div class="stat-ico-circle">📦</div><div><small>Client Orders</small><b>${orders.length}</b></div></div>
    <div class="stat-card-v2 orange"><div class="stat-ico-circle">⏳</div><div><small>Pending</small><b>${orders.filter(o=>o.status==='Pending'||o.status==='Processing').length}</b></div></div>
    <div class="stat-card-v2 emerald"><div class="stat-ico-circle">💰</div><div><small>Indicative Commission</small><b>${rupee(comm)}</b></div></div>
  </div>
  <div class="card"><h3>➕ Create Client Account</h3><div class="admin-grid-3">
    <div><label>Client Name</label><input id="pp_dist_name" placeholder="Full name"></div>
    <div><label>Username</label><input id="pp_dist_user" placeholder="unique username"></div>
    <div><label>Mobile</label><input id="pp_dist_mobile" placeholder="10-digit mobile"></div>
    <div><label>Password</label><input id="pp_dist_pass" type="password" placeholder="Minimum 8 characters"></div>
  </div><button class="btn g" style="margin-top:10px" onclick="ppDistributorCreateClient()">Create Client</button></div>
  <div class="card"><h3>My Clients</h3><div class="tw"><table><tr><th>Name</th><th>Username</th><th>Mobile</th><th>Wallet</th><th>Status</th></tr>
  ${mine.map(u=>`<tr><td>${esc(u.name)}</td><td>${esc(u.u)}</td><td>${esc(u.mobile||'-')}</td><td>${rupee(u.wallet)}</td><td>${u.locked?'Blocked':'Active'}</td></tr>`).join('')||'<tr><td colspan="5">No linked clients yet.</td></tr>'}
  </table></div></div>
  <div class="card"><h3>Client Orders</h3><div class="tw"><table><tr><th>Order</th><th>Client</th><th>Service</th><th>Amount</th><th>Status</th><th>Date</th></tr>
  ${orders.slice(0,100).map(o=>`<tr><td>${esc(o.id)}</td><td>${esc(o.uname)}</td><td>${esc(o.sname)}</td><td>${rupee(o.price)}</td><td>${esc(o.status)}</td><td>${esc(o.t)}</td></tr>`).join('')||'<tr><td colspan="6">No orders yet.</td></tr>'}
  </table></div></div>`;
}
window.ppDistributorCreateClient = async function() {
  const name=($('#pp_dist_name').value||'').trim(), u=($('#pp_dist_user').value||'').trim().toLowerCase();
  const mobile=($('#pp_dist_mobile').value||'').trim(), pass=$('#pp_dist_pass').value||'';
  if(!name||!u||pass.length<8||!/^\d{10}$/.test(mobile))return toast('Enter name, unique username, 10-digit mobile and password (8+ chars)');
  await syncRemote(false);
  if((D.users||[]).some(x=>String(x.u||'').toLowerCase()===u||x.mobile===mobile))return toast('Username or mobile already exists');
  const client={id:nextId('CUS',4),u,name,mobile,role:'customer',hash:await hash(pass),wallet:0,created:now(),distributorId:me.id,kycStatus:'Not Submitted'};
  D.users.push(client); recordAuditLog('Distributor Client Created',`${me.id} -> ${client.id}`);
  await syncRemote(true); render(); toast('Client account created');
};
const ppOriginalGetViewContent = getViewContent;
getViewContent = function() {
  if(me && me.role==='distributor' && view==='dash') return ppDistributorPanel();
  return ppOriginalGetViewContent();
};

})();

/* Premium admin suite styling */
