/* Pirana Plus — data layer.
   One interface, two implementations:
   - 'mock'     : localStorage, full behaviour, used until the Supabase project is wired
   - 'supabase' : RPC-only (security definer functions), configured in config.js
   Every call is api.rpc(name, params) -> Promise<result>
*/
import { uid, normPhone } from './core.js';

export const CONFIG = window.PIRANA_CONFIG || {};
const MODE = (CONFIG.supabaseUrl && CONFIG.supabaseAnonKey) ? 'supabase' : 'mock';

/* ---------------- catalog (static, mirrored in SQL) ---------------- */
export const SERVICES = [
  { code: 'cleaning', ar: 'تنظيف', en: 'Cleaning', sub_ar: 'منازل ومكاتب', sub_en: 'Homes & offices', icon: 'spray', kind: 'service', needs_worker: true, label_ar: 'يبدأ من $9/ساعة', label_en: 'from $9/hour', price_from: 9 },
  { code: 'massage', ar: 'مساج', en: 'Massage', sub_ar: 'بمراكز فقط — بدون زيارة منزلية', sub_en: 'Centres only — no home visits', icon: 'lotus', kind: 'service', needs_worker: true, centre_only: true, label_ar: 'الحجز مجاني', label_en: 'Free booking', price_from: 0 },
  { code: 'nursing', ar: 'تمريض ورعاية', en: 'Nursing & care', sub_ar: 'رعاية منزلية', sub_en: 'Home care', icon: 'pulse', kind: 'service', needs_worker: true, label_ar: 'يبدأ من $20/زيارة', label_en: 'from $20/visit', price_from: 20 },
  { code: 'maintenance', ar: 'صيانة', en: 'Maintenance', sub_ar: 'كهرباء، سباكة، تكييف', sub_en: 'Electrical, plumbing, AC', icon: 'spark', kind: 'service', needs_worker: true, label_ar: 'يبدأ من $20/زيارة', label_en: 'from $20/visit', price_from: 20 },
  { code: 'logistics', ar: 'توصيل', en: 'Delivery', sub_ar: 'توصيل الطلبات', sub_en: 'Deliveries', icon: 'truck', kind: 'service', needs_worker: true, label_ar: 'يبدأ من $3/توصيل', label_en: 'from $3/delivery', price_from: 3 },
  { code: 'restaurant_work', ar: 'شغل مطاعم', en: 'Restaurant work', sub_ar: 'شفتات صالة ومطبخ', sub_en: 'Floor and kitchen shifts', icon: 'plate', kind: 'service', needs_worker: true, worker_only: true, label_ar: 'يبدأ من $20/شيفت', label_en: 'from $20/shift', price_from: 20 },
  { code: 'clothes_marketing', ar: 'تسويق ملابس أونلاين', en: 'Online clothes marketing', sub_ar: 'من البيت', sub_en: 'From home', icon: 'shop', kind: 'service', needs_worker: true, worker_only: true, label_ar: '10% من قيمة البيع', label_en: '10% of each sale', price_from: 0 },
  { code: 'restaurants', ar: 'مطاعم', en: 'Restaurants', sub_ar: 'حجز طاولة', sub_en: 'Table booking', icon: 'plate', kind: 'booking', needs_worker: false, label_ar: 'الحجز مجاني', label_en: 'Free booking', price_from: 0 },
  { code: 'hospital', ar: 'حجز مستشفى', en: 'Hospital booking', sub_ar: 'مواعيد ومواعيد دخول', sub_en: 'Appointments and admissions', icon: 'pulse', kind: 'booking', needs_worker: false, label_ar: 'الحجز مجاني', label_en: 'Free booking', price_from: 0 },
  { code: 'cars', ar: 'تأجير سيارات', en: 'Car rental', sub_ar: 'بدون سائق — سواقة ذاتية', sub_en: 'Self-drive only', icon: 'car', kind: 'booking', needs_worker: false, label_ar: 'يبدأ من $18/يوم', label_en: 'from $18/day', price_from: 18 },
  { code: 'tourism', ar: 'سياحة ورحلات', en: 'Tourism', sub_ar: 'ترفيهية وثقافية ودينية', sub_en: 'Leisure, cultural, religious', icon: 'palm', kind: 'booking', needs_worker: false, label_ar: 'يبدأ من $35/شخص', label_en: 'from $35/person', price_from: 35 },
  { code: 'travel', ar: 'وكالة سفر', en: 'Travel agency', sub_ar: 'تذاكر وحجوزات', sub_en: 'Tickets & bookings', icon: 'plane', kind: 'booking', needs_worker: false, label_ar: 'رسم خدمة $20/تذكرة', label_en: '$20 service fee per ticket', price_from: 20 },
  { code: 'cargo', ar: 'شحن وتوكيل ملاحي', en: 'Cargo & shipping', sub_ar: 'بحر · بر · جو', sub_en: 'Sea · land · air', icon: 'ship', kind: 'freight', needs_worker: false, label_ar: 'يبدأ من $115/متر مكعب', label_en: 'from $115 per CBM', price_from: 115 },
  { code: 'models', ar: 'عارضات أزياء', en: 'Fashion models', sub_ar: 'عروض وجلسات تصوير', sub_en: 'Runway & photo shoots', icon: 'star', kind: 'service', needs_worker: true, label_ar: 'يبدأ من $3/قطعة', label_en: 'from $3 per piece', price_from: 3 },
  { code: 'consult_realestate', group: 'consult', ar: 'استشارات إسكان وعقارات', en: 'Housing & real estate advice', sub_ar: 'إيجار، شراء، عقود', sub_en: 'Rent, buying, contracts', icon: 'home', kind: 'consult', needs_worker: true, consult: true, label_ar: 'الاستشارة مجانية', label_en: 'Free consultation', price_from: 0 },
  { code: 'consult_medical', group: 'consult', ar: 'استشارة طبية', en: 'Medical consultation', sub_ar: 'من طبيب مرخّص', sub_en: 'By a licensed doctor', icon: 'pulse', kind: 'consult', needs_worker: true, consult: true, licence_required: true, label_ar: 'يبدأ من $20/استشارة', label_en: 'from $20/consultation', price_from: 20 },
  { code: 'consult_education', group: 'consult', ar: 'استشارة تعليمية', en: 'Education consultation', sub_ar: 'من أستاذ أو مرشد', sub_en: 'By a teacher or counsellor', icon: 'doc', kind: 'consult', needs_worker: true, consult: true, label_ar: 'يبدأ من $10/ساعة', label_en: 'from $10/hour', price_from: 10 },
  { code: 'consult_psych', group: 'consult', ar: 'استشارة نفسية', en: 'Psychological consultation', sub_ar: 'من مختص مرخّص', sub_en: 'By a licensed specialist', icon: 'lotus', kind: 'consult', needs_worker: true, consult: true, licence_required: true, label_ar: 'يبدأ من $30/جلسة', label_en: 'from $30/session', price_from: 30 },
  { code: 'consult_other', group: 'consult', ar: 'استشارة تانية', en: 'Other consultation', sub_ar: 'اكتب نوع الاستشارة', sub_en: 'Describe your consultation', icon: 'user', kind: 'consult', needs_worker: true, consult: true, custom: true, label_ar: 'يبدأ من $37/جلسة', label_en: 'from $37/session', price_from: 37 },
];

