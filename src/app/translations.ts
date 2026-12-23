export type Language = 'gu' | 'en' | 'hi';

interface ServiceCopy {
  title: string;
  subtitle: string;
  items: string[];
}

export interface ShopCopy {
  changeLanguage: string;
  brandTagline: string;
  ordersNav: string;
  signOut: string;
  customerAccount: string;
  heroLocation: string;
  heroPromise: string;
  heroKicker: string;
  heroTitleFirst: string;
  heroTitleSecond: string;
  heroDescription: string;
  servicesLink: string;
  kundliLink: string;
  callUs: string;
  whatsappUs: string;
  servicesEyebrow: string;
  servicesTitleFirst: string;
  servicesTitleSecond: string;
  servicesDescription: string;
  services: ServiceCopy[];
  promiseEyebrow: string;
  promiseTitle: string;
  promiseDescription: string;
  orderEyebrow: string;
  orderTitleFirst: string;
  orderTitleSecond: string;
  orderDescription: string;
  birthDetails: string;
  birthHint: string;
  fullName: string;
  namePlaceholder: string;
  cityPlaceholder: string;
  statePlaceholder: string;
  dateOfBirth: string;
  timeOfBirth: string;
  birthTimeHint: string;
  gender: string;
  selectGender: string;
  genderFemale: string;
  genderMale: string;
  genderOther: string;
  genderPreferNot: string;
  city: string;
  state: string;
  country: string;
  contactDetails: string;
  contactHint: string;
  email: string;
  whatsappNumber: string;
  consent: string;
  payNow: string;
  preparingPayment: string;
  securePayment: string;
  packagesEyebrow: string;
  packagesHint: string;
  loadingPackages: string;
  noPackagesTitle: string;
  noPackagesText: string;
  visitShop: string;
  packageTag: string;
  orderType: string;
  packageDescription: string;
  orderId: string;
  checkOrder: string;
  kundliPromiseTitle: string;
  kundliPromiseText: string;
  adminEyebrow: string;
  adminWelcome: string;
  adminDescription: string;
  username: string;
  password: string;
  signIn: string;
  signingIn: string;
  customerEyebrow: string;
  customerWelcome: string;
  customerDescription: string;
  sendCode: string;
  sendingCode: string;
  codeLabel: string;
  verifyCode: string;
  verifyingCode: string;
  resendCode: string;
  backHome: string;
  customerPortalEyebrow: string;
  customerPortalTitle: string;
  customerPortalDescription: string;
  loadingOrders: string;
  noReadings: string;
  noReadingsDescription: string;
  placed: string;
  delivered: string;
  preparing: string;
  statusPaid: string;
  statusPending: string;
  statusFailed: string;
  statusSent: string;
  download: string;
  downloading: string;
  adminPortalEyebrow: string;
  adminPortalTitle: string;
  adminPortalDescription: string;
  allOrders: string;
  allOrdersNote: string;
  paidOrders: string;
  paidOrdersNote: string;
  awaitingDelivery: string;
  awaitingDeliveryNote: string;
  livePackages: string;
  livePackagesNote: string;
  refresh: string;
  customerOrders: string;
  ordersTitle: string;
  emptyOrdersTitle: string;
  emptyOrdersText: string;
  orderColumn: string;
  customerColumn: string;
  birthColumn: string;
  paymentColumn: string;
  deliveryColumn: string;
  actionColumn: string;
  pdfAttached: string;
  uploadPdf: string;
  uploadingPdf: string;
  replacePdf: string;
  deletePdf: string;
  deletingPdf: string;
  deletePdfConfirm: string;
  pdfUploaded: string;
  pdfDeleted: string;
  markSent: string;
  complete: string;
  awaitingPayment: string;
  packagesTitle: string;
  packagesAdminEyebrow: string;
  startPackagesTitle: string;
  startPackagesText: string;
  addPackage: string;
  editPackage: string;
  packageName: string;
  packageDetails: string;
  packagePrice: string;
  available: string;
  saveChanges: string;
  saving: string;
  createPackage: string;
  cancel: string;
  delete: string;
  live: string;
  hidden: string;
  copyOrderId: string;
  footerLine: string;
  footerAddress: string;
  footerAccount: string;
}

