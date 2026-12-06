/* بيرانا بلس — core: state, i18n, router, helpers */

export const APP = {
  brand: { ar: 'بيرانا بلس', lat: 'PIRANA PLUS', tag_ar: 'خدمات متكاملة', tag_en: 'General & Integrated Services' },
  version: '1.0'
};

/* ---------------- i18n ---------------- */
const DICT = {
  ar: {
    home: 'الرئيسية', orders: 'طلباتي', shop: 'السوق', work: 'شغل', account: 'حسابي',
    services: 'خدماتنا', all_services: 'كل الخدمات',
    book: 'اطلب خدمة', track: 'تابع طلبك',
    hero_kicker: 'بيروت · لبنان',
    hero_h1: 'كل الخدمات اللي بتحتاجها،<br><em>بمكان واحد</em>.',
    hero_p: 'تنظيف، مساج، صيانة، توصيل، مطاعم، استشارات وأكتر — اطلب من التطبيق وتابع طلبك خطوة بخطوة.',
    hero_stat1: 'خدمة', hero_stat2: 'مناطق', hero_stat3: 'دعم',
    step1: 'اختار الخدمة', step1p: 'حدّد الخدمة والمنطقة والوقت.',
    step2: 'منوصلك بعاملة', step2p: 'منختار أقرب عاملة متاحة إلك.',
    step3: 'تابع وتقييم', step3p: 'تابع الحالة لحد ما تخلص الخدمة.',
    how: 'كيف بيمشي الطلب',
    shop_kicker: 'سوق بيرانا', shop_p: 'منتجات من بائعين موثوقين، مع توصيل من أسطول الشركة.',
    shop_cta: 'تصفّح السوق',
    worker_cta: 'سجّلي كعاملة', worker_p: 'اشتغلي مع بيرانا: اختاري خدماتك ومناطقك وأوقاتك.',
    seller_cta: 'بِع منتجاتك', seller_p: 'افتح متجرك داخل التطبيق، والعمولة على البيع المكتمل بس.',
    send: 'إرسال', next: 'التالي', back: 'رجوع', cancel: 'إلغاء', save: 'حفظ',
    confirm: 'تأكيد', done: 'تم', act_delivered: 'تم التسليم', close: 'إغلاق', edit: 'تعديل',
    service: 'الخدمة', area: 'المنطقة', date: 'التاريخ', time: 'الوقت',
    address: 'العنوان بالتفصيل', notes: 'ملاحظات', phone: 'رقم الموبايل', username: 'اسم المستخدم', admin_login: 'دخول الإدارة', name: 'الاسم',
    pin: 'رمز الدخول (4 أرقام)', password: 'كلمة المرور',
    login: 'دخول', signup: 'حساب جديد', logout: 'خروج',
    login_p: 'دخول برقم الموبايل والرمز السري.',
    signup_p: 'سجّل برقم موبايلك ورمز سري من 4 أرقام.',
    have_account: 'عندك حساب؟ دخول', no_account: 'ما عندك حساب؟ سجّل',
    choose_service: 'اختار الخدمة', details: 'التفاصيل', review: 'تأكيد الطلب',
    step: 'خطوة', of: 'من',
    submit_request: 'أرسل الطلب',
    request_sent: 'وصلنا طلبك',
    request_sent_p: 'منتابع طلبك ومنوصلك بعاملة مناسبة بأقرب وقت.',
    request_code: 'رقم الطلب',
    track_now: 'تابع الطلب',
    status: 'الحالة',
    st_new: 'جديد', st_routing: 'عم نختار عاملة', st_assigned: 'تم التعيين',
    st_accepted: 'العاملة أكّدت', st_onway: 'بالطريق', st_arrived: 'وصلت عالموقع', st_working: 'بلّشت الشغل', st_done: 'خلصت', st_cancelled: 'ملغي',
    job_progress: 'تقدّم الخدمة', act_onway: 'أنا بالطريق', act_arrived: 'وصلت عالموقع', act_start: 'بلّشت الشغل', act_finish: 'خلّصت الشغل',
    st_placed: 'تم الطلب', st_confirmed: 'مؤكد', st_delivered: 'تم التوصيل', st_completed: 'مكتمل',
    st_pending: 'بانتظار المراجعة', st_approved: 'مقبول', st_rejected: 'مرفوض',
    st_active: 'معروض بالسوق', st_hidden: 'مخفي من السوق', products_admin: 'المنتجات',
    none: 'ما في شي هلق', no_requests: 'ما عندك طلبات بعد',
    analytics: 'الزيارات', visitors_today: 'زوار اليوم', page_views_today: 'مشاهدات اليوم',
    visitors_week: 'زوار آخر 7 أيام', page_views_week: 'مشاهدات آخر 7 أيام',
    reached_signup: 'وصلوا لشاشة التسجيل', completed_signup: 'كمّلوا التسجيل',
    pages_opened: 'الصفحات المفتوحة', requests_today: 'طلبات اليوم',
    workers_page: 'العاملات', workers_public: 'العاملات المتاحات',
    workers_empty: 'ما في عاملات منشورين هلق', workers_empty_p: 'سجّلي كعاملة ومنعرض ملفك هون.',
    guest_name_phone: 'اسمك ورقمك بس، ومنفتحلك حساب تلقائياً وتقدر تتابع طلبك فيه.',
    your_pin: 'رمز الدخول الخاص فيك', your_pin_p: 'احتفظ فيه — بتستخدمه مع رقمك للدخول ومتابعة الطلب.',
    phone_registered: 'الرقم مسجّل من قبل', phone_registered_p: 'سجّل دخولك بنفس الرقم والرمز، ومنكمّل طلبك.',
    market_opening: 'السوق لسا عم يفتح', services_ready: 'بس الخدمات جاهزة هلق',
    services_ready_p: 'اطلب خدمة ومنوصلك بعاملة بأقرب وقت.',
    empty_shop: 'السوق فاضي هلق',
    required: 'لازم تعبّي الحقول المطلوبة',
    bad_pin: 'الرمز السري غلط',
    pin_len: 'الرمز السري لازم 4 أرقام',
    phone_bad: 'رقم الموبايل غير صحيح',
    phone_exists: 'الرقم مسجّل من قبل — جرّب الدخول',
    welcome: 'أهلاً فيك',
    commission: 'العمولة', total: 'المجموع', price: 'السعر', qty: 'الكمية',
    delivery: 'التوصيل', subtotal: 'المجموع الفرعي', payment: 'طريقة الدفع',
    cash: 'كاش عند الاستلام', transfer: 'حوالة / تحويل',
    fleet: 'توصيل من أسطول الشركة', pickup: 'استلام شخصي',
    order_now: 'اطلب هلق', buy: 'شراء',
    my_orders: 'طلباتي', my_requests: 'طلبات الخدمات',
    ledger: 'حسابي مع الشركة', owed: 'المستحق', gross: 'الإجمالي',
    worker_mode: 'وضع العاملة', seller_mode: 'وضع البائع', customer_mode: 'وضع الزبون',
    modes: 'أوضاعي', become_worker: 'سجّلي كعاملة', become_seller: 'افتح متجر',
    worker_apply_p: 'عبّي معلوماتك، ومنراجع طلبك وبنوافق عليك.',
    your_services: 'الخدمات اللي بتقدميها', your_areas: 'المناطق اللي بتغطيها',
    price_note: 'سعرك التقديري', availability: 'أوقاتك المتاحة',
    docs: 'أوراق ثبوتية (هوية / شهادة)', docs_hint: 'صورة أو PDF، لحد 2 ميغا',
    submit_application: 'أرسل الطلب',
    application_sent: 'وصلنا طلبك',
    application_sent_p: 'منراجع طلبك وبنتواصل معك على نفس الرقم.',
    pending_review: 'طلبك قيد المراجعة',
    offers: 'عروض شغل جديدة', accept: 'قبول', decline: 'رفض',
    offer_expires: 'بينتهي بعد', my_jobs: 'شغلي',
    shop_name: 'اسم المتجر', seller_apply_p: 'افتح متجرك وابدأ ببيع منتجاتك.',
    add_product: 'أضف منتج', product_title: 'اسم المنتج', description: 'الوصف',
    photos: 'صور المنتج', photos_mine: 'صورك', stock: 'الكمية المتوفرة', my_products: 'منتجاتي',
    review_one: 'تقييم', review_many: 'تقييمات',
    seller_orders: 'طلبات المتجر', shipments: 'شحناتي', import_shipment: 'شحن بضاعة',
    stage: 'المرحلة', shipment_stages: 'مراحل الشحن',
    origin: 'من', destination: 'إلى', mode: 'نوع الشحن', sea: 'بحر', land: 'بر', air: 'جو',
    weight: 'الوزن', goods: 'وصف البضاعة', request_shipment: 'اطلب شحن',
    admin: 'لوحة الإدارة', admin_p: 'كل شي بمكان واحد',
    open_requests: 'طلبات مفتوحة', pending_workers: 'عاملات بانتظار', orders_today: 'طلبات اليوم', commission_due: 'عمولات',
    assign: 'تعيين عاملة', unassigned: 'غير معيّن', choose_worker: 'اختار عاملة',
    set_price: 'سعر الخدمة', set_rate: 'نسبة العمولة %',
    settings: 'الإعدادات', commission_service: 'عمولة الخدمات %', commission_product: 'عمولة السوق %',
    delivery_base: 'أجرة التوصيل الأساسية', offer_window: 'مهلة قبول العرض (دقائق)',
    save_settings: 'حفظ الإعدادات', saved: 'تم الحفظ',
    approve: 'قبول', reject: 'رفض', approve_seller: 'قبول المتجر',
    no_access: 'ما عندك صلاحية', back_home: 'رجوع للرئيسية',
    loading: 'عم نحمل...', net: 'الصافي', rate: 'النسبة',
    contact: 'تواصل', call: 'اتصال', whatsapp: 'واتساب',
    optional: 'اختياري', today: 'اليوم', tomorrow: 'بكرا',
    select: 'اختار', all: 'الكل', search: 'بحث',
    view: 'عرض', details_title: 'تفاصيل الطلب',
    worker: 'العاملة', not_assigned: 'ما تم التعيين بعد',
    qty_avail: 'متوفر', out_of_stock: 'خلص من المخزون',
    confirm_order: 'تأكيد الطلب', order_placed: 'تم الطلب',
    order_placed_p: 'منتواصل معك لتأكيد التوصيل.',
    your_share: 'حسابك', company_share: 'عمولة الشركة',
    notifications: 'الإشعارات', no_notifications: 'ما في إشعارات بعد', mark_all_read: 'علّم الكل مقروء',
    rate_worker: 'قيّم العاملة', rate_seller: 'قيّم البايع', your_rating: 'تقييمك',
    rating_sent: 'شكراً! تقييمك انحفظ.', comment: 'ملاحظة (اختياري)', send_review: 'أرسل التقييم',
    points_card: 'بطاقة النقاط', points: 'نقطة', points_hint: 'كل دولار بتصرفه مع بيرانا بيجيبلك نقطة.', my_points: 'نقاطي',
    search_products: 'دوّر على منتج أو متجر', sort_new: 'الأحدث', sort_price_low: 'الأرخص أولاً', sort_price_high: 'الأغلى أولاً',
    sort_top: 'الأكثر طلباً', sort_rating: 'الأعلى تقييماً',
    delivery_cost: 'أجرة التوصيل', total_to_pay: 'المجموع الكلي',
    delivery_unset: 'أجرة التوصيل بتحددها الشركة حسب المنطقة، ومنتواصل معك للتأكيد.',
    add_photos: 'أضف صور', uploading: 'عم نرفع الصور...', photo_remove: 'حذف',
    worker_profile: 'ملف العاملة', reviews: 'التقييمات', no_reviews: 'ما في تقييمات بعد',
    bio: 'نبذة عنك', save_profile: 'حفظ الملف', my_profile: 'ملفي',
    most_requested: 'أكتر الخدمات طلباً', top_workers: 'أفضل العاملات', jobs_done: 'خدمة منجزة',
    chat: 'محادثة', from_price: 'من',
    new_badge: 'جديد', copy: 'نسخ', copied: 'تم النسخ',
    lang_switch: 'EN',
    err_generic: 'صار في مشكلة، جرّب مرة تانية'
  },
  en: {
    home: 'Home', orders: 'My orders', shop: 'Shop', work: 'Work', account: 'Account',
    services: 'Our services', all_services: 'All services',
    book: 'Request a service', track: 'Track request',
    hero_kicker: 'Beirut · Lebanon',
    hero_h1: 'Every service you need,<br><em>in one place</em>.',
    hero_p: 'Cleaning, massage, maintenance, delivery, restaurants, consultations and more — request from the app and follow it step by step.',
    hero_stat1: 'services', hero_stat2: 'areas', hero_stat3: 'support',
    step1: 'Pick a service', step1p: 'Choose the service, area and time.',
    step2: 'We send a provider', step2p: 'The nearest available provider gets the offer.',
    step3: 'Track & rate', step3p: 'Follow the status until the job is done.',
    how: 'How it works',
    shop_kicker: 'Pirana market', shop_p: 'Products from approved sellers, delivered by the company fleet.',
    shop_cta: 'Browse the market',
    worker_cta: 'Register as a provider', worker_p: 'Work with Pirana: set your services, areas and hours.',
    seller_cta: 'Sell your products', seller_p: 'Open your shop in the app. Commission only when an order completes.',
    send: 'Send', next: 'Next', back: 'Back', cancel: 'Cancel', save: 'Save',
    confirm: 'Confirm', done: 'Done', act_delivered: 'Mark delivered', close: 'Close', edit: 'Edit',
    service: 'Service', area: 'Area', date: 'Date', time: 'Time',
    address: 'Full address', notes: 'Notes', phone: 'Mobile number', username: 'Username', admin_login: 'Admin sign in', name: 'Name',
    pin: 'Access PIN (4 digits)', password: 'Password',
    login: 'Sign in', signup: 'Create account', logout: 'Sign out',
    login_p: 'Sign in with your mobile number and PIN.',
    signup_p: 'Register with your mobile number and a 4-digit PIN.',
    have_account: 'Have an account? Sign in', no_account: 'No account? Register',
    choose_service: 'Choose service', details: 'Details', review: 'Review',
    step: 'Step', of: 'of',
    submit_request: 'Send request',
    request_sent: 'Request received',
    request_sent_p: 'We are matching your request with a provider now.',
    request_code: 'Request number',
    track_now: 'Track request',
    status: 'Status',
    st_new: 'New', st_routing: 'Matching a provider', st_assigned: 'Assigned',
    st_accepted: 'Provider confirmed', st_onway: 'On the way', st_arrived: 'Arrived on site', st_working: 'Work started', st_done: 'Completed', st_cancelled: 'Cancelled',
    job_progress: 'Job progress', act_onway: 'I am on my way', act_arrived: 'I have arrived', act_start: 'Start work', act_finish: 'Finish work',
    st_placed: 'Placed', st_confirmed: 'Confirmed', st_delivered: 'Delivered', st_completed: 'Completed',
    st_pending: 'Under review', st_approved: 'Approved', st_rejected: 'Rejected',
    st_active: 'Listed', st_hidden: 'Hidden from market', products_admin: 'Products',
    none: 'Nothing here yet', no_requests: 'No requests yet',
    analytics: 'Visits', visitors_today: 'Visitors today', page_views_today: 'Page views today',
    visitors_week: 'Visitors, last 7 days', page_views_week: 'Page views, last 7 days',
    reached_signup: 'Reached signup', completed_signup: 'Completed signup',
    pages_opened: 'Pages opened', requests_today: 'Requests today',
    workers_page: 'Workers', workers_public: 'Available workers',
    workers_empty: 'No workers listed yet', workers_empty_p: 'Sign up as a worker and your profile appears here.',
    guest_name_phone: 'Just your name and number - we open your account and you follow the request from it.',
    your_pin: 'Your sign-in PIN', your_pin_p: 'Keep it - with your number it signs you in and tracks the request.',
    phone_registered: 'Number already registered', phone_registered_p: 'Sign in with that number and PIN and we finish your request.',
    market_opening: 'The market is just opening', services_ready: 'The services are ready now',
    services_ready_p: 'Request a service and we send a worker.',
    empty_shop: 'The market is empty',
    required: 'Please fill the required fields',
    bad_pin: 'Wrong PIN',
    pin_len: 'PIN must be 4 digits',
    phone_bad: 'Invalid mobile number',
    phone_exists: 'Number already registered — sign in',
    welcome: 'Welcome',
    commission: 'Commission', total: 'Total', price: 'Price', qty: 'Qty',
    delivery: 'Delivery', subtotal: 'Subtotal', payment: 'Payment method',
    cash: 'Cash on delivery', transfer: 'Transfer',
    fleet: 'Company fleet delivery', pickup: 'Pickup',
    order_now: 'Order now', buy: 'Buy',
    my_orders: 'My orders', my_requests: 'Service requests',
    ledger: 'My account with Pirana', owed: 'Net owed', gross: 'Gross',
    worker_mode: 'Provider mode', seller_mode: 'Seller mode', customer_mode: 'Customer mode',
    modes: 'My modes', become_worker: 'Register as provider', become_seller: 'Open a shop',
    worker_apply_p: 'Fill in your details and we will review your application.',
    your_services: 'Services you offer', your_areas: 'Areas you cover',
    price_note: 'Your indicative price', availability: 'Your availability',
    docs: 'Documents (ID / certificate)', docs_hint: 'Image or PDF, up to 2 MB',
    submit_application: 'Send application',
    application_sent: 'Application received',
    application_sent_p: 'We will review it and contact you on this number.',
    pending_review: 'Your application is under review',
    offers: 'New job offers', accept: 'Accept', decline: 'Decline',
    offer_expires: 'Expires in', my_jobs: 'My jobs',
    shop_name: 'Shop name', seller_apply_p: 'Open your shop and start selling.',
    add_product: 'Add product', product_title: 'Product name', description: 'Description',
    photos: 'Product photos', photos_mine: 'Your photos', stock: 'Available quantity', my_products: 'My products',
    review_one: 'review', review_many: 'reviews',
    seller_orders: 'Shop orders', shipments: 'My shipments', import_shipment: 'Ship stock',
    stage: 'Stage', shipment_stages: 'Shipment stages',
    origin: 'From', destination: 'To', mode: 'Mode', sea: 'Sea', land: 'Land', air: 'Air',
    weight: 'Weight', goods: 'Goods', request_shipment: 'Request shipping',
    admin: 'Admin console', admin_p: 'Everything in one place',
    open_requests: 'Open requests', pending_workers: 'Pending providers', orders_today: 'Orders today', commission_due: 'Commission',
    assign: 'Assign provider', unassigned: 'Unassigned', choose_worker: 'Choose a provider',
    set_price: 'Service price', set_rate: 'Commission rate %',
    settings: 'Settings', commission_service: 'Service commission %', commission_product: 'Market commission %',
    delivery_base: 'Base delivery fee', offer_window: 'Offer accept window (min)',
    save_settings: 'Save settings', saved: 'Saved',
    approve: 'Approve', reject: 'Reject', approve_seller: 'Approve shop',
    no_access: 'No access', back_home: 'Back home',
    loading: 'Loading...', net: 'Net', rate: 'Rate',
    contact: 'Contact', call: 'Call', whatsapp: 'WhatsApp',
    optional: 'optional', today: 'Today', tomorrow: 'Tomorrow',
    select: 'Select', all: 'All', search: 'Search',
    view: 'View', details_title: 'Request details',
    worker: 'Provider', not_assigned: 'Not assigned yet',
    qty_avail: 'in stock', out_of_stock: 'Out of stock',
    confirm_order: 'Confirm order', order_placed: 'Order placed',
    order_placed_p: 'We will contact you to confirm delivery.',
    your_share: 'Your share', company_share: 'Company commission',
    notifications: 'Notifications', no_notifications: 'No notifications yet', mark_all_read: 'Mark all read',
    rate_worker: 'Rate the provider', rate_seller: 'Rate the seller', your_rating: 'Your rating',
    rating_sent: 'Thanks, your rating is saved.', comment: 'Comment (optional)', send_review: 'Send rating',
    points_card: 'Points card', points: 'points', points_hint: 'Every dollar you spend with Pirana earns a point.', my_points: 'My points',
    search_products: 'Search a product or shop', sort_new: 'Newest', sort_price_low: 'Cheapest', sort_price_high: 'Priciest',
    sort_top: 'Most ordered', sort_rating: 'Top rated',
    delivery_cost: 'Delivery fee', total_to_pay: 'Total',
    delivery_unset: 'The company sets the delivery fee per area and will confirm with you.',
    add_photos: 'Add photos', uploading: 'Uploading...', photo_remove: 'Remove',
    worker_profile: 'Provider profile', reviews: 'Reviews', no_reviews: 'No reviews yet',
    bio: 'About you', save_profile: 'Save profile', my_profile: 'My profile',
    most_requested: 'Most requested services', top_workers: 'Top providers', jobs_done: 'jobs done',
    chat: 'Chat', from_price: 'from',
    new_badge: 'New', copy: 'Copy', copied: 'Copied',
    lang_switch: 'ع',
    err_generic: 'Something went wrong, try again'
  }
};