export const AREAS = [
  { code: 'hamra', ar: 'الحمرا', en: 'Hamra' },
  { code: 'badaro', ar: 'بدارو', en: 'Badaro' },
  { code: 'achrafieh', ar: 'الأشرفية', en: 'Achrafieh' },
  { code: 'verdun', ar: 'فردان', en: 'Verdun' },
  { code: 'rasbeirut', ar: 'رأس بيروت', en: 'Ras Beirut' },
  { code: 'mazraa', ar: 'المزرعة', en: 'Mazraa' },
  { code: 'jounieh', ar: 'جونية', en: 'Jounieh' },
  { code: 'zahle', ar: 'زحلة', en: 'Zahle' },
  { code: 'saida', ar: 'صيدا', en: 'Saida' },
  { code: 'sour', ar: 'صور', en: 'Sour' },
  { code: 'tripoli', ar: 'طرابلس', en: 'Tripoli' },
  { code: 'other', ar: 'منطقة تانية', en: 'Other area' },
];

export const SHIP_STAGES = {
  ar: ['وصلت البضاعة للمستودع', 'تم الحجز على الباخرة/الطائرة', 'في الطريق', 'التخليص الجمركي', 'خرجت من المرفأ', 'تم التوصيل للباب'],
  en: ['Received at warehouse', 'Booked on vessel/flight', 'In transit', 'Customs clearance', 'Released from port', 'Delivered to door']
};


/* ---------------- per-category registration fields ----------------
   Adding a category later = adding an entry here. The worker form and the
   admin pending list both read this, so they always agree. */