export const shopCopy: Record<Language, ShopCopy> = {
  gu: {
    changeLanguage: 'ભાષા બદલો',
    brandTagline: 'ઓનલાઇન ફોર્મ · પ્રિન્ટ · કુંડળી',
    ordersNav: 'મારા ઓર્ડર',
    signOut: 'સાઇન આઉટ',
    customerAccount: 'તમારું ખાતું',
    heroLocation: 'હાઇકોર્ટ રોડ · ભાવનગર',
    heroPromise: 'ઝડપી · સરળ · વિશ્વસનીય',
    heroKicker: 'તમારી બધી ઑનલાઇન જરૂરિયાતો માટે',
    heroTitleFirst: 'સરકારી ફોર્મથી',
    heroTitleSecond: 'કુંડળી સુધી.',
    heroDescription: 'સરકારી યોજનાઓ, પરીક્ષા ફોર્મ, દસ્તાવેજ પ્રિન્ટ, કલર ઝેરોક્સ અને કુંડળી સેવા — બધું એક જ જગ્યાએ.',
    servicesLink: 'અમારી સેવાઓ જુઓ',
    kundliLink: 'કુંડળી ઑનલાઇન ઓર્ડર',
    callUs: 'કૉલ કરો',
    whatsappUs: 'WhatsApp કરો',
    servicesEyebrow: 'અમારી સેવાઓ',
    servicesTitleFirst: 'ઘણી બધી સેવાઓ.',
    servicesTitleSecond: 'એક જ સરનામું.',
    servicesDescription: 'તમારા જરૂરી ફોર્મ, દસ્તાવેજ અને પ્રિન્ટનું કામ — સહાય સાથે, સરળતાથી.',
    services: [
      { title: 'ઓનલાઇન ફોર્મ', subtitle: 'ઓનલાઇન અરજીઓ', items: ['સરકારી પરીક્ષા અને યોજના ફોર્મ', 'MKBU એડમિશન અને પરીક્ષા', 'લગ્ન નોંધણી · ઉદ્યમ રજિસ્ટ્રેશન', 'કુંવરબાઈ મામેરું યોજના'] },
      { title: 'દસ્તાવેજ અને પ્રમાણપત્ર', subtitle: 'દસ્તાવેજ સેવાઓ', items: ['ઇન્કમ સર્ટિફિકેટ · પોલીસ ક્લિયરન્સ', 'ડ્રાઇવિંગ લાઇસન્સ · પાસપોર્ટ ફોર્મ', 'દિવ્યાંગ પ્રમાણપત્ર અને પાસ', '7/12, 8-A અને પ્રોપર્ટી કાર્ડ'] },
      { title: 'પ્રિન્ટ અને ઝેરોક્સ', subtitle: 'પ્રિન્ટ · ઝેરોક્સ · ફોટો', items: ['કલર અને બ્લેક-એન્ડ-વ્હાઇટ પ્રિન્ટ', 'આધાર, પાન અને આયુષ્માન કાર્ડ', 'પાસપોર્ટ સાઇઝ ફોટો', 'લેમિનેશન અને PVC કાર્ડ'] },
      { title: 'કુંડળી સેવા', subtitle: 'કમ્પ્યુટર કુંડળી', items: ['સંપૂર્ણ કુંડળી અને ફળાદેશ', 'સાદી કુંડળી', 'લગ્ન મેળાપક કુંડળી', 'વ્યક્તિગત રીતે તૈયાર કરેલી'] },
    ],
    promiseEyebrow: 'ભાલાલા ટ્રેડર્સ · ભાવનગર',
    promiseTitle: 'તમારું કામ. અમારી જવાબદારી.',
    promiseDescription: 'ફોર્મ ભરવાથી લઈને પ્રિન્ટ સુધી — એક જ વિશ્વાસભર્યું સરનામું.',
    orderEyebrow: 'કમ્પ્યુટર કુંડળી · ONLINE ORDER',
    orderTitleFirst: 'તમારી કુંડળી',
    orderTitleSecond: 'ઓનલાઇન ઓર્ડર કરો.',
    orderDescription: 'તમારી જન્મ વિગતો અને પસંદગીની કુંડળી પસંદ કરો. પેમેન્ટ પછી Bhalala Traders તમારી કુંડળી તૈયાર કરશે.',
    birthDetails: 'જન્મની વિગતો',
    birthHint: 'કુંડળી માટે સાચી વિગતો આપો.',
    fullName: 'પૂરું નામ',
    namePlaceholder: 'કુંડળીમાં લખવાનું નામ',
    cityPlaceholder: 'જેમ કે ભાવનગર',
    statePlaceholder: 'જેમ કે ગુજરાત',
    dateOfBirth: 'જન્મ તારીખ',
    timeOfBirth: 'જન્મ સમય',
    birthTimeHint: 'જન્મ સ્થળનો સ્થાનિક સમય',
    gender: 'જાતિ',
    selectGender: 'પસંદ કરો',
    genderFemale: 'સ્ત્રી',
    genderMale: 'પુરુષ',
    genderOther: 'અન્ય',
    genderPreferNot: 'જણાવવું નથી',
    city: 'જન્મ શહેર',
    state: 'જિલ્લો / રાજ્ય',
    country: 'દેશ',
    contactDetails: 'સંપર્ક વિગતો',
    contactHint: 'ઓર્ડર અપડેટ માટે.',
    email: 'ઇમેઇલ',
    whatsappNumber: 'WhatsApp નંબર',
    consent: 'કુંડળી તૈયાર કરવા માટે હું મારી વિગતો શેર કરવા સંમત છું.',
    payNow: 'સુરક્ષિત પેમેન્ટ કરો',
    preparingPayment: 'પેમેન્ટ તૈયાર થઈ રહ્યું છે…',
    securePayment: 'Razorpay દ્વારા સુરક્ષિત પેમેન્ટ · તમારા ડેટાની ગોપનીયતા જળવાશે.',
    packagesEyebrow: 'કુંડળી પેકેજ · KUNDLI PACKAGES',
    packagesHint: 'તમારી જરૂરિયાત મુજબ પસંદ કરો.',
    loadingPackages: 'કુંડળી પેકેજ લોડ થઈ રહ્યા છે…',
    noPackagesTitle: 'કુંડળી સેવા',
    noPackagesText: 'પેકેજ જોવા માટે દુકાનનો સંપર્ક કરો અથવા પછીથી ફરી પ્રયાસ કરો.',
    visitShop: 'અમારી દુકાને આવો',
    packageTag: 'ભાવનગર · કમ્પ્યુટર કુંડળી',
    orderType: 'કુંડળી',
    packageDescription: 'કમ્પ્યુટર દ્વારા તૈયાર કરેલી વ્યક્તિગત કુંડળી.',
    orderId: 'તમારો ભાલાલા ટ્રેડર્સ ઓર્ડર નંબર',
    checkOrder: 'ઓર્ડર જુઓ',
    kundliPromiseTitle: 'ભાલાલા ટ્રેડર્સ · ભાવનગર',
    kundliPromiseText: 'તમારી જન્મ વિગતો પ્રમાણે કુંડળી તૈયાર કરવામાં આવશે.',
    adminEyebrow: 'એડમિન વર્કસ્પેસ',
    adminWelcome: 'ફરી સ્વાગત છે.',
    adminDescription: 'ઓર્ડર, પેકેજ અને ગ્રાહક ડિલિવરી મેનેજ કરવા સાઇન ઇન કરો.',
    username: 'યુઝરનેમ',
    password: 'પાસવર્ડ',
    signIn: 'વર્કસ્પેસમાં સાઇન ઇન',
    signingIn: 'સાઇન ઇન થઈ રહ્યું છે…',
    customerEyebrow: 'તમારી વ્યક્તિગત જગ્યા',
    customerWelcome: 'આપનું સ્વાગત છે.',
    customerDescription: 'ચેકઆઉટ વખતે આપેલા ઇમેઇલ પર મોકલેલો એક વખતનો કોડ દાખલ કરો.',
    sendCode: 'ઇમેઇલ પર સાઇન-ઇન કોડ મોકલો',
    sendingCode: 'કોડ મોકલાઈ રહ્યો છે…',
    codeLabel: 'છ અંકનો કોડ',
    verifyCode: 'કોડ ચકાસો અને ઓર્ડર જુઓ',
    verifyingCode: 'કોડ ચકાસાઈ રહ્યો છે…',
    resendCode: 'નવો કોડ મોકલો',
    backHome: '← ભાલાલા ટ્રેડર્સ પર પાછા જાઓ',
    customerPortalEyebrow: 'તમારી વ્યક્તિગત જગ્યા',
    customerPortalTitle: 'તમારા ઓર્ડર, એક જ જગ્યાએ.',
    customerPortalDescription: 'તમારી કુંડળીની સ્થિતિ જુઓ અને તૈયાર થાય ત્યારે ડાઉનલોડ કરો.',
    loadingOrders: 'તમારા ઓર્ડરની વિગતો લોડ થઈ રહી છે…',
    noReadings: 'હજુ કોઈ ઓર્ડર નથી',
    noReadingsDescription: 'તમારા ઓર્ડર અહીં દેખાશે.',
    placed: 'ઓર્ડર તારીખ',
    delivered: 'મોકલાઈ ગયું',
    preparing: 'તૈયાર થઈ રહ્યું છે',
    statusPaid: 'પેમેન્ટ થયેલું',
    statusPending: 'બાકી',
    statusFailed: 'નિષ્ફળ',
    statusSent: 'મોકલાઈ ગયું',
    download: 'PDF ડાઉનલોડ',
    downloading: 'તૈયાર થઈ રહ્યું છે…',
    adminPortalEyebrow: 'એડમિન વર્કસ્પેસ',
    adminPortalTitle: 'ઓર્ડર અને સેવાઓ મેનેજ કરો.',
    adminPortalDescription: 'ગ્રાહક ઓર્ડર તપાસો, પેકેજ મેનેજ કરો અને કુંડળી મોકલો.',
    allOrders: 'કુલ ઓર્ડર',
    allOrdersNote: 'બધા પેકેજના ઓર્ડર',
    paidOrders: 'પેમેન્ટ થયેલા',
    paidOrdersNote: 'તૈયાર કરવાની બાકી',
    awaitingDelivery: 'મોકલવાના બાકી',
    awaitingDeliveryNote: 'પેમેન્ટ થયું, મોકલવાના બાકી',
    livePackages: 'ચાલુ પેકેજ',
    livePackagesNote: 'ગ્રાહકો માટે ઉપલબ્ધ',
    refresh: '↻ રિફ્રેશ',
    customerOrders: 'ગ્રાહકના ઓર્ડર',
    ordersTitle: 'ઓર્ડર',
    emptyOrdersTitle: 'હજુ કોઈ ઓર્ડર નથી',
    emptyOrdersText: 'નવા ગ્રાહક ઓર્ડર અહીં દેખાશે.',
    orderColumn: 'ઓર્ડર',
    customerColumn: 'ગ્રાહક',
    birthColumn: 'જન્મ વિગતો',
    paymentColumn: 'પેમેન્ટ',
    deliveryColumn: 'ડિલિવરી',
    actionColumn: 'ક્રિયા',
    pdfAttached: 'PDF જોડાયેલ',
    uploadPdf: 'PDF અપલોડ',
    uploadingPdf: 'PDF અપલોડ થઈ રહ્યું છે…',
    replacePdf: 'PDF બદલો',
    deletePdf: 'PDF કાઢી નાખો',
    deletingPdf: 'PDF કાઢી રહ્યું છે…',
    deletePdfConfirm: 'આ ઓર્ડરની PDF કાઢી નાખશો? ગ્રાહક તેને ડાઉનલોડ કરી શકશે નહીં.',
    pdfUploaded: 'કુંડળીની PDF અપલોડ થઈ ગઈ.',
    pdfDeleted: 'કુંડળીની PDF કાઢી નાખી.',
    markSent: 'મોકલાઈ ગયું કરો',
    complete: 'પૂર્ણ ✓',
    awaitingPayment: 'પેમેન્ટની રાહમાં',
    packagesTitle: 'કુંડળી પેકેજ',
    packagesAdminEyebrow: 'ગ્રાહકો માટે પસંદગી',
    startPackagesTitle: 'હજુ પેકેજ નથી',
    startPackagesText: 'ગ્રાહકો માટે કુંડળી પેકેજ બનાવો.',
    addPackage: 'નવું પેકેજ ઉમેરો',
    editPackage: 'પેકેજ સુધારો',
    packageName: 'પેકેજનું નામ',
    packageDetails: 'ટૂંકી વિગતો',
    packagePrice: 'કિંમત (રૂપિયા)',
    available: 'ગ્રાહકો માટે ઉપલબ્ધ',
    saveChanges: 'ફેરફાર સાચવો',
    saving: 'સાચવી રહ્યું છે…',
    createPackage: 'પેકેજ બનાવો',
    cancel: 'રદ કરો',
    delete: 'કાઢી નાખો',
    live: 'ચાલુ',
    hidden: 'છુપાવેલ',
    copyOrderId: 'પૂર્ણ ID કૉપી',
    footerLine: 'ફોર્મ · પ્રિન્ટ · કુંડળી — એક જ જગ્યાએ.',
    footerAddress: 'હાઇકોર્ટ રોડ · ભાવનગર',
    footerAccount: 'ગ્રાહક સાઇન ઇન',
  },
  en: {
    changeLanguage: 'Change language',
    brandTagline: 'ONLINE FORMS · PRINT · KUNDLI',
    ordersNav: 'My orders',
    signOut: 'Sign out',
    customerAccount: 'Your account',
    heroLocation: 'HIGH COURT ROAD · BHAVNAGAR',
    heroPromise: 'FAST · SIMPLE · RELIABLE',
    heroKicker: 'FOR ALL YOUR ONLINE NEEDS',
    heroTitleFirst: 'From forms to',
    heroTitleSecond: 'Kundli.',
    heroDescription: 'Government schemes, exam forms, document printing, colour copies and Kundli services — all in one place.',
    servicesLink: 'Explore our services',
    kundliLink: 'Order a Kundli online',
    callUs: 'Call us',
    whatsappUs: 'WhatsApp us',
    servicesEyebrow: 'OUR SERVICES',
    servicesTitleFirst: 'Many services.',
    servicesTitleSecond: 'One trusted address.',
    servicesDescription: 'Get help with applications, documents and printing — simply, all under one roof.',
    services: [
      { title: 'Online forms', subtitle: 'ONLINE APPLICATIONS', items: ['Government exam and scheme forms', 'MKBU admissions and exam forms', 'Marriage registration · Udyam registration', 'Kunvarbai Mameru scheme'] },
      { title: 'Documents & certificates', subtitle: 'DOCUMENT SERVICES', items: ['Income certificate · Police clearance', 'Driving licence · Passport forms', 'Disability certificates and passes', '7/12, 8-A and property card'] },
      { title: 'Print & photocopy', subtitle: 'PRINT · COPY · PHOTO', items: ['Colour and black-and-white printing', 'Aadhaar, PAN and Ayushman card prints', 'Passport-size photos', 'Lamination and PVC cards'] },
      { title: 'Kundli services', subtitle: 'COMPUTER KUNDLI', items: ['Complete Kundli with predictions', 'Simple Kundli', 'Marriage compatibility Kundli', 'Prepared personally for you'] },
    ],
    promiseEyebrow: 'BHALALA TRADERS · BHAVNAGAR',
    promiseTitle: 'Your work. Our responsibility.',
    promiseDescription: 'From filling forms to printing — one reliable place for your needs.',
    orderEyebrow: 'COMPUTER KUNDLI · ONLINE ORDER',
    orderTitleFirst: 'Order your Kundli',
    orderTitleSecond: 'online.',
    orderDescription: 'Share your birth details and choose a package. Bhalala Traders will prepare your Kundli after payment.',
    birthDetails: 'Birth details',
    birthHint: 'Please enter accurate details.',
    fullName: 'Full name',
    namePlaceholder: 'Name to print on the Kundli',
    cityPlaceholder: 'e.g. Bhavnagar',
    statePlaceholder: 'e.g. Gujarat',
    dateOfBirth: 'Date of birth',
    timeOfBirth: 'Time of birth',
    birthTimeHint: 'Local time at your birthplace',
    gender: 'Gender',
    selectGender: 'Select',
    genderFemale: 'Female',
    genderMale: 'Male',
    genderOther: 'Other',
    genderPreferNot: 'Prefer not to say',
    city: 'Birth city',
    state: 'District / state',
    country: 'Country',
    contactDetails: 'Contact details',
    contactHint: 'For order updates.',
    email: 'Email address',
    whatsappNumber: 'WhatsApp number',
    consent: 'I agree to share these details to prepare my Kundli.',
    payNow: 'Pay securely',
    preparingPayment: 'Preparing payment…',
    securePayment: 'Secure payment by Razorpay · Your details stay private.',
    packagesEyebrow: 'KUNDLI PACKAGES',
    packagesHint: 'Choose the package that suits you.',
    loadingPackages: 'Loading Kundli packages…',
    noPackagesTitle: 'Kundli services',
    noPackagesText: 'Contact or visit our shop for package details.',
    visitShop: 'Visit our shop',
    packageTag: 'BHAVNAGAR · COMPUTER KUNDLI',
    orderType: 'KUNDLI',
    packageDescription: 'A personal Kundli prepared by computer.',
    orderId: 'Your Bhalala Traders order ID',
    checkOrder: 'Check your order',
    kundliPromiseTitle: 'Bhalala Traders · Bhavnagar',
    kundliPromiseText: 'Prepared using your exact birth time and location.',
    adminEyebrow: 'ADMIN WORKSPACE',
    adminWelcome: 'Welcome back.',
    adminDescription: 'Sign in to manage orders, packages and customer deliveries.',
    username: 'Username',
    password: 'Password',
    signIn: 'Sign in to workspace',
    signingIn: 'Signing in…',
    customerEyebrow: 'YOUR PERSONAL SPACE',
    customerWelcome: 'Welcome.',
    customerDescription: 'Enter the one-time code sent to your checkout email.',
    sendCode: 'Email me a sign-in code',
    sendingCode: 'Sending code…',
    codeLabel: 'Six-digit code',
    verifyCode: 'Verify and view my orders',
    verifyingCode: 'Verifying code…',
    resendCode: 'Send a new code',
    backHome: '← Back to Bhalala Traders',
    customerPortalEyebrow: 'YOUR PERSONAL SPACE',
    customerPortalTitle: 'Your orders, all in one place.',
    customerPortalDescription: 'Track your Kundli and download it when it’s ready.',
    loadingOrders: 'Loading your order details…',
    noReadings: 'No orders yet',
    noReadingsDescription: 'Your orders will appear here.',
    placed: 'Placed',
    delivered: 'Delivered',
    preparing: 'Preparing',
    statusPaid: 'Paid',
    statusPending: 'Pending',
    statusFailed: 'Failed',
    statusSent: 'Sent',
    download: 'Download PDF',
    downloading: 'Preparing…',
    adminPortalEyebrow: 'ADMIN WORKSPACE',
    adminPortalTitle: 'Manage orders and services.',
    adminPortalDescription: 'Review customer orders, manage packages and send Kundlis.',
    allOrders: 'ALL ORDERS',
    allOrdersNote: 'Across every package',
    paidOrders: 'PAID ORDERS',
    paidOrdersNote: 'Ready to be prepared',
    awaitingDelivery: 'AWAITING DELIVERY',
    awaitingDeliveryNote: 'Paid, not yet sent',
    livePackages: 'LIVE PACKAGES',
    livePackagesNote: 'Available to customers',
    refresh: '↻ Refresh',
    customerOrders: 'CUSTOMER ORDERS',
    ordersTitle: 'Orders',
    emptyOrdersTitle: 'No orders yet',
    emptyOrdersText: 'New customer orders will appear here.',
    orderColumn: 'ORDER',
    customerColumn: 'CUSTOMER',
    birthColumn: 'BIRTH DETAILS',
    paymentColumn: 'PAYMENT',
    deliveryColumn: 'DELIVERY',
    actionColumn: 'ACTION',
    pdfAttached: 'PDF attached',
    uploadPdf: 'Upload PDF',
    uploadingPdf: 'Uploading PDF…',
    replacePdf: 'Replace PDF',
    deletePdf: 'Delete PDF',
    deletingPdf: 'Deleting PDF…',
    deletePdfConfirm: 'Delete this order’s Kundli PDF? The customer will no longer be able to download it.',
    pdfUploaded: 'Kundli PDF uploaded.',
    pdfDeleted: 'Kundli PDF deleted.',
    markSent: 'Mark sent',
    complete: 'Complete ✓',
    awaitingPayment: 'Awaiting payment',
    packagesTitle: 'Kundli packages',
    packagesAdminEyebrow: 'WHAT CUSTOMERS CAN CHOOSE',
    startPackagesTitle: 'No packages yet',
    startPackagesText: 'Create a Kundli package for customers.',
    addPackage: 'Add a package',
    editPackage: 'Edit package',
    packageName: 'Package name',
    packageDetails: 'Short description',
    packagePrice: 'Price in rupees',
    available: 'Available to customers',
    saveChanges: 'Save changes',
    saving: 'Saving…',
    createPackage: 'Create package',
    cancel: 'Cancel',
    delete: 'Delete',
    live: 'Live',
    hidden: 'Hidden',
    copyOrderId: 'Copy full ID',
    footerLine: 'Forms · Print · Kundli — all in one place.',
    footerAddress: 'High Court Road · Bhavnagar',
    footerAccount: 'Customer sign in',
  },
  hi: {
    changeLanguage: 'भाषा बदलें',
    brandTagline: 'ऑनलाइन फॉर्म · प्रिंट · कुंडली',
    ordersNav: 'मेरे ऑर्डर',
    signOut: 'साइन आउट',
    customerAccount: 'आपका खाता',
    heroLocation: 'हाई कोर्ट रोड · भावनगर',
    heroPromise: 'तेज़ · आसान · भरोसेमंद',
    heroKicker: 'आपकी सभी ऑनलाइन जरूरतों के लिए',
    heroTitleFirst: 'सरकारी फॉर्म से',
    heroTitleSecond: 'कुंडली तक।',
    heroDescription: 'सरकारी योजनाएँ, परीक्षा फॉर्म, दस्तावेज़ प्रिंट, कलर कॉपी और कुंडली सेवा — सब एक ही जगह।',
    servicesLink: 'हमारी सेवाएँ देखें',
    kundliLink: 'कुंडली ऑनलाइन ऑर्डर करें',
    callUs: 'कॉल करें',
    whatsappUs: 'WhatsApp करें',
    servicesEyebrow: 'हमारी सेवाएँ',
    servicesTitleFirst: 'कई सेवाएँ।',
    servicesTitleSecond: 'एक भरोसेमंद पता।',
    servicesDescription: 'फॉर्म, दस्तावेज़ और प्रिंट के काम में सहायता — आसानी से, एक ही जगह।',
    services: [
      { title: 'ऑनलाइन फॉर्म', subtitle: 'ऑनलाइन आवेदन', items: ['सरकारी परीक्षा और योजना फॉर्म', 'MKBU एडमिशन और परीक्षा फॉर्म', 'विवाह पंजीकरण · उद्यम पंजीकरण', 'कुंवरबाई मामेरू योजना'] },
      { title: 'दस्तावेज़ और प्रमाणपत्र', subtitle: 'दस्तावेज़ सेवाएँ', items: ['आय प्रमाणपत्र · पुलिस क्लियरेंस', 'ड्राइविंग लाइसेंस · पासपोर्ट फॉर्म', 'दिव्यांग प्रमाणपत्र और पास', '7/12, 8-A और प्रॉपर्टी कार्ड'] },
      { title: 'प्रिंट और ज़ेरॉक्स', subtitle: 'प्रिंट · कॉपी · फोटो', items: ['कलर और ब्लैक-एंड-व्हाइट प्रिंट', 'आधार, पैन और आयुष्मान कार्ड प्रिंट', 'पासपोर्ट साइज़ फोटो', 'लैमिनेशन और PVC कार्ड'] },
      { title: 'कुंडली सेवा', subtitle: 'कंप्यूटर कुंडली', items: ['फलादेश के साथ संपूर्ण कुंडली', 'साधारण कुंडली', 'विवाह मिलान कुंडली', 'आपके लिए विशेष रूप से तैयार'] },
    ],
    promiseEyebrow: 'भालाला ट्रेडर्स · भावनगर',
    promiseTitle: 'आपका काम। हमारी ज़िम्मेदारी।',
    promiseDescription: 'फॉर्म भरने से लेकर प्रिंट तक — आपकी ज़रूरतों के लिए एक भरोसेमंद जगह।',
    orderEyebrow: 'कंप्यूटर कुंडली · ऑनलाइन ऑर्डर',
    orderTitleFirst: 'अपनी कुंडली',
    orderTitleSecond: 'ऑनलाइन ऑर्डर करें।',
    orderDescription: 'जन्म विवरण दें और पैकेज चुनें। भुगतान के बाद भालाला ट्रेडर्स आपकी कुंडली तैयार करेगा।',
    birthDetails: 'जन्म विवरण',
    birthHint: 'कृपया सही जानकारी भरें।',
    fullName: 'पूरा नाम',
    namePlaceholder: 'कुंडली पर छापने के लिए नाम',
    cityPlaceholder: 'जैसे भावनगर',
    statePlaceholder: 'जैसे गुजरात',
    dateOfBirth: 'जन्म तारीख',
    timeOfBirth: 'जन्म समय',
    birthTimeHint: 'जन्म स्थान का स्थानीय समय',
    gender: 'लिंग',
    selectGender: 'चुनें',
    genderFemale: 'महिला',
    genderMale: 'पुरुष',
    genderOther: 'अन्य',
    genderPreferNot: 'बताना नहीं चाहते',
    city: 'जन्म शहर',
    state: 'ज़िला / राज्य',
    country: 'देश',
    contactDetails: 'संपर्क विवरण',
    contactHint: 'ऑर्डर अपडेट के लिए।',
    email: 'ईमेल पता',
    whatsappNumber: 'WhatsApp नंबर',
    consent: 'मैं अपनी कुंडली तैयार करने के लिए ये विवरण साझा करने की सहमति देता/देती हूँ।',
    payNow: 'सुरक्षित भुगतान करें',
    preparingPayment: 'भुगतान तैयार हो रहा है…',
    securePayment: 'Razorpay से सुरक्षित भुगतान · आपकी जानकारी निजी रहेगी।',
    packagesEyebrow: 'कुंडली पैकेज',
    packagesHint: 'अपनी ज़रूरत के अनुसार चुनें।',
    loadingPackages: 'कुंडली पैकेज लोड हो रहे हैं…',
    noPackagesTitle: 'कुंडली सेवा',
    noPackagesText: 'पैकेज की जानकारी के लिए दुकान पर संपर्क करें।',
    visitShop: 'हमारी दुकान पर आएँ',
    packageTag: 'भावनगर · कंप्यूटर कुंडली',
    orderType: 'कुंडली',
    packageDescription: 'कंप्यूटर से तैयार की गई व्यक्तिगत कुंडली।',
    orderId: 'आपका भालाला ट्रेडर्स ऑर्डर ID',
    checkOrder: 'ऑर्डर देखें',
    kundliPromiseTitle: 'भालाला ट्रेडर्स · भावनगर',
    kundliPromiseText: 'आपके सही जन्म समय और स्थान के अनुसार तैयार।',
    adminEyebrow: 'एडमिन वर्कस्पेस',
    adminWelcome: 'वापस स्वागत है।',
    adminDescription: 'ऑर्डर, पैकेज और ग्राहक डिलीवरी प्रबंधित करने के लिए साइन इन करें।',
    username: 'यूज़रनेम',
    password: 'पासवर्ड',
    signIn: 'वर्कस्पेस में साइन इन',
    signingIn: 'साइन इन हो रहा है…',
    customerEyebrow: 'आपकी निजी जगह',
    customerWelcome: 'आपका स्वागत है।',
    customerDescription: 'चेकआउट के ईमेल पर भेजा गया एक बार का कोड दर्ज करें।',
    sendCode: 'ईमेल पर साइन-इन कोड भेजें',
    sendingCode: 'कोड भेजा जा रहा है…',
    codeLabel: 'छह अंकों का कोड',
    verifyCode: 'कोड सत्यापित करें और ऑर्डर देखें',
    verifyingCode: 'कोड सत्यापित हो रहा है…',
    resendCode: 'नया कोड भेजें',
    backHome: '← भालाला ट्रेडर्स पर वापस जाएँ',
    customerPortalEyebrow: 'आपकी निजी जगह',
    customerPortalTitle: 'आपके ऑर्डर, एक ही जगह।',
    customerPortalDescription: 'कुंडली की स्थिति देखें और तैयार होने पर डाउनलोड करें।',
    loadingOrders: 'ऑर्डर विवरण लोड हो रहे हैं…',
    noReadings: 'अभी कोई ऑर्डर नहीं',
    noReadingsDescription: 'आपके ऑर्डर यहाँ दिखाई देंगे।',
    placed: 'ऑर्डर तारीख',
    delivered: 'भेज दिया गया',
    preparing: 'तैयार हो रहा है',
    statusPaid: 'भुगतान हुआ',
    statusPending: 'लंबित',
    statusFailed: 'विफल',
    statusSent: 'भेज दिया गया',
    download: 'PDF डाउनलोड',
    downloading: 'तैयार हो रहा है…',
    adminPortalEyebrow: 'एडमिन वर्कस्पेस',
    adminPortalTitle: 'ऑर्डर और सेवाएँ प्रबंधित करें।',
    adminPortalDescription: 'ग्राहक ऑर्डर देखें, पैकेज प्रबंधित करें और कुंडली भेजें।',
    allOrders: 'कुल ऑर्डर',
    allOrdersNote: 'सभी पैकेज के ऑर्डर',
    paidOrders: 'भुगतान हुए',
    paidOrdersNote: 'तैयार किए जाने हैं',
    awaitingDelivery: 'भेजना बाकी',
    awaitingDeliveryNote: 'भुगतान हुआ, भेजना बाकी',
    livePackages: 'चालू पैकेज',
    livePackagesNote: 'ग्राहकों के लिए उपलब्ध',
    refresh: '↻ रीफ़्रेश',
    customerOrders: 'ग्राहक ऑर्डर',
    ordersTitle: 'ऑर्डर',
    emptyOrdersTitle: 'अभी कोई ऑर्डर नहीं',
    emptyOrdersText: 'नए ग्राहक ऑर्डर यहाँ दिखाई देंगे।',
    orderColumn: 'ऑर्डर',
    customerColumn: 'ग्राहक',
    birthColumn: 'जन्म विवरण',
    paymentColumn: 'भुगतान',
    deliveryColumn: 'डिलीवरी',
    actionColumn: 'कार्रवाई',
    pdfAttached: 'PDF संलग्न',
    uploadPdf: 'PDF अपलोड',
    uploadingPdf: 'PDF अपलोड हो रही है…',
    replacePdf: 'PDF बदलें',
    deletePdf: 'PDF हटाएँ',
    deletingPdf: 'PDF हटाई जा रही है…',
    deletePdfConfirm: 'इस ऑर्डर की कुंडली PDF हटाएँ? ग्राहक इसे डाउनलोड नहीं कर पाएगा।',
    pdfUploaded: 'कुंडली PDF अपलोड हो गई।',
    pdfDeleted: 'कुंडली PDF हटा दी गई।',
    markSent: 'भेजा गया चिह्नित करें',
    complete: 'पूरा ✓',
    awaitingPayment: 'भुगतान की प्रतीक्षा',
    packagesTitle: 'कुंडली पैकेज',
    packagesAdminEyebrow: 'ग्राहकों के विकल्प',
    startPackagesTitle: 'अभी कोई पैकेज नहीं',
    startPackagesText: 'ग्राहकों के लिए कुंडली पैकेज बनाएँ।',
    addPackage: 'पैकेज जोड़ें',
    editPackage: 'पैकेज संपादित करें',
    packageName: 'पैकेज का नाम',
    packageDetails: 'संक्षिप्त विवरण',
    packagePrice: 'कीमत (रुपये)',
    available: 'ग्राहकों के लिए उपलब्ध',
    saveChanges: 'बदलाव सहेजें',
    saving: 'सहेजा जा रहा है…',
    createPackage: 'पैकेज बनाएँ',
    cancel: 'रद्द करें',
    delete: 'हटाएँ',
    live: 'चालू',
    hidden: 'छिपा हुआ',
    copyOrderId: 'पूरा ID कॉपी करें',
    footerLine: 'फॉर्म · प्रिंट · कुंडली — सब एक ही जगह।',
    footerAddress: 'हाई कोर्ट रोड · भावनगर',
    footerAccount: 'ग्राहक साइन इन',
  },
};