export const S = {
  lang: localStorage.getItem('pirana_lang') || 'ar',
  token: localStorage.getItem('pirana_token') || null,
  account: null,
  catalog: null,
  route: '',
};

export function t(k) {
  const d = DICT[S.lang] || DICT.ar;
  return (k in d) ? d[k] : (DICT.ar[k] || k);
}
export function setLang(l) {
  S.lang = l;
  localStorage.setItem('pirana_lang', l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = l === 'ar' ? 'rtl' : 'ltr';
}
export const isAr = () => S.lang === 'ar';

/* ---------------- helpers ---------------- */
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const money = (n) => {
  if (n === null || n === undefined || n === '') return '—';
  const v = Number(n);
  if (!isFinite(v)) return '—';
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 });
};
const MONTHS_AR = ['كانون الثاني', 'شباط', 'آذار', 'نيسان', 'أيار', 'حزيران', 'تموز', 'آب', 'أيلول', 'تشرين الأول', 'تشرين الثاني', 'كانون الأول'];
const DAYS_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
export function fmtDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return esc(iso);
  if (isAr()) return `${DAYS_AR[d.getDay()]} ${d.getDate()} ${MONTHS_AR[d.getMonth()]}`;
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}
export function fmtDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d)) return esc(iso);
  const hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
  return `${fmtDate(iso)} · ${hh}:${mm}`;
}
export function rel(iso) {
  const ms = new Date(iso) - Date.now();
  const m = Math.round(ms / 60000);
  if (m <= 0) return '0';
  if (m < 60) return `${m} ${isAr() ? 'د' : 'min'}`;
  const h = Math.round(m / 60);
  return `${h} ${isAr() ? 'س' : 'h'}`;
}
export const uid = () => 'x' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const normPhone = (p) => String(p || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
export const icon = (name, cls = '') => `<svg class="${cls}" width="20" height="20" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/* toast */
let toastTimer = null;
export function toast(msg, kind = 'ok') {
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; document.body.appendChild(el); }
  el.className = 'toast show' + (kind === 'err' ? ' err' : '');
  el.innerHTML = icon(kind === 'err' ? 'alert' : 'check') + `<span>${esc(msg)}</span>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* sheet */
export function sheet(html, onMount) {
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.innerHTML = `<div class="sheet-bg"></div><div class="sheet"><div class="grip"></div>${html}</div>`;
  document.body.appendChild(wrap);
  const close = () => wrap.remove();
  wrap.querySelector('.sheet-bg').addEventListener('click', close);
  wrap.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', close));
  if (onMount) onMount(wrap, close);
  return { close };
}

/* ---------------- visit counter (first-party, no third party) ---------------- */
export function visitorId() {
  let v = null;
  try { v = localStorage.getItem('pirana_vid'); } catch (e) { }
  if (!v) {
    v = 'v' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
    try { localStorage.setItem('pirana_vid', v); } catch (e) { }
  }
  return v;
}
function deviceType() {
  const ua = navigator.userAgent || '';
  if (/iPad|Tablet/i.test(ua)) return 'tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'mobile';
  return 'desktop';
}
export async function trackPage(path) {
  try {
    const { api } = await import('./db.js');
    await api.rpc('track', {
      path, visitor_id: visitorId(),
      referrer: document.referrer || '', device: deviceType(), lang: S.lang
    });
  } catch (e) { /* a failed counter must never break a page */ }
}

/* ---------------- router ---------------- */
const routes = [];
export function route(pattern, handler) {
  const keys = [];
  const rx = new RegExp('^' + pattern.replace(/:[a-zA-Z]+/g, m => { keys.push(m.slice(1)); return '([^/]+)'; }) + '$');
  routes.push({ rx, keys, handler });
}
export function go(path, replace = false) {
  if (replace) location.replace('#' + path); else location.hash = path;
}
export function currentPath() {
  return (location.hash || '#/').replace(/^#/, '');
}
export async function render(attempt) {
  if (typeof attempt !== 'number') attempt = 1;
  const full = currentPath();
  S.route = full;
  const qi = full.indexOf('?');
  const path = qi >= 0 ? full.slice(0, qi) : full;
  const query = {};
  if (qi >= 0) new URLSearchParams(full.slice(qi + 1)).forEach((v, k) => query[k] = v);
  const app = document.getElementById('app');
  for (const r of routes) {
    const m = path.match(r.rx);
    if (m) {
      const params = Object.assign({}, query);
      r.keys.forEach((k, i) => params[k] = decodeURIComponent(m[i + 1]));
      try {
        const out = await r.handler(params);
        app.innerHTML = out && out.html !== undefined ? out.html : (out || '');
        if (out && out.after) out.after();
        window.scrollTo(0, 0);
        refreshBell();
        trackPage(path);
      } catch (e) {
        console.error(e);
        app.innerHTML = `<div class="view no-nav">${topbar()}<div class="empty">${icon('alert')}<b>${t('err_generic')}</b></div></div>`;
      }
      return;
    }
  }
  /* Safety net: on a cold load the first render can run before the route table
     is populated, which used to paint a 404 for a real route. If nothing is
     registered yet, wait briefly and try again before showing the 404. */
  if (!routes.length && attempt < 8) {
    await new Promise((r) => setTimeout(r, 300));
    return render(attempt + 1);
  }
  app.innerHTML = `<div class="view no-nav">${topbar()}<div class="empty">${icon('search')}<b>404</b><p class="small">${esc(path)}</p></div></div>`;
}

/* ---------------- chrome ---------------- */
export function brandMark(size = 30) {
  return `<img class="mark mark-img" src="assets/icon-192.png" width="${size}" height="${size}" alt="Pirana Plus" decoding="async">`;
}

export function bellButton() {
  if (!S.token) return '';
  return `<button class="iconbtn" data-bell aria-label="${t('notifications')}" style="position:relative">${icon('bell')}<span data-bell-dot style="display:none;position:absolute;top:-2px;inset-inline-end:-2px;min-width:16px;height:16px;border-radius:9px;background:var(--coral);color:#fff;font-size:9.5px;font-weight:800;place-items:center;padding:0 3px;line-height:16px"></span></button>`;
}

export async function refreshBell() {
  const el = document.querySelector('[data-bell-dot]');
  if (!el || !S.token) return;
  try {
    const { api } = await import('./db.js');
    const rows = await api.rpc('notifications', { token: S.token });
    const n = (rows || []).filter(r => !r.read_at).length;
    el.textContent = n ? String(n) : '';
    el.style.display = n ? 'grid' : 'none';
  } catch (e) { }
}

export function topbar(opts = {}) {
  const dark = !!opts.dark;
  const back = opts.back;
  return `<header class="topbar ${dark ? 'on-dark' : ''}">
    ${back ? `<button class="iconbtn" data-nav="${esc(back)}" aria-label="${t('back')}">${icon('chevron')}</button>` : ''}
    <a class="brand" href="#/">
      ${brandMark(38)}
      <span class="nm"><b>${esc(isAr() ? APP.brand.ar : APP.brand.lat)}</b><span>${esc(isAr() ? APP.brand.lat : APP.brand.tag_en)}</span></span>
    </a>
    <button class="iconbtn langbtn" data-lang-toggle>${t('lang_switch')}</button>
    ${bellButton()}
    ${opts.right || ''}
  </header>`;
}

export function tabbar(active) {
  const items = [
    ['home', 'home', '/'],
    ['orders', 'list', '/orders'],
    ['shop', 'shop', '/shop'],
    ['work', 'user', '/join'],
    ['account', 'user', '/account'],
  ];
  return `<nav class="tabbar">
    ${items.map(([k, ic, href]) => `<a href="#${href}" class="${active === k ? 'active' : ''}">${icon(ic)}<span>${t(k)}</span></a>`).join('')}
  </nav>`;
}

/* global click delegation */
export function wireChrome() {
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { go(nav.getAttribute('data-nav')); return; }
    if (e.target.closest('[data-lang-toggle]')) {
      setLang(S.lang === 'ar' ? 'en' : 'ar');
      render();
      return;
    }
    if (e.target.closest('[data-bell]')) {
      import('./views.js').then(m => m.notificationsSheet());
      return;
    }
  });
}

export function boot() {
  setLang(S.lang);
  wireChrome();
  window.addEventListener('hashchange', render);
  render();
}