export const CATEGORY_FIELDS = {
  models: {
    label_ar: 'بيانات العارضة', label_en: 'Model details',
    fields: [
      { k: 'age', type: 'number', ar: 'العمر', en: 'Age' },
      { k: 'height', type: 'number', ar: 'الطول (سم)', en: 'Height (cm)' },
      { k: 'weight', type: 'number', ar: 'الوزن (كغ)', en: 'Weight (kg)' },
      { k: 'measurements', type: 'text', ar: 'القياسات (صدر / وسط / أرداف)', en: 'Measurements (bust / waist / hips)' },
      { k: 'experience', type: 'text', ar: 'الخبرة', en: 'Experience' },
      { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
    ]
  },
  cleaning: {
    label_ar: 'بيانات عاملة التنظيف', label_en: 'Cleaning details',
    fields: [
      { k: 'age', type: 'number', ar: 'العمر', en: 'Age' },
      { k: 'experience', type: 'text', ar: 'الخبرة', en: 'Experience' },
      { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
    ]
  },
  massage: {
    label_ar: 'بيانات المعالج', label_en: 'Therapist details',
    fields: [
      { k: 'age', type: 'number', ar: 'العمر', en: 'Age' },
      { k: 'qualification', type: 'text', ar: 'الشهادة / الاختصاص', en: 'Qualification' },
      { k: 'experience', type: 'text', ar: 'الخبرة', en: 'Experience' },
      { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
    ]
  },
  nursing: {
    label_ar: 'بيانات الممرض/ة', label_en: 'Nursing details',
    fields: [
      { k: 'age', type: 'number', ar: 'العمر', en: 'Age' },
      { k: 'qualification', type: 'text', ar: 'الشهادة / الاختصاص', en: 'Qualification' },
      { k: 'experience', type: 'text', ar: 'الخبرة', en: 'Experience' },
      { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
    ]
  },
  logistics: {
    label_ar: 'بيانات السائق', label_en: 'Driver details',
    fields: [
      { k: 'age', type: 'number', ar: 'العمر', en: 'Age' },
      { k: 'vehicle', type: 'text', ar: 'السيارة / الوسيلة', en: 'Vehicle' },
      { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
    ]
  }
};
export const CONSULT_FIELDS = {
  label_ar: 'بيانات الاستشارة', label_en: 'Consultation details',
  fields: [
    { k: 'specialty', type: 'text', ar: 'التخصص أو مجال الاستشارة', en: 'Specialty or field' },
    { k: 'format', type: 'text', ar: 'طريقة الاستشارة (هاتف / فيديو / بمكان)', en: 'Format (phone / video / in person)' },
    { k: 'duration', type: 'text', ar: 'مدة الجلسة', en: 'Session length' },
    { k: 'licence_no', type: 'text', ar: 'رقم الترخيص أو الشهادة', en: 'Licence or certificate number' },
    { k: 'photos', type: 'photos', ar: 'صور', en: 'Photos' }
  ]
};
export const fieldsFor = (service) => {
  if (CATEGORY_FIELDS[service]) return CATEGORY_FIELDS[service];
  const s = SERVICES.find(x => x.code === service);
  return (s && s.consult) ? CONSULT_FIELDS : null;
};

/* ---------------- live starting prices ----------------
   public.services in the database is the source of truth for "يبدأ من".
   The baked price_from above is only a fallback for a missing or inactive row,
   so a price change is one SQL update and never a rebuild. */
/* The company commission: one number, read from settings, default 15. */
export let COMMISSION = 20;
export async function loadConfig() {
  if (MODE !== 'supabase') return;
  try {
    const c = await sbRpc('catalog', {});
    const v = c && c.settings ? Number(c.settings.commission_service) : NaN;
    if (isFinite(v) && v >= 0 && v <= 100) COMMISSION = v;
  } catch (e) { /* keep the default */ }
}
export const commissionRate = () => (isFinite(COMMISSION) ? COMMISSION : 20);
export function split(total) {
  const t = Number(total);
  const rate = commissionRate();
  if (!isFinite(t)) return { total: 0, rate, cut: 0, net: 0 };
  const cut = Math.round(t * rate) / 100;
  return { total: t, rate, cut: Math.round(cut * 100) / 100, net: Math.round((t - cut) * 100) / 100 };
}

export async function loadPrices() {
  if (MODE !== 'supabase') return;
  try {
    const rows = await sbRpc('services', {});
    if (!Array.isArray(rows)) return;
    rows.forEach((r) => {
      const s = SERVICES.find((x) => x.code === r.code);
      if (!s || !r) return;
      const n = Number(r.price_from);
      if (r.price_from != null && isFinite(n)) s.price_from = n;
      s.label_ar = r.label_ar || null;
      s.label_en = r.label_en || null;
    });
  } catch (e) { /* network or RPC failure: keep the baked numbers */ }
}

export const svc = (code) => SERVICES.find(s => s.code === code) || { code, ar: code, en: code, icon: 'spark' };
export const areaOf = (code) => AREAS.find(a => a.code === code) || { code, ar: code, en: code };

/* ---------------- mock engine ---------------- */
const LSKEY = 'pirana_db_v2';
const now = () => new Date().toISOString();
const inMin = (m) => new Date(Date.now() + m * 60000).toISOString();
const code = (p) => p + '-' + Math.random().toString(36).slice(2, 6).toUpperCase() + Math.floor(Math.random() * 9);

function seed() {
  return {
    accounts: [
      // preview seed: the company admin (phone 70000000 / pin 1234)
      { id: 'acc_admin', phone: '70000000', pin: '1234', name: 'إدارة بيرانا', modes: { customer: true, worker: false, seller: false }, is_admin: true, created_at: now() },
      // preview seed workers
      { id: 'acc_w1', phone: '70111111', pin: '1234', name: 'ريما خ.', modes: { customer: true, worker: true, seller: false }, is_admin: false, created_at: now() },
      { id: 'acc_w2', phone: '70222222', pin: '1234', name: 'نور ح.', modes: { customer: true, worker: true, seller: false }, is_admin: false, created_at: now() },
      { id: 'acc_s1', phone: '70333333', pin: '1234', name: 'بيت الحلويات', modes: { customer: true, worker: false, seller: true }, is_admin: false, created_at: now() },
    ],
    workers: [
      { id: 'w1', account_id: 'acc_w1', services: ['cleaning', 'nursing'], areas: ['hamra', 'rasbeirut', 'mazraa'], price_note: 'من 15$ بالساعة', availability: 'صباحاً وظهراً', docs: [], status: 'approved', rating: 4.8, rating_count: 12, created_at: now() },
      { id: 'w2', account_id: 'acc_w2', services: ['massage', 'cleaning'], areas: ['achrafieh', 'badaro'], price_note: 'من 25$ للجلسة', availability: 'بعد الظهر', docs: [], status: 'approved', rating: 4.6, rating_count: 7, created_at: now() },
    ],
    sellers: [
      { id: 's1', account_id: 'acc_s1', shop_name: 'بيت الحلويات', area: 'achrafieh', status: 'approved', commission_rate: null, created_at: now() },
    ],
    requests: [], offers: [], messages: [], products: [
      { id: 'p1', seller_id: 's1', title: 'علبة معمول بالفستق', description: 'معمول بلدي محضّر بالسميد والفستق الحلبي، علبة 500 غرام.', price: 14, qty: 20, area: 'achrafieh', photos: [], status: 'active', created_at: now() },
      { id: 'p2', seller_id: 's1', title: 'كعك بالتمر — علبة 12', description: 'كعك تقليدي بالتمر، مخبوز يومياً.', price: 8, qty: 35, area: 'achrafieh', photos: [], status: 'active', created_at: now() },
    ],
    orders: [], shipments: [], ledger: [], sessions: {}, reviews: [], notifications: [], points_ledger: [],
    settings: { commission_service: null, commission_product: null, delivery_base: null, offer_window: 20, currency: 'USD', support_phone: '' },
  };
}

function load() {
  try {
    const raw = localStorage.getItem(LSKEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { }
  const db = seed();
  save(db);
  return db;
}
function save(db) { localStorage.setItem(LSKEY, JSON.stringify(db)); }
let DB = load();
const persist = () => save(DB);

function me(db, token) {
  const a = db.sessions[token];
  if (!a) throw new Error('auth');
  const acc = db.accounts.find(x => x.id === a);
  if (!acc) throw new Error('auth');
  return acc;
}
function pubAcc(a) {
  return { id: a.id, phone: a.phone, name: a.name, modes: a.modes, is_admin: !!a.is_admin, created_at: a.created_at };
}
function workerOf(db, accId) { return db.workers.find(w => w.account_id === accId) || null; }
function sellerOf(db, accId) { return db.sellers.find(s => s.account_id === accId) || null; }

/* routing: offer to the best available approved worker, else leave in routing */
function routeOffer(db, req) {
  const svcDef = svc(req.service);
  if (!svcDef.needs_worker) { req.status = 'new'; return; }
  const candidates = db.workers
    .filter(w => w.status === 'approved' && w.services.includes(req.service) && w.areas.includes(req.area))
    .sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const busy = db.offers.filter(o => o.status === 'offered' && o.request_id !== req.id).map(o => o.worker_id);
  const next = candidates.find(w => !busy.includes(w.id)) || null;
  if (next) {
    req.status = 'routing';
    db.offers.push({
      id: uid(), request_id: req.id, worker_id: next.id, status: 'offered',
      sent_at: now(), expires_at: inMin(db.settings.offer_window || 20)
    });
  } else {
    req.status = 'routing';
  }
}

function expireOffers(db) {
  let changed = false;
  db.offers.forEach(o => {
    if (o.status === 'offered' && new Date(o.expires_at) < new Date()) {
      o.status = 'expired'; changed = true;
      const req = db.requests.find(r => r.id === o.request_id);
      if (req && req.status === 'routing') routeOffer(db, req);
    }
  });
  return changed;
}

/* ---------------- mock rpc ---------------- */
const mock = {
  catalog: () => ({ services: SERVICES, areas: AREAS, settings: { ...DB.settings, currency: 'USD' } }),

  signup: ({ phone, pin, name, modes }) => {
    const p = normPhone(phone);
    if (DB.accounts.find(a => a.phone === p)) throw new Error('phone_exists');
    const acc = { id: uid(), phone: p, pin: String(pin), name: name || '', modes: { customer: true, worker: !!(modes || {}).worker, seller: !!(modes || {}).seller }, is_admin: false, created_at: now() };
    DB.accounts.push(acc);
    const token = uid() + uid();
    DB.sessions[token] = acc.id;
    persist();
    return { token, account: pubAcc(acc) };
  },

  login: ({ phone, pin }) => {
    const p = normPhone(phone);
    const acc = DB.accounts.find(a => a.phone === p);
    if (!acc || String(acc.pin) !== String(pin)) throw new Error('bad_pin');
    const token = uid() + uid();
    DB.sessions[token] = acc.id;
    persist();
    return { token, account: pubAcc(acc) };
  },

  me: ({ token }) => {
    if (expireOffers(DB)) persist();
    const acc = me(DB, token);
    return { account: pubAcc(acc), worker: workerOf(DB, acc.id), seller: sellerOf(DB, acc.id) };
  },

  request_create: ({ token, service, area, address, date, slot, notes, details }) => {
    const acc = me(DB, token);
    const req = {
      id: uid(), code: code('P'), account_id: acc.id, customer_name: acc.name, customer_phone: acc.phone,
      service, area, address: address || '', date: date || '', slot: slot || '', notes: notes || '', details: details || {},
      status: 'new', worker_id: null, price: null, commission_rate: DB.settings.commission_service,
      created_at: now(), events: [{ at: now(), status: 'new', note: '' }]
    };
    DB.requests.push(req);
    routeOffer(DB, req);
    req.events.push({ at: now(), status: req.status, note: '' });
    persist();
    return { code: req.code, status: req.status };
  },

  request_list: ({ token }) => {
    const acc = me(DB, token);
    if (expireOffers(DB)) persist();
    return DB.requests.filter(r => r.account_id === acc.id).sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map(r => ({ ...r, service_label: svc(r.service), area_label: areaOf(r.area) }));
  },

  request_get: ({ token, code: c }) => {
    const acc = me(DB, token);
    if (expireOffers(DB)) persist();
    const r = DB.requests.find(x => x.code === c);
    if (!r) throw new Error('not_found');
    const own = r.account_id === acc.id || acc.is_admin || (workerOf(DB, acc.id) && r.worker_id === workerOf(DB, acc.id).id);
    if (!own) throw new Error('auth');
    const w = r.worker_id ? DB.workers.find(x => x.id === r.worker_id) : null;
    const wa = w ? DB.accounts.find(a => a.id === w.account_id) : null;
    return {
      request: { ...r, service_label: svc(r.service), area_label: areaOf(r.area) },
      worker: w ? { name: wa ? wa.name : '', phone: wa ? wa.phone : '', rating: w.rating } : null
    };
  },

  request_cancel: ({ token, code: c }) => {
    const acc = me(DB, token);
    const r = DB.requests.find(x => x.code === c && x.account_id === acc.id);
    if (!r) throw new Error('not_found');
    r.status = 'cancelled';
    r.events.push({ at: now(), status: 'cancelled', note: '' });
    persist();
    return { ok: true };
  },

  /* ---- chat ---- */
  messages: ({ token, thread_kind, thread_id }) => {
    const acc = me(DB, token);
    const rows = DB.messages.filter(m => m.thread_kind === thread_kind && m.thread_id === thread_id)
      .sort((a, b) => a.created_at.localeCompare(b.created_at));
    rows.forEach(m => { if (m.sender_id !== acc.id && !m.read_at) m.read_at = now(); });
    persist();
    return rows.map(m => {
      const a = DB.accounts.find(x => x.id === m.sender_id);
      return { id: m.id, body: m.body, sender_id: m.sender_id, mine: m.sender_id === acc.id, sender_name: a ? a.name : '', at: m.created_at };
    });
  },

  message_send: ({ token, thread_kind, thread_id, body }) => {
    const acc = me(DB, token);
    const b = String(body || '').trim();
    if (!b) throw new Error('empty');
    DB.messages.push({ id: uid(), thread_kind, thread_id, sender_id: acc.id, body: b.slice(0, 2000), created_at: now(), read_at: null });
    persist();
    return { ok: true };
  },

  /* ---- worker ---- */
  worker_apply: ({ token, services, areas, price_note, availability, docs }) => {
    const acc = me(DB, token);
    let w = workerOf(DB, acc.id);
    if (!w) {
      w = { id: uid(), account_id: acc.id, services: [], areas: [], price_note: '', availability: '', docs: [], status: 'pending', rating: 0, rating_count: 0, created_at: now() };
      DB.workers.push(w);
    }
    w.services = services || []; w.areas = areas || []; w.price_note = price_note || '';
    w.availability = availability || ''; w.docs = docs || []; w.status = w.status === 'approved' ? 'approved' : 'pending';
    acc.modes.worker = true;
    persist();
    return { status: w.status };
  },

  worker_offers: ({ token }) => {
    if (expireOffers(DB)) persist();
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    if (!w) return [];
    return DB.offers.filter(o => o.worker_id === w.id && o.status === 'offered').map(o => {
      const r = DB.requests.find(x => x.id === o.request_id);
      return {
        id: o.id, expires_at: o.expires_at, request_code: r.code, service: r.service, service_label: svc(r.service),
        area_label: areaOf(r.area), address: r.address, date: r.date, slot: r.slot, notes: r.notes
      };
    });
  },

  worker_accept: ({ token, offer_id }) => {
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    const o = DB.offers.find(x => x.id === offer_id && x.worker_id === (w && w.id));
    if (!o) throw new Error('not_found');
    o.status = 'accepted';
    const r = DB.requests.find(x => x.id === o.request_id);
    r.worker_id = w.id; r.status = 'accepted';
    r.events.push({ at: now(), status: 'accepted', note: '' });
    DB.offers.filter(x => x.request_id === r.id && x.id !== o.id && x.status === 'offered').forEach(x => x.status = 'closed');
    persist();
    return { ok: true, code: r.code };
  },

  worker_decline: ({ token, offer_id }) => {
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    const o = DB.offers.find(x => x.id === offer_id && x.worker_id === (w && w.id));
    if (!o) throw new Error('not_found');
    o.status = 'declined';
    const r = DB.requests.find(x => x.id === o.request_id);
    if (r && r.status === 'routing') routeOffer(DB, r);
    persist();
    return { ok: true };
  },

  worker_jobs: ({ token }) => {
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    if (!w) return [];
    return DB.requests.filter(r => r.worker_id === w.id).sort((a, b) => b.created_at.localeCompare(a.created_at))
      .map(r => ({ ...r, service_label: svc(r.service), area_label: areaOf(r.area) }));
  },

  worker_set_status: ({ token, request_code, status }) => {
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    const r = DB.requests.find(x => x.code === request_code && x.worker_id === (w && w.id));
    if (!r) throw new Error('not_found');
    r.status = status;
    r.events.push({ at: now(), status, note: '' });
    persist();
    return { ok: true };
  },

  /* ---- seller ---- */
  seller_apply: ({ token, shop_name, area }) => {
    const acc = me(DB, token);
    let s = sellerOf(DB, acc.id);
    if (!s) { s = { id: uid(), account_id: acc.id, shop_name, area, status: 'pending', commission_rate: null, created_at: now() }; DB.sellers.push(s); }
    else { s.shop_name = shop_name; s.area = area; }
    acc.modes.seller = true;
    persist();
    return { status: s.status };
  },

  seller_dash: ({ token }) => {
    const acc = me(DB, token);
    const s = sellerOf(DB, acc.id);
    if (!s) return null;
    return {
      seller: s,
      products: DB.products.filter(p => p.seller_id === s.id),
      orders: DB.orders.filter(o => o.seller_id === s.id).sort((a, b) => b.created_at.localeCompare(a.created_at)),
      shipments: DB.shipments.filter(x => x.seller_id === s.id).sort((a, b) => b.created_at.localeCompare(a.created_at))
    };
  },

  product_save: ({ token, id, title, description, price, qty, area, photos }) => {
    const acc = me(DB, token);
    const s = sellerOf(DB, acc.id);
    if (!s) throw new Error('auth');
    if (id) {
      const p = DB.products.find(x => x.id === id && x.seller_id === s.id);
      Object.assign(p, { title, description, price: Number(price), qty: Number(qty), area, photos: photos || p.photos });
    } else {
      DB.products.push({ id: uid(), seller_id: s.id, title, description, price: Number(price), qty: Number(qty), area, photos: photos || [], status: 'active', created_at: now() });
    }
    persist();
    return { ok: true };
  },

  product_toggle: ({ token, id }) => {
    const acc = me(DB, token);
    const s = sellerOf(DB, acc.id);
    const p = DB.products.find(x => x.id === id && x.seller_id === (s && s.id));
    if (!p) throw new Error('not_found');
    p.status = p.status === 'active' ? 'hidden' : 'active';
    persist();
    return { status: p.status };
  },

  seller_order_status: ({ token, order_code, status }) => {
    const acc = me(DB, token);
    const s = sellerOf(DB, acc.id);
    const o = DB.orders.find(x => x.code === order_code && x.seller_id === (s && s.id));
    if (!o) throw new Error('not_found');
    applyOrderStatus(DB, o, status);
    persist();
    return { ok: true };
  },

  shipment_create: ({ token, origin, destination, mode, weight, goods, pickup_address }) => {
    const acc = me(DB, token);
    const s = sellerOf(DB, acc.id);
    const sh = {
      id: uid(), code: code('SH'), seller_id: s ? s.id : null, account_id: acc.id,
      origin, destination, mode, weight: weight || '', goods: goods || '', pickup_address: pickup_address || '',
      stage_index: 0, status: 'open', created_at: now()
    };
    DB.shipments.push(sh);
    persist();
    return { code: sh.code };
  },

  /* ---- shop / orders ---- */
  shop_list: () => {
    return DB.products.filter(p => p.status === 'active').map(p => {
      const s = DB.sellers.find(x => x.id === p.seller_id);
      const sold = DB.orders.filter(o => o.seller_id === p.seller_id && o.status === 'completed').length;
      const rv = (DB.reviews || []).filter(r => r.target_id === (s && s.account_id));
      const rating = rv.length ? +(rv.reduce((t, r) => t + r.rating, 0) / rv.length).toFixed(1) : null;
      return { ...p, seller_name: s ? s.shop_name : '', area_label: areaOf(p.area), seller_rating: rating, sold };
    });
  },

  product_get: ({ id }) => {
    const p = DB.products.find(x => x.id === id);
    if (!p) throw new Error('not_found');
    const s = DB.sellers.find(x => x.id === p.seller_id);
    return { product: { ...p, seller_name: s ? s.shop_name : '', area_label: areaOf(p.area) }, settings: { ...DB.settings } };
  },

  order_create: ({ token, product_id, qty, address, payment_method, delivery_mode }) => {
    const acc = me(DB, token);
    const p = DB.products.find(x => x.id === product_id);
    if (!p) throw new Error('not_found');
    const q = Math.max(1, Number(qty) || 1);
    if (p.qty < q) throw new Error('out_of_stock');
    const s = DB.sellers.find(x => x.id === p.seller_id);
    const rate = (s && s.commission_rate != null) ? s.commission_rate : DB.settings.commission_product;
    const subtotal = p.price * q;
    const fee = delivery_mode === 'fleet' ? Number(DB.settings.delivery_base || 0) : 0;
    const total = subtotal + fee;
    const o = {
      id: uid(), code: code('O'), buyer_id: acc.id, buyer_name: acc.name, buyer_phone: acc.phone,
      seller_id: p.seller_id, product_id: p.id, product_title: p.title, qty: q, unit_price: p.price,
      subtotal, delivery_fee: fee, total, commission_rate: rate,
      commission_amount: rate == null ? null : +(subtotal * rate / 100).toFixed(2),
      seller_payout: rate == null ? null : +(subtotal - subtotal * rate / 100).toFixed(2),
      payment_method: payment_method || 'cash', delivery_mode: delivery_mode || 'fleet',
      address: address || '', status: 'placed', created_at: now()
    };
    p.qty -= q;
    DB.orders.push(o);
    persist();
    return { code: o.code, total: o.total };
  },

  order_list: ({ token }) => {
    const acc = me(DB, token);
    return DB.orders.filter(o => o.buyer_id === acc.id).sort((a, b) => b.created_at.localeCompare(a.created_at));
  },

  /* ---- ledger ---- */
  ledger_me: ({ token }) => {
    const acc = me(DB, token);
    const rows = DB.ledger.filter(l => l.account_id === acc.id).sort((a, b) => b.at.localeCompare(a.at));
    const net = rows.reduce((s, r) => s + (r.net || 0), 0);
    return { rows, net };
  },

  /* ---- admin ---- */
  admin_status: () => ({ exists: DB.accounts.some(a => a.is_admin) }),

  admin_bootstrap: ({ phone, pin, name, code }) => {
    if (DB.accounts.some(a => a.is_admin)) throw new Error('admin already exists');
    if (String(code || '').trim().toUpperCase() !== 'PRN-4K7Q-2X9M') throw new Error('bad_code');
    const p = normPhone(phone);
    if (DB.accounts.find(a => a.phone === p)) throw new Error('phone_exists');
    const acc = { id: uid(), phone: p, pin: String(pin), name: name || 'إدارة بيرانا', modes: { customer: true, worker: false, seller: false }, is_admin: true, created_at: now() };
    DB.accounts.push(acc); persist();
    return { ok: true, phone: acc.phone };
  },

  admin_overview: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    if (expireOffers(DB)) persist();
    const today = new Date().toISOString().slice(0, 10);
    const commission = DB.orders.filter(o => o.status === 'completed').reduce((s, o) => s + (o.commission_amount || 0), 0)
      + DB.ledger.filter(l => l.kind === 'job').reduce((s, l) => s + (l.commission || 0), 0);
    return {
      open_requests: DB.requests.filter(r => ['new', 'routing', 'assigned', 'accepted', 'onway'].includes(r.status)).length,
      pending_workers: DB.workers.filter(w => w.status === 'pending').length,
      orders_today: DB.orders.filter(o => o.created_at.slice(0, 10) === today).length,
      commission_due: +commission.toFixed(2),
      settings: { ...DB.settings }
    };
  },

  admin_requests: ({ token, status }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    if (expireOffers(DB)) persist();
    let rows = DB.requests.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
    if (status && status !== 'all') rows = rows.filter(r => r.status === status);
    return rows.map(r => {
      const w = r.worker_id ? DB.workers.find(x => x.id === r.worker_id) : null;
      const wa = w ? DB.accounts.find(a => a.id === w.account_id) : null;
      return { ...r, service_label: svc(r.service), area_label: areaOf(r.area), worker_name: wa ? wa.name : '' };
    });
  },

  admin_assign: ({ token, request_code, worker_id }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const r = DB.requests.find(x => x.code === request_code);
    if (!r) throw new Error('not_found');
    r.worker_id = worker_id || null;
    r.status = worker_id ? 'assigned' : 'routing';
    r.events.push({ at: now(), status: r.status, note: 'admin' });
    DB.offers.filter(o => o.request_id === r.id && o.status === 'offered').forEach(o => o.status = 'closed');
    persist();
    return { ok: true };
  },

  admin_request_status: ({ token, request_code, status, price }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const r = DB.requests.find(x => x.code === request_code);
    if (!r) throw new Error('not_found');
    if (price !== undefined && price !== null && price !== '') r.price = Number(price);
    r.status = status || r.status;
    r.events.push({ at: now(), status: r.status, note: '' });
    if (r.status === 'done') settleJob(DB, r);
    persist();
    return { ok: true };
  },

  admin_workers: ({ token, status }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    let rows = DB.workers.slice();
    if (status && status !== 'all') rows = rows.filter(w => w.status === status);
    return rows.map(w => {
      const a = DB.accounts.find(x => x.id === w.account_id);
      return { ...w, name: a ? a.name : '', phone: a ? a.phone : '' };
    });
  },

  admin_worker_decide: ({ token, worker_id, status }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const w = DB.workers.find(x => x.id === worker_id);
    if (!w) throw new Error('not_found');
    w.status = status;
    persist();
    return { ok: true };
  },

  admin_sellers: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    return DB.sellers.map(s => {
      const a = DB.accounts.find(x => x.id === s.account_id);
      return { ...s, name: a ? a.name : '', phone: a ? a.phone : '' };
    });
  },

  admin_seller_decide: ({ token, seller_id, status, commission_rate }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const s = DB.sellers.find(x => x.id === seller_id);
    if (!s) throw new Error('not_found');
    if (status) s.status = status;
    if (commission_rate !== undefined) s.commission_rate = commission_rate === '' || commission_rate === null ? null : Number(commission_rate);
    persist();
    return { ok: true };
  },

  admin_orders: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    return DB.orders.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
  },

  admin_order_status: ({ token, order_code, status }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const o = DB.orders.find(x => x.code === order_code);
    if (!o) throw new Error('not_found');
    applyOrderStatus(DB, o, status);
    persist();
    return { ok: true };
  },

  admin_shipments: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    return DB.shipments.slice().sort((a, b) => b.created_at.localeCompare(a.created_at));
  },

  admin_shipment_stage: ({ token, shipment_code, stage_index }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const s = DB.shipments.find(x => x.code === shipment_code);
    if (!s) throw new Error('not_found');
    s.stage_index = Math.max(0, Math.min(5, Number(stage_index)));
    s.status = s.stage_index >= 5 ? 'delivered' : 'in_transit';
    persist();
    return { ok: true };
  },

  admin_settings_set: ({ token, settings }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    DB.settings = { ...DB.settings, ...settings };
    persist();
    return { settings: DB.settings };
  },

  admin_ledger: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    return DB.ledger.slice().sort((a, b) => b.at.localeCompare(a.at)).map(l => {
      const a = DB.accounts.find(x => x.id === l.account_id);
      return { ...l, name: a ? a.name : '' };
    });
  },
  /* ---- reviews ---- */
  review_create: ({ token, thread_kind, thread_id, ref, rating, comment }) => {
    const acc = me(DB, token);
    let target = null;
    if (thread_kind === 'request') {
      const r = DB.requests.find(x => x.id === thread_id && x.account_id === acc.id && x.status === 'done');
      const w = r && r.worker_id ? DB.workers.find(x => x.id === r.worker_id) : null;
      target = w ? w.account_id : null;
    } else {
      const o = DB.orders.find(x => x.id === thread_id && x.buyer_id === acc.id && x.status === 'completed');
      const sl = o ? DB.sellers.find(x => x.id === o.seller_id) : null;
      target = sl ? sl.account_id : null;
    }
    if (!target) throw new Error('not_allowed');
    DB.reviews = DB.reviews || [];
    const ex = DB.reviews.find(x => x.thread_kind === thread_kind && x.thread_id === thread_id && x.author_id === acc.id);
    if (ex) { ex.rating = Number(rating); ex.comment = comment || ''; }
    else DB.reviews.push({ id: uid(), thread_kind, thread_id, ref: ref || '', author_id: acc.id, target_id: target, rating: Number(rating), comment: comment || '', created_at: now() });
    const mine = DB.reviews.filter(x => x.target_id === target);
    const w2 = DB.workers.find(x => x.account_id === target);
    if (w2) { w2.rating = +(mine.reduce((s, x) => s + x.rating, 0) / mine.length).toFixed(1); w2.rating_count = mine.length; }
    DB.notifications = DB.notifications || [];
    DB.notifications.push({ id: uid(), account_id: target, kind: 'review', title: 'تقييم جديد', body: rating + '/5', ref: '', read_at: null, created_at: now() });
    persist();
    return { ok: true };
  },

  reviews_for: ({ account_id }) => {
    DB.reviews = DB.reviews || [];
    return DB.reviews.filter(x => x.target_id === account_id).sort((a, b) => b.created_at.localeCompare(a.created_at)).map(x => {
      const a = DB.accounts.find(y => y.id === x.author_id);
      return { rating: x.rating, comment: x.comment, at: x.created_at, author: a ? a.name : '' };
    });
  },

  review_mine: ({ token, thread_kind, thread_id }) => {
    const acc = me(DB, token);
    DB.reviews = DB.reviews || [];
    const rv = DB.reviews.find(x => x.thread_kind === thread_kind && x.thread_id === thread_id && x.author_id === acc.id);
    return rv ? { rating: rv.rating, comment: rv.comment, at: rv.created_at } : null;
  },

  /* ---- points ---- */
  points_me: ({ token }) => {
    const acc = me(DB, token);
    const rows = (DB.points_ledger || []).filter(x => x.account_id === acc.id).sort((a, b) => b.created_at.localeCompare(a.created_at));
    return { total: rows.reduce((s, x) => s + x.points, 0), rows: rows.slice(0, 20) };
  },

  /* ---- notifications ---- */
  notifications: ({ token }) => {
    const acc = me(DB, token);
    return (DB.notifications || []).filter(n => n.account_id === acc.id).sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 50);
  },

  notification_read: ({ token, id }) => {
    const acc = me(DB, token);
    (DB.notifications || []).forEach(n => {
      if (n.account_id === acc.id && (!id || n.id === id)) n.read_at = now();
    });
    persist();
    return { ok: true };
  },

  /* ---- worker profile ---- */
  worker_profile_save: ({ token, photos, bio }) => {
    const acc = me(DB, token);
    const w = workerOf(DB, acc.id);
    if (!w) throw new Error('not_found');
    if (photos) w.photos = photos;
    if (bio) w.bio = bio;
    persist();
    return { ok: true, photos: w.photos || [], bio: w.bio || '' };
  },

  worker_public: ({ account_id }) => {
    const w = DB.workers.find(x => x.account_id === account_id);
    if (!w) throw new Error('not_found');
    const a = DB.accounts.find(x => x.id === w.account_id);
    const rv = (DB.reviews || []).filter(x => x.target_id === w.account_id).sort((x, y) => y.created_at.localeCompare(x.created_at)).map(x => {
      const au = DB.accounts.find(y => y.id === x.author_id);
      return { rating: x.rating, comment: x.comment, at: x.created_at, author: au ? au.name : '' };
    });
    return { name: a ? a.name : '', rating: w.rating, rating_count: w.rating_count, photos: w.photos || [], bio: w.bio || '', services: w.services, areas: w.areas, price_note: w.price_note, availability: w.availability, reviews: rv };
  },

  admin_products: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    return DB.products.slice().sort((a, b) => b.created_at.localeCompare(a.created_at)).map(p => {
      const s = DB.sellers.find(x => x.id === p.seller_id);
      return { ...p, shop_name: s ? s.shop_name : '', seller_status: s ? s.status : '' };
    });
  },

  admin_product_status: ({ token, product_id, status }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const p = DB.products.find(x => x.id === product_id);
    if (!p) throw new Error('not_found');
    p.status = status || p.status;
    persist();
    return { ok: true };
  },

  admin_stats: ({ token }) => {
    const acc = me(DB, token);
    if (!acc.is_admin) throw new Error('auth');
    const by = {};
    DB.requests.forEach(r => { by[r.service] = (by[r.service] || 0) + 1; });
    const top_services = Object.keys(by).map(k => ({ service: k, count: by[k] })).sort((a, b) => b.count - a.count).slice(0, 5);
    const top_workers = DB.workers.filter(w => w.status === 'approved').map(w => {
      const a = DB.accounts.find(x => x.id === w.account_id);
      return { name: a ? a.name : '', jobs: DB.requests.filter(r => r.worker_id === w.id && r.status === 'done').length, rating: w.rating, rating_count: w.rating_count };
    }).sort((a, b) => b.jobs - a.jobs).slice(0, 5);
    return {
      top_services, top_workers,
      requests_total: DB.requests.length,
      requests_done: DB.requests.filter(r => r.status === 'done').length,
      orders_total: DB.orders.length,
      orders_completed: DB.orders.filter(o => o.status === 'completed').length,
      gmv: +DB.orders.filter(o => o.status !== 'cancelled').reduce((s, o) => s + o.total, 0).toFixed(2),
      active_workers: DB.workers.filter(w => w.status === 'approved').length,
      active_sellers: DB.sellers.filter(x => x.status === 'approved').length,
      customers: DB.accounts.filter(a => !a.is_admin).length
    };
  },

  track(p) { return { ok: true }; },

  workers_public() {
    return DB.workers.filter(w => w.status === 'approved').map(w => {
      const a = DB.accounts.find(x => x.id === w.account_id) || {};
      return { id: w.id, name: a.name || '', services: w.services, areas: w.areas, price_note: w.price_note,
               rating: w.rating, rating_count: w.rating_count, photo: (w.docs || []).flatMap(d => (d && d.photos) || [])[0] || null };
    });
  },

  guest_request(p) {
    if (DB.accounts.some(a => a.phone === p.phone)) throw new Error('phone_exists');
    const acc = { id: uid(), phone: p.phone, pin_hash: p.phone, name: p.name, modes: { customer: true, worker: false, seller: false }, is_admin: false, created_at: new Date().toISOString() };
    DB.accounts.push(acc);
    const token = 'mock-' + uid();
    DB.sessions[token] = { account_id: acc.id, expires_at: Date.now() + 2592e6 };
    const r = mock.request_create({ token, service: p.service, area: p.area, address: p.address, date: p.date, slot: p.slot, notes: p.notes, details: p.details });
    save(DB);
    return Object.assign({}, r, { pin: '1234', token, name: acc.name, new_account: true });
  },

  admin_analytics() {
    return { today_views: 0, today_visitors: 0, week_views: 0, week_visitors: 0, total_views: 0,
             signup_views_today: 0, signup_views_week: 0, signups_today: 0, signups_week: 0,
             requests_today: 0, requests_week: 0, pages: [], daily: [] };
  },

};

function applyOrderStatus(db, o, status) {
  const prev = o.status;
  o.status = status;
  if (status === 'completed' && prev !== 'completed') {
    const comm = o.commission_amount || 0;
    const net = +(o.subtotal - comm).toFixed(2);
    o.seller_payout = net;
    db.ledger.push({ id: uid(), account_id: db.sellers.find(s => s.id === o.seller_id).account_id, kind: 'order', ref: o.code, gross: o.subtotal, rate: o.commission_rate, commission: comm, net, status: 'due', at: now() });
  }
  if (status === 'cancelled' && prev !== 'cancelled') {
    const p = db.products.find(x => x.id === o.product_id);
    if (p) p.qty += o.qty;
  }
}

function settleJob(db, r) {
  if (!r.worker_id) return;
  const w = db.workers.find(x => x.id === r.worker_id);
  if (!w) return;
  const rate = r.commission_rate;
  const gross = r.price || 0;
  const comm = rate == null ? null : +(gross * rate / 100).toFixed(2);
  db.ledger.push({
    id: uid(), account_id: w.account_id, kind: 'job', ref: r.code, gross, rate,
    commission: comm, net: comm == null ? null : +(gross - comm).toFixed(2), status: 'due', at: now()
  });
}

/* ---------------- media upload (product + profile photos) ---------------- */
export async function uploadPhoto(file) {
  if (MODE !== 'supabase') {
    return await new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = () => rej(new Error('read'));
      fr.readAsDataURL(file);
    });
  }
  const base = CONFIG.supabaseUrl.replace(/\/$/, '');
  const ext = (String(file.name || '').split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const path = 'uploads/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) + '.' + ext;
  const res = await fetch(base + '/storage/v1/object/media/' + path, {
    method: 'POST',
    headers: {
      'apikey': CONFIG.supabaseAnonKey,
      'Authorization': 'Bearer ' + CONFIG.supabaseAnonKey,
      'Content-Type': file.type || 'image/jpeg',
      'x-upsert': 'true'
    },
    body: file
  });
  if (!res.ok) throw new Error('upload');
  return base + '/storage/v1/object/public/media/' + path;
}

/* ---------------- supabase rpc ---------------- */

async function sbRpc(name, params) {
  const url = CONFIG.supabaseUrl.replace(/\/$/, '') + '/rest/v1/rpc/api_' + name;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'apikey': CONFIG.supabaseAnonKey,
      'Authorization': 'Bearer ' + CONFIG.supabaseAnonKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ p_token: params.token || null, p: params })
  });
  const text = await res.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
  if (!res.ok) {
    const msg = (data && (data.message || data.hint)) || 'error';
    throw new Error(String(msg).replace(/^.*?:\s*/, ''));
  }
  return data;
}

export const api = {
  mode: MODE,
  async rpc(name, params = {}) {
    if (MODE === 'supabase') return sbRpc(name, params);
    await new Promise(r => setTimeout(r, 90)); // keep the UI honest about async
    const fn = mock[name];
    if (!fn) throw new Error('no such call: ' + name);
    try {
      return fn(params);
    } catch (e) {
      throw e;
    }
  },
  resetMock() { localStorage.removeItem(LSKEY); DB = load(); }
};
