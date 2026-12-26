/* بيرانا بلس — views */
import { t, S, esc, money, fmtDate, fmtDateTime, rel, icon, toast, sheet, go, topbar, tabbar, brandMark, isAr, APP, setLang, render, refreshBell } from './core.js';
import { api, uploadPhoto, SERVICES, AREAS, SHIP_STAGES, svc, areaOf, split, commissionRate } from './db.js';
import { SERVICE_CONTENT } from './service-content.js';
import { WORKER_PAGE } from './worker-content.js';

const L = (o) => isAr() ? o.ar : o.en;
const svcName = (c) => L(svc(c));
const areaName = (c) => L(areaOf(c));
const stLabel = (s) => t('st_' + s) === 'st_' + s ? s : t('st_' + s);
const SLOT = { morning: { ar: 'صباحاً (8–12)', en: 'Morning (8–12)' }, afternoon: { ar: 'بعد الظهر (12–4)', en: 'Afternoon (12–4)' }, evening: { ar: 'مساءً (4–8)', en: 'Evening (4–8)' }, asap: { ar: 'بأسرع وقت', en: 'As soon as possible' } };
const slotLabel = (s) => (SLOT[s] ? L(SLOT[s]) : (s || ''));

/* three lines, plain numbers: what the customer pays, what the company takes, what the worker gets */
export const moneyLines = (total, opts) => {
  const o = opts || {};
  const s = split(total);
  const unit = o.unit ? ' ' + o.unit : '';
  return `<div class="money">
    <div class="mrow"><span>${esc(isAr() ? 'الزبونة بتدفع' : 'Customer pays')}</span><b dir="ltr">${esc(money(s.total) + unit)}</b></div>
    <div class="mrow"><span>${esc(isAr() ? `عمولة الشركة ${s.rate}%` : `Company commission ${s.rate}%`)}</span><b dir="ltr">-${esc(money(s.cut))}</b></div>
    <div class="mrow tot"><span>${esc(isAr() ? 'إنتي بتاخدي' : 'You receive')}</span><b dir="ltr">${esc(money(s.net) + unit)}</b></div>
    ${o.note ? `<div class="mnote">${esc(o.note)}</div>` : ''}
  </div>`;
};
export const unitLabel = (code) => {
  const ar = isAr();
  const u = {
    cleaning: ar ? 'بالساعة' : 'per hour', nursing: ar ? 'بالزيارة' : 'per visit',
    maintenance: ar ? 'بالزيارة' : 'per visit', logistics: ar ? 'بالتوصيلة' : 'per delivery',
    models: ar ? 'بالقطعة' : 'per piece', restaurant_work: ar ? 'بالشيفت' : 'per shift',
    consult_realestate: ar ? 'بالجلسة' : 'per session', consult_medical: ar ? 'بالاستشارة' : 'per consultation',
    consult_education: ar ? 'بالساعة' : 'per hour', consult_psych: ar ? 'بالجلسة' : 'per session',
    consult_other: ar ? 'بالجلسة' : 'per session', massage: ar ? 'بالجلسة' : 'per session'
  };
  return u[code] || '';
};
const CHIP = { new: 'plain', routing: 'warn', assigned: 'navy', accepted: 'navy', onway: 'warn', arrived: 'warn', working: 'navy', done: 'ok', cancelled: 'coral', placed: 'plain', confirmed: 'navy', delivered: 'warn', completed: 'ok', pending: 'warn', approved: 'ok', rejected: 'coral', active: 'ok', hidden: 'plain', in_transit: 'navy', open: 'warn' };
const chip = (s) => `<span class="chip ${CHIP[s] || 'plain'}">${esc(stLabel(s))}</span>`;

let ME = null; // {account, worker, seller}

export async function loadMe() {
  if (!S.token) { ME = null; return null; }
  try { ME = await api.rpc('me', { token: S.token }); S.account = ME.account; return ME; }
  catch (e) { S.token = null; localStorage.removeItem('pirana_token'); ME = null; return null; }
}
export const me = () => ME;
const needAuth = (next) => { if (!ME) { go('/login?next=' + encodeURIComponent(next || S.route)); return false; } return true; };


/* ---------------- PUBLIC WORKERS ---------------- */
export async function workersView() {
  await loadMe();
  const rows = await api.rpc('workers_public', {}).catch(() => []);
  const card = (w) => `
    <a class="card card-pad" href="#/worker/${esc(w.id)}" style="display:block">
      <div class="row" style="gap:12px;align-items:center">
        ${w.photo ? `<img src="${esc(w.photo)}" alt="" style="width:54px;height:54px;border-radius:50%;object-fit:cover;flex:0 0 auto">`
          : `<span style="width:54px;height:54px;border-radius:50%;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy);flex:0 0 auto">${icon('user')}</span>`}
        <div style="flex:1;min-width:0">
          <div class="row" style="gap:6px;align-items:center;flex-wrap:wrap"><b style="font-size:15px">${esc(w.name || '')}</b>${w.id_verified ? `<span class="chip ok">${icon('check')} ${esc(isAr() ? 'موثقة' : 'Verified')}</span>` : ''}</div>
          <div class="tiny muted" style="margin-top:2px">${esc((w.services || []).map(svcName).join(' · '))}</div>
          <div class="tiny muted" style="margin-top:2px">${esc((w.areas || []).map(areaName).join('، '))}</div>
        </div>
        <div style="text-align:end;flex:0 0 auto">
          <div style="font-weight:800;display:flex;align-items:center;gap:4px;justify-content:flex-end">${icon('star')} ${esc(w.rating ? String(w.rating) : '—')}</div>
          <div class="tiny muted">${w.rating_count ? w.rating_count + ' ' + esc(t('review_one')) : ''}</div>
        </div>
      </div>
    </a>`;
  return {
    html: `<div class="view">${topbar({ back: '/' })}
      <div style="padding:20px 16px 4px">
        <h1 style="font-family:'Amiri',serif;font-size:26px">${esc(t('workers_public'))}</h1>
        <p class="small muted" style="margin-top:2px">${esc(isAr() ? 'اختار الخدمة واطلب، ومنوصلك بعاملة من هاللائحة.' : 'Pick a service and request - we send one of these workers.')}</p>
      </div>
      <div style="padding:10px 16px 0">
        <div class="card card-pad" style="background:linear-gradient(100deg,#0F2743,#16334F);color:#fff;border-color:rgba(200,162,74,.35)">
          <b style="font-size:15px">${esc(isAr() ? 'بدك تشتغلي مع بيرانا؟' : 'Want to work with Pirana?')}</b>
          <p class="small" style="color:rgba(255,255,255,.72);margin:6px 0 10px">${esc(isAr() ? 'سجّلي، نوثّق ملفك، وبتوصلك عروض شغل بمنطقتك.' : 'Register, get verified, and receive job offers in your area.')}</p>
          <a class="btn btn-gold btn-sm" href="#/join">${esc(isAr() ? 'اعرفي أكتر وسجّلي' : 'Learn more and register')}</a>
        </div>
      </div>
      <div class="section" style="padding-top:10px;display:flex;flex-direction:column;gap:10px">
        ${rows.length ? rows.map(card).join('') : `<div class="empty">${icon('user')}<b>${esc(t('workers_empty'))}</b><p class="small">${esc(t('workers_empty_p'))}</p><a class="btn btn-gold btn-sm" href="#/signup?next=/work&mode=worker" style="margin-top:10px">${esc(t('become_worker'))}</a></div>`}
      </div>
      ${tabbar('home')}
    </div>`
  };
}

/* starting price line: a real label from the database when one is set,
   otherwise "from $N". A label wins because the unit is part of the price. */
const svcPrice = (x) => {
  if (!x) return '';
  const lab = isAr() ? x.label_ar : x.label_en;
  if (lab) return lab;
  if (x.price_from != null && x.price_from !== '') return (isAr() ? 'يبدأ من ' : 'from ') + money(x.price_from);
  return '';
};

/* ---------------- HOME ---------------- */
export async function home() {
  await loadMe();
  const s = S.lang;
  let eager = 0;
  const tile = (x) => {
    const first = eager++ < 4; /* the first screen must never look empty */
    return `
    <a class="svc" href="#/service/${x.code}">
      <img class="ph" src="assets/img/${x.code}.webp" alt="" width="720" height="540"
        loading="${first ? 'eager' : 'lazy'}" ${first ? 'fetchpriority="high"' : 'decoding="async"'}>
      <div class="tx">
        <b>${esc(L(x))}</b>
        <span>${esc(s === 'ar' ? x.sub_ar : x.sub_en)}</span>
        ${svcPrice(x) ? `<em>${esc(svcPrice(x))}</em>` : ''}
      </div>
    </a>`;
  };
  const svcs = SERVICES.filter(x => !x.worker_only && !x.group).map(tile).join('');
  const consults = SERVICES.filter(x => x.group === 'consult').map(tile).join('');

  return {
    html: `<div class="view">
      ${topbar({ right: ME ? `<a class="iconbtn" href="#/account">${icon('user')}</a>` : '' })}
      <section class="hero">
        <div class="eyebrow">${esc(t('hero_kicker'))}</div>
        <h1>${t('hero_h1')}</h1>
        <p>${esc(t('hero_p'))}</p>
        <div class="cta-row">
          <a class="btn btn-gold" href="#/request/cleaning">${icon('spark')} ${esc(t('book'))}</a>
          <a class="btn btn-ghost" href="#/orders">${icon('list')} ${esc(t('track'))}</a>
        </div>
        <div class="stats">
          <div><b>${SERVICES.filter(x => !x.worker_only).length}</b><span>${esc(t('hero_stat1'))}</span></div>
          <div><b>${AREAS.length}</b><span>${esc(t('hero_stat2'))}</span></div>
          <div><b>24/7</b><span>${esc(t('hero_stat3'))}</span></div>
        </div>
      </section>

      <section class="section">
        <div class="section-head"><h2>${esc(t('services'))}</h2><a href="#/workers" class="small" style="color:var(--gold);font-weight:700;text-decoration:none">${esc(t('workers_page'))} →</a></div>
        <div class="svc-grid">${svcs}</div>
      </section>

      <section class="section">
        <div class="section-head"><h2>${esc(isAr() ? 'استشارات' : 'Consultations')}</h2></div>
        <div class="svc-grid">${consults}</div>
        <p class="tiny muted" style="margin-top:8px">${esc(isAr() ? 'الاستشارة رأي وتوجيه، ومش بديل عن زيارة الطبيب.' : 'A consultation is advice and guidance, not a substitute for seeing a doctor.')}</p>
      </section>

      <section class="section">
        <div class="section-head"><h2>${esc(t('how'))}</h2></div>
        <div class="card card-pad" style="display:flex;flex-direction:column;gap:16px">
          ${[['1', 'step1', 'step1p'], ['2', 'step2', 'step2p'], ['3', 'step3', 'step3p']].map(([n, a, b]) => `
            <div class="row" style="align-items:flex-start">
              <span style="width:30px;height:30px;border-radius:50%;background:var(--gold-soft);color:#8A6A22;display:grid;place-items:center;font-weight:800;font-size:13px;flex:0 0 auto">${n}</span>
              <div><b style="font-size:14.5px">${esc(t(a))}</b><div class="small muted">${esc(t(b))}</div></div>
            </div>`).join('')}
        </div>
      </section>

      <section class="section">
        <a class="card" href="#/shop" style="display:block;padding:18px;background:linear-gradient(120deg,#0F2743,#1B3E63);color:#fff;border-color:rgba(200,162,74,.3)">
          <div class="row between">
            <div>
              <div class="latin" style="font-size:10px;color:var(--gold-2)">${esc(t('shop_kicker'))}</div>
              <h2 style="font-family:'Amiri',serif;font-size:21px;margin:4px 0 4px">${esc(t('shop'))}</h2>
              <p style="font-size:12.5px;color:rgba(255,255,255,.66);max-width:30ch">${esc(t('shop_p'))}</p>
            </div>
            <span class="btn btn-gold btn-sm">${esc(t('shop_cta'))}</span>
          </div>
        </a>
      </section>

      <section class="section">
        <div class="grid2" style="gap:10px">
          <a class="card card-pad" href="#/signup?next=/work&mode=worker" style="display:block">
            <span class="ic" style="width:38px;height:38px;border-radius:12px;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy);margin-bottom:8px">${icon('lotus')}</span>
            <b style="font-size:14px;display:block">${esc(t('worker_cta'))}</b>
            <span class="small muted" style="display:block;margin-top:2px">${esc(t('worker_p'))}</span>
          </a>
          <a class="card card-pad" href="#/sell" style="display:block">
            <span class="ic" style="width:38px;height:38px;border-radius:12px;background:var(--coral-soft);display:grid;place-items:center;color:var(--coral);margin-bottom:8px">${icon('shop')}</span>
            <b style="font-size:14px;display:block">${esc(t('seller_cta'))}</b>
            <span class="small muted" style="display:block;margin-top:2px">${esc(t('seller_p'))}</span>
          </a>
        </div>
      </section>

      <div class="foot">
        ${brandMark(34)}
        <div class="nm">${esc(APP.brand.ar)}</div>
        <div class="lt">${esc(APP.brand.lat)}</div>
        <div>${esc(APP.brand.tag_ar)} · بيروت، لبنان</div>
        <div style="margin-top:6px"><a href="mailto:piranaplus@mailfence.com" style="color:inherit;text-decoration:none">piranaplus@mailfence.com</a></div>
      </div>
      ${tabbar('home')}
    </div>`
  };
}

/* ---------------- AUTH ---------------- */
export async function loginView(params) {
  await loadMe();
  if (ME) { go('/account', true); return { html: '' }; }
  const next = params.next || '/';
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/' })}
      <div style="padding:26px 22px 6px">
        <h1 style="font-family:'Amiri',serif;font-size:27px">${esc(t('login'))}</h1>
        <p class="small muted" style="margin-top:4px">${esc(t('login_p'))}</p>
      </div>
      <form class="form" id="f-login">
        <div class="field"><label>${esc(t('phone'))}</label>
          <input name="phone" inputmode="tel" autocomplete="tel" placeholder="03 123 456" required></div>
        <div class="field"><label>${esc(t('pin'))}</label>
          <input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" autocomplete="one-time-code" placeholder="••••" required></div>
        <button class="btn btn-navy btn-block" type="submit">${esc(t('login'))}</button>
        <div class="small muted" style="text-align:center;margin-top:2px">
          <a href="#/signup?next=${encodeURIComponent(next)}" style="color:var(--gold);font-weight:700">${esc(t('no_account'))}</a>
        </div>
      </form>
    </div>`,
    after() {
      document.getElementById('f-login').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          const r = await api.rpc('login', { phone: fd.get('phone'), pin: fd.get('pin') });
          S.token = r.token; localStorage.setItem('pirana_token', r.token);
          await loadMe();
          toast(t('welcome') + ' ' + (r.account.name || ''));
          go(next);
        } catch (err) {
          toast(err.message === 'bad_pin' ? t('bad_pin') : t('err_generic'), 'err');
        }
      });
    }
  };
}

export async function signupView(params) {
  await loadMe();
  if (ME) { go('/account', true); return { html: '' }; }
  const next = params.next || '/';
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/login' })}
      <div style="padding:26px 22px 6px">
        <h1 style="font-family:'Amiri',serif;font-size:27px">${esc(t('signup'))}</h1>
        <p class="small muted" style="margin-top:4px">${esc(t('signup_p'))}</p>
      </div>
      <form class="form" id="f-signup">
        <div class="field"><label>${esc(t('name'))}</label>
          <input name="name" autocomplete="name" placeholder="${isAr() ? 'اسمك الكامل' : 'Your full name'}" required></div>
        <div class="field"><label>${esc(t('phone'))}</label>
          <input name="phone" inputmode="tel" autocomplete="tel" placeholder="03 123 456" required></div>
        <div class="field"><label>${esc(t('pin'))}</label>
          <input name="pin" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="••••" required>
          <span class="hint">${isAr() ? '4 أرقام بتتذكرها، بتستخدمها للدخول.' : '4 digits you will use to sign in.'}</span></div>
        <div class="field"><label>${esc(t('modes'))}</label>
          <div class="choice grid" id="modes">
            <button type="button" class="on" data-mode="customer">${icon('user')} ${esc(t('customer_mode'))}</button>
            <button type="button" data-mode="worker">${icon('lotus')} ${esc(t('worker_mode'))}</button>
            <button type="button" data-mode="seller">${icon('shop')} ${esc(t('seller_mode'))}</button>
          </div>
          <span class="hint">${isAr() ? 'بتقدر تضيف الأوضاع التانية بعدين من حسابك.' : 'You can add the other modes later from your account.'}</span>
        </div>
        <button class="btn btn-gold btn-block" type="submit">${esc(t('signup'))}</button>
        <div class="small muted" style="text-align:center"><a href="#/login" style="color:var(--gold);font-weight:700">${esc(t('have_account'))}</a></div>
      </form>
    </div>`,
    after() {
      const modes = new Set(['customer']);
      (params.mode || '').split(',').filter(Boolean).forEach((m) => modes.add(m));
      document.querySelectorAll('#modes button').forEach(b => { if (modes.has(b.dataset.mode)) b.classList.add('on'); });
      document.querySelectorAll('#modes button').forEach(b => b.addEventListener('click', () => {
        const m = b.dataset.mode;
        if (m === 'customer') return;
        if (modes.has(m)) { modes.delete(m); b.classList.remove('on'); } else { modes.add(m); b.classList.add('on'); }
      }));
      document.getElementById('f-signup').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const phone = String(fd.get('phone')).replace(/\D/g, '');
        if (phone.length < 7) return toast(t('phone_bad'), 'err');
        if (!/^\d{4}$/.test(String(fd.get('pin')))) return toast(t('pin_len'), 'err');
        try {
          const r = await api.rpc('signup', {
            phone, pin: fd.get('pin'), name: fd.get('name'),
            modes: { customer: true, worker: modes.has('worker'), seller: modes.has('seller') }
          });
          S.token = r.token; localStorage.setItem('pirana_token', r.token);
          await loadMe();
          toast(t('welcome') + ' ' + (r.account.name || ''));
          if (modes.has('worker')) go('/work'); else if (modes.has('seller')) go('/sell'); else go(next);
        } catch (err) {
          toast(err.message === 'phone_exists' ? t('phone_exists') : t('err_generic'), 'err');
        }
      });
    }
  };
}

/* ---------------- SERVICE REQUEST ---------------- */
const draft = {};
export async function requestView(params) {
  await loadMe();
  const s = svc(params.code);
  draft.service = params.code;
  const today = new Date().toISOString().slice(0, 10);
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/' })}
      <div class="steps"><span class="s on"></span><span class="s"></span><span class="s"></span></div>
      <div class="step-label"><span>${esc(t('step'))} 1 ${esc(t('of'))} 3</span><b>${esc(t('details'))}</b></div>
      <div style="padding:16px 16px 0;display:flex;align-items:center;gap:12px">
        <span style="width:46px;height:46px;border-radius:14px;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy)">${icon(s.icon)}</span>
        <div><b style="font-size:17px">${esc(svcName(params.code))}</b><div class="small muted">${esc(isAr() ? s.sub_ar : s.sub_en)}</div></div>
        ${svcPrice(s) ? `<div style="margin-inline-start:auto;text-align:end;max-width:46%"><b style="color:var(--navy);font-size:14px;line-height:1.5;display:block">${esc(svcPrice(s))}</b></div>` : ''}
      </div>
      ${s.centre_only ? `<div style="padding:12px 16px 0"><div class="card card-pad" style="box-shadow:none;background:var(--gold-soft)"><b>${esc(isAr() ? 'الخدمة بتتم بمركز' : 'This service is at a centre')}</b><div class="small muted" style="margin-top:2px">${esc(isAr() ? 'ما في زيارة منزلية للمساج. اختار المنطقة ومنحددلك المركز.' : 'No home visits for massage. Pick the area and we confirm the centre.')}</div></div></div>` : ''}
      ${s.consult ? `<div style="padding:12px 16px 0"><div class="card card-pad" style="box-shadow:none"><div class="small muted">${esc(isAr() ? 'الاستشارة رأي وتوجيه، ومش بديل عن زيارة الطبيب.' : 'A consultation is advice and guidance, not a substitute for seeing a doctor.')}</div></div></div>` : ''}
      <form class="form" id="f-req">
        <div class="field"><label>${esc(t('area'))}</label>
          <select name="area" required>
            <option value="">${esc(t('select'))}</option>
            ${AREAS.map(a => `<option value="${a.code}">${esc(L(a))}</option>`).join('')}
          </select></div>
        ${s.centre_only ? '' : `<div class="field"><label>${esc(t('address'))}</label>
          <input name="address" placeholder="${isAr() ? 'الشارع، المبنى، الطابق' : 'Street, building, floor'}" required></div>`}
        ${s.consult ? `<div class="field"><label>${esc(isAr() ? 'طريقة الاستشارة' : 'Consultation format')}</label>
          <select name="format">
            <option value="phone">${isAr() ? 'مكالمة هاتفية' : 'Phone call'}</option>
            <option value="video">${isAr() ? 'فيديو' : 'Video'}</option>
            <option value="place">${isAr() ? 'بالمكان' : 'In person'}</option>
          </select></div>` : ''}
        <div class="grid2">
          <div class="field"><label>${esc(t('date'))}</label>
            <input type="date" name="date" min="${today}" value="${today}"></div>
          <div class="field"><label>${esc(t('time'))}</label>
            <select name="slot">
              <option value="morning">${isAr() ? 'صباحاً (8–12)' : 'Morning (8–12)'}</option>
              <option value="afternoon">${isAr() ? 'بعد الظهر (12–4)' : 'Afternoon (12–4)'}</option>
              <option value="evening">${isAr() ? 'مساءً (4–8)' : 'Evening (4–8)'}</option>
              <option value="asap">${isAr() ? 'بأسرع وقت' : 'As soon as possible'}</option>
            </select></div>
        </div>
        ${params.code === 'cargo' ? `
        <div class="grid2">
          <div class="field"><label>${esc(t('origin'))}</label><input name="origin" placeholder="${isAr() ? 'مرفأ / مدينة' : 'Port / city'}"></div>
          <div class="field"><label>${esc(t('destination'))}</label><input name="destination" placeholder="${isAr() ? 'مرفأ / مدينة' : 'Port / city'}"></div>
        </div>
        <div class="field"><label>${esc(t('goods'))}</label><input name="goods" placeholder="${isAr() ? 'نوع البضاعة والوزن' : 'Goods and weight'}"></div>` : ''}
        ${params.code === 'restaurants' ? `<div class="field"><label>${isAr() ? 'عدد الأشخاص' : 'Guests'}</label><input name="guests" inputmode="numeric" placeholder="4"></div>` : ''}
        <div class="field"><label>${esc(t('notes'))} <span class="muted">(${esc(t('optional'))})</span></label>
          <textarea name="notes" placeholder="${isAr() ? 'أي تفاصيل بتساعدنا نخدمك أحسن' : 'Anything that helps us serve you better'}"></textarea></div>
        <button class="btn btn-gold btn-block" type="submit">${esc(t('next'))} ${icon('arrow')}</button>
      </form>
    </div>`,
    after() {
      document.getElementById('f-req').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        draft.area = fd.get('area'); draft.address = fd.get('address');
        draft.date = fd.get('date'); draft.slot = fd.get('slot'); draft.notes = fd.get('notes');
        draft.details = {};
        ['origin', 'destination', 'goods', 'guests', 'format'].forEach(k => { if (fd.get(k)) draft.details[k] = fd.get(k); });
        if (s.centre_only) draft.details.centre = true;
        if (!draft.area || (!s.centre_only && !draft.address)) return toast(t('required'), 'err');
        if (!ME) { showGuestSheet(); return; }
        showConfirm();
      });
    }
  };
}


function showGuestSheet() {
  sheet(`<div class="form">
    <h3 style="font-family:'Amiri',serif;font-size:21px">${esc(t('review'))}</h3>
    <p class="small muted" style="margin:0 0 8px">${esc(t('guest_name_phone'))}</p>
    <div class="field"><label>${esc(t('name'))}</label>
      <input id="g-name" autocomplete="name" placeholder="${esc(isAr() ? 'اسمك الكامل' : 'Your full name')}" required></div>
    <div class="field"><label>${esc(t('phone'))}</label>
      <input id="g-phone" inputmode="tel" autocomplete="tel" placeholder="03 123 456" required></div>
    <button class="btn btn-gold btn-block" id="g-send">${esc(t('submit_request'))}</button>
    <button class="btn btn-outline btn-block" data-close>${esc(t('back'))}</button>
  </div>`, (wrap, close) => {
    const btn = wrap.querySelector('#g-send');
    btn.addEventListener('click', async () => {
      const name = wrap.querySelector('#g-name').value.trim();
      const phone = String(wrap.querySelector('#g-phone').value).replace(/\D/g, '');
      if (name.length < 2) return toast(t('required'), 'err');
      if (phone.length < 7) return toast(t('phone_bad'), 'err');
      btn.disabled = true; btn.textContent = t('loading');
      try {
        const r = await api.rpc('guest_request', {
          name, phone, service: draft.service, area: draft.area, address: draft.address,
          date: draft.date, slot: draft.slot, notes: draft.notes, details: draft.details
        });
        S.token = r.token; localStorage.setItem('pirana_token', r.token);
        try { sessionStorage.setItem('pirana_new_pin', r.pin || ''); } catch (e) { }
        await loadMe();
        close();
        go('/request-done/' + r.code);
      } catch (e) {
        btn.disabled = false; btn.textContent = t('submit_request');
        if (String(e.message || '').includes('phone_exists')) { close(); showGuestLogin(); return; }
        toast(t('err_generic'), 'err');
      }
    });
  });
}

function showGuestLogin() {
  sheet(`<div class="form">
    <h3 style="font-family:'Amiri',serif;font-size:21px">${esc(t('phone_registered'))}</h3>
    <p class="small muted" style="margin:0 0 8px">${esc(t('phone_registered_p'))}</p>
    <div class="field"><label>${esc(t('phone'))}</label><input id="gl-phone" inputmode="tel" placeholder="03 123 456"></div>
    <div class="field"><label>${esc(t('pin'))}</label><input id="gl-pin" inputmode="numeric" maxlength="4" placeholder="••••"></div>
    <button class="btn btn-gold btn-block" id="gl-go">${esc(t('login'))}</button>
  </div>`, (wrap, close) => {
    const btn = wrap.querySelector('#gl-go');
    btn.addEventListener('click', async () => {
      const phone = String(wrap.querySelector('#gl-phone').value).replace(/\D/g, '');
      const pin = String(wrap.querySelector('#gl-pin').value).trim();
      btn.disabled = true; btn.textContent = t('loading');
      try {
        const r = await api.rpc('login', { phone, pin });
        S.token = r.token; localStorage.setItem('pirana_token', r.token);
        await loadMe();
        const req = await api.rpc('request_create', {
          token: S.token, service: draft.service, area: draft.area, address: draft.address,
          date: draft.date, slot: draft.slot, notes: draft.notes, details: draft.details
        });
        close();
        go('/request-done/' + req.code);
      } catch (e) {
        btn.disabled = false; btn.textContent = t('login');
        toast(t('bad_pin'), 'err');
      }
    });
  });
}

function showConfirm() {
  const s = svc(draft.service);
  sheet(`<div class="form">
    <h3 style="font-family:'Amiri',serif;font-size:21px">${esc(t('review'))}</h3>
    <div class="card card-pad" style="box-shadow:none">
      <div class="kv"><span>${esc(t('service'))}</span><b>${esc(svcName(draft.service))}</b></div>
      <div class="kv"><span>${esc(t('area'))}</span><b>${esc(areaName(draft.area))}</b></div>
      <div class="kv"><span>${esc(t('address'))}</span><b>${esc(draft.address)}</b></div>
      <div class="kv"><span>${esc(t('date'))}</span><b>${esc(fmtDate(draft.date))}</b></div>
      <div class="kv"><span>${esc(t('time'))}</span><b>${esc(slotLabel(draft.slot))}</b></div>
      ${draft.notes ? `<div class="kv"><span>${esc(t('notes'))}</span><b>${esc(draft.notes)}</b></div>` : ''}
    </div>
    <button class="btn btn-gold btn-block" id="send-req">${esc(t('submit_request'))}</button>
    <button class="btn btn-outline btn-block" data-close>${esc(t('back'))}</button>
  </div>`, (wrap, close) => {
    wrap.querySelector('#send-req').addEventListener('click', async () => {
      const btn = wrap.querySelector('#send-req');
      btn.disabled = true; btn.textContent = t('loading');
      try {
        const r = await api.rpc('request_create', {
          token: S.token, service: draft.service, area: draft.area, address: draft.address,
          date: draft.date, slot: draft.slot, notes: draft.notes, details: draft.details
        });
        close();
        go('/request-done/' + r.code);
      } catch (e) {
        btn.disabled = false; btn.textContent = t('submit_request');
        toast(t('err_generic'), 'err');
      }
    });
  });
}

export async function requestDone(params) {
  let newPin = '';
  try { newPin = sessionStorage.getItem('pirana_new_pin') || ''; sessionStorage.removeItem('pirana_new_pin'); } catch (e) { }
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/' })}
      <div style="padding:36px 24px;text-align:center">
        <div style="width:74px;height:74px;border-radius:50%;background:var(--ok-soft);color:var(--ok);display:grid;place-items:center;margin:0 auto 16px">${icon('check')}</div>
        <h1 style="font-family:'Amiri',serif;font-size:26px">${esc(t('request_sent'))}</h1>
        <p class="small muted" style="margin:6px auto 0;max-width:28ch">${esc(t('request_sent_p'))}</p>
        <div class="card card-pad" style="margin:22px 0">
          <div class="tiny muted">${esc(t('request_code'))}</div>
          <div style="font-size:26px;font-weight:800;letter-spacing:.06em">${esc(params.code)}</div>
        </div>
        ${newPin ? `<div class="card card-pad" style="margin:0 0 18px;border-color:var(--gold)">
          <div class="tiny muted">${esc(t('your_pin'))}</div>
          <div style="font-size:30px;font-weight:800;letter-spacing:.18em;color:var(--navy)">${esc(newPin)}</div>
          <div class="small muted" style="margin-top:4px">${esc(t('your_pin_p'))}</div>
        </div>` : ''}
        <a class="btn btn-navy btn-block" href="#/track/${esc(params.code)}">${esc(t('track_now'))}</a>
        <a class="btn btn-outline btn-block" href="#/" style="margin-top:10px">${esc(t('back_home'))}</a>
      </div>
    </div>`
  };
}

export async function trackView(params) {
  await loadMe();
  if (!needAuth('/track/' + params.code)) return { html: '' };
  const d = await api.rpc('request_get', { token: S.token, code: params.code });
  const r = d.request;
  const flow = r.service === 'cargo' ? ['new', 'assigned', 'accepted', 'onway', 'arrived', 'working', 'done'] : ['new', 'routing', 'accepted', 'onway', 'arrived', 'working', 'done'];
  const idx = Math.max(0, flow.indexOf(r.status));
  const myId = (S.account && S.account.id) || '';
  const isAssignedWorker = !!(d.worker && d.worker.account_id && d.worker.account_id === myId);
  const WNEXT = { accepted: 'onway', assigned: 'onway', onway: 'arrived', arrived: 'working', working: 'done' };
  const nextSt = isAssignedWorker ? (WNEXT[r.status] || '') : '';
  const nextLabel = nextSt ? t(nextSt === 'onway' ? 'act_onway' : nextSt === 'arrived' ? 'act_arrived' : nextSt === 'working' ? 'act_start' : 'act_finish') : '';
  const atOf = (st) => {
    const hits = (r.events || []).filter(e => e && e.status === st);
    return hits.length ? hits[hits.length - 1].at : '';
  };
  return {
    html: `<div class="view">
      ${topbar({ back: '/orders' })}
      <div style="padding:18px 16px 4px">
        <div class="row between">
          <div><div class="tiny muted">${esc(t('request_code'))}</div><b style="font-size:20px;letter-spacing:.05em">${esc(r.code)}</b></div>
          ${chip(r.status)}
        </div>
      </div>
      <div class="section" style="padding-top:12px">
        <div class="card card-pad">
          <div class="kv"><span>${esc(t('service'))}</span><b>${esc(svcName(r.service))}</b></div>
          <div class="kv"><span>${esc(t('area'))}</span><b>${esc(areaName(r.area))}</b></div>
          <div class="kv"><span>${esc(t('date'))}</span><b>${esc(fmtDate(r.date))} · ${esc(slotLabel(r.slot))}</b></div>
          <div class="kv"><span>${esc(t('address'))}</span><b>${esc(r.address)}</b></div>
          ${r.price ? `<div class="kv"><span>${esc(t('price'))}</span><b>${money(r.price)}</b></div>` : ''}
        </div>
      </div>
      ${isAssignedWorker ? `<div class="section" style="padding-top:0">
        <div class="card card-pad">
          <div class="section-head" style="margin-bottom:8px"><h2 style="font-size:16px">${esc(isAr() ? 'المال — بكل وضوح' : 'The money, plainly')}</h2></div>
          ${moneyLines(r.price || (svc(r.service) || {}).price_from || 0, {
            unit: unitLabel(r.service),
            note: r.price ? (isAr() ? 'السعر النهائي اللي حطّه المكتب.' : 'The final price the office set.')
                          : (isAr() ? 'السعر المبدئي — المكتب بيثبّت السعر النهائي بعد تفاصيل الشغل.' : 'The starting price — the office sets the final one once it has the details.')
          })}
        </div>
      </div>` : ''}
      <div class="section">
        <div class="section-head"><h2 style="font-size:19px">${esc(t('status'))}</h2></div>
        <div class="card card-pad">
          <div class="timeline">
            ${flow.map((st, i) => `<div class="tl ${i < idx ? 'done' : i === idx ? 'on' : ''}">
              <b>${esc(stLabel(st))}</b>
              <span>${i <= idx && atOf(st) ? fmtDateTime(atOf(st)) : ''}</span>
            </div>`).join('')}
          </div>
        </div>
      </div>
      ${nextSt ? `<div class="section" style="padding-top:0"><div class="card card-pad">
        <div class="row between"><span class="small muted">${esc(t('job_progress'))}</span>${chip(r.status)}</div>
        <button class="btn btn-gold btn-block" id="wstatus" data-next="${esc(nextSt)}" style="margin-top:10px">${icon('check')} ${esc(nextLabel)}</button>
      </div></div>` : ''}
      ${d.worker ? `<div class="section"><a class="card card-pad row" href="#/worker/${esc(d.worker.account_id || '')}" style="text-decoration:none;color:inherit">
        ${d.worker.photos && d.worker.photos[0]
        ? `<img src="${esc(d.worker.photos[0])}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`
        : `<span class="ic" style="width:44px;height:44px;border-radius:50%;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy)">${icon('user')}</span>`}
        <div style="flex:1"><div class="tiny muted">${esc(t('worker'))}</div><b>${esc(d.worker.name)}</b>
          <div class="small muted">${'★'.repeat(Math.round(d.worker.rating || 0))} ${esc(String(d.worker.rating || ''))}${d.worker.rating_count ? ' · ' + d.worker.rating_count + ' ' + esc(t(d.worker.rating_count === 1 ? 'review_one' : 'review_many')) : ''}</div></div>
        <span class="chip plain">${icon('arrow')}</span>
      </a></div>` : ''}
      ${r.status === 'done' && d.worker && !d.my_review ? `<div class="section" style="padding-top:0"><button class="btn btn-gold btn-block" id="rate-worker">${icon('star')} ${esc(t('rate_worker'))}</button></div>` : ''}
      ${d.my_review ? `<div class="section" style="padding-top:0"><div class="card card-pad">
        <div class="row between"><span class="small muted">${esc(t('your_rating'))}</span><b style="color:var(--gold)">${'★'.repeat(d.my_review.rating)}</b></div>
        ${d.my_review.comment ? `<p class="small" style="margin-top:4px">${esc(d.my_review.comment)}</p>` : ''}
      </div></div>` : ''}
      <div class="section"><button class="btn btn-navy btn-block" id="open-chat">${icon('list')} ${isAr() ? 'محادثة الطلب' : 'Request chat'}</button></div>
      ${['new', 'routing', 'assigned', 'accepted'].includes(r.status) ? `<div class="section" style="padding-top:0"><button class="btn btn-outline btn-block" id="cancel-req">${esc(t('cancel'))}</button></div>` : ''}
      ${tabbar('orders')}
    </div>`,
    after() {
      const ws = document.getElementById('wstatus');
      if (ws) ws.addEventListener('click', async () => {
        try { await api.rpc('worker_set_status', { token: S.token, request_code: params.code, status: ws.dataset.next }); toast(t('done')); render(); }
        catch (e) { toast(t('err_generic'), 'err'); }
      });
      const oc = document.getElementById('open-chat');
      if (oc) oc.addEventListener('click', () => chatSheet('request', r.id, svcName(r.service) + ' · ' + r.code));
      const rw = document.getElementById('rate-worker');
      if (rw) rw.addEventListener('click', () => ratingSheet('request', r.id, r.code, t('rate_worker'), () => render()));
      const c = document.getElementById('cancel-req');
      if (c) c.addEventListener('click', async () => {
        try { await api.rpc('request_cancel', { token: S.token, code: params.code }); toast(t('done')); render(); }
        catch (e) { toast(t('err_generic'), 'err'); }
      });
    }
  };
}


/* ---------------- in-app chat ---------------- */
export function chatSheet(kind, id, title) {
  sheet(`<div style="display:flex;flex-direction:column;height:66dvh">
    <div style="padding:0 16px 6px"><h3 style="font-family:'Amiri',serif;font-size:19px">${esc(title)}</h3>
      <p class="tiny muted">${isAr() ? 'بدون أرقام موبايل — كل الحكي هون.' : 'No phone numbers — everything stays here.'}</p></div>
    <div id="msgs" style="flex:1;overflow:auto;padding:6px 16px;display:flex;flex-direction:column;gap:8px"></div>
    <form id="f-msg" style="display:flex;gap:8px;padding:10px 16px;border-top:1px solid var(--line)">
      <input name="body" autocomplete="off" placeholder="${isAr() ? 'اكتب رسالة' : 'Type a message'}" style="flex:1;border:1.5px solid var(--line);border-radius:12px;padding:12px;min-height:46px">
      <button class="btn btn-gold" style="height:46px;padding:0 16px" type="submit" aria-label="${isAr() ? 'أرسل' : 'Send'}">${icon('arrow')}</button>
    </form>
  </div>`, (wrap) => {
    const box = wrap.querySelector('#msgs');
    const paint = (rows) => {
      box.innerHTML = rows.length ? rows.map(m => `
        <div style="align-self:${m.mine ? 'flex-end' : 'flex-start'};max-width:80%">
          <div style="background:${m.mine ? 'var(--navy)' : '#fff'};color:${m.mine ? '#fff' : 'var(--ink)'};border:1px solid ${m.mine ? 'var(--navy)' : 'var(--line)'};padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.45">${esc(m.body)}</div>
          <div class="tiny muted" style="margin-top:3px;text-align:${m.mine ? 'end' : 'start'}">${esc(m.mine ? '' : (m.sender_name || '') + ' · ')}${esc(fmtDateTime(m.at))}</div>
        </div>`).join('') : `<div class="empty" style="padding:20px">${icon('list')}<b>${isAr() ? 'ما في رسائل بعد' : 'No messages yet'}</b></div>`;
      box.scrollTop = box.scrollHeight;
    };
    const load = async () => {
      try { paint(await api.rpc('messages', { token: S.token, thread_kind: kind, thread_id: id })); } catch (e) { }
    };
    load();
    wrap.querySelector('#f-msg').addEventListener('submit', async (e) => {
      e.preventDefault();
      const inp = e.target.querySelector('input[name=body]');
      const v = inp.value.trim(); if (!v) return;
      inp.value = '';
      try { await api.rpc('message_send', { token: S.token, thread_kind: kind, thread_id: id, body: v }); load(); }
      catch (err) { toast(t('err_generic'), 'err'); }
    });
    const timer = setInterval(load, 5000);
    const obs = new MutationObserver(() => { if (!document.body.contains(wrap)) { clearInterval(timer); obs.disconnect(); } });
    obs.observe(document.body, { childList: true });
  });
}


/* ---------------- ratings ---------------- */
export function ratingSheet(kind, id, ref, title, onDone) {
  let stars = 5;
  sheet(`<div class="form">
    <h3 style="font-family:'Amiri',serif;font-size:20px">${esc(title)}</h3>
    <div class="row" id="stars" style="gap:4px;justify-content:center;margin:8px 0 2px">
      ${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" style="background:none;border:0;padding:2px 3px;color:var(--gold);font-size:32px;line-height:1">★</button>`).join('')}
    </div>
    <div class="field"><label>${esc(t('comment'))}</label>
      <textarea id="rcomment" placeholder="${isAr() ? 'شو عجبك؟ وشو فينا نحسّن؟' : 'What went well? What could be better?'}"></textarea></div>
    <button class="btn btn-gold btn-block" id="send-review">${esc(t('send_review'))}</button>
    <button class="btn btn-outline btn-block" type="button" data-close>${esc(t('cancel'))}</button>
  </div>`, (wrap, close) => {
    const paint = () => wrap.querySelectorAll('#stars button').forEach(b => b.style.opacity = Number(b.dataset.n) <= stars ? 1 : .25);
    paint();
    wrap.querySelectorAll('#stars button').forEach(b => b.addEventListener('click', () => { stars = Number(b.dataset.n); paint(); }));
    wrap.querySelector('#send-review').addEventListener('click', async () => {
      const btn = wrap.querySelector('#send-review');
      btn.disabled = true; btn.textContent = t('loading');
      try {
        await api.rpc('review_create', {
          token: S.token, thread_kind: kind, thread_id: id, ref,
          rating: stars, comment: wrap.querySelector('#rcomment').value.trim()
        });
        close(); toast(t('rating_sent'));
        if (onDone) onDone(); else render();
      } catch (e) {
        btn.disabled = false; btn.textContent = t('send_review');
        toast(t('err_generic'), 'err');
      }
    });
  });
}

/* ---------------- notifications ---------------- */
export async function notificationsSheet() {
  if (!S.token) return;
  const rows = await api.rpc('notifications', { token: S.token }).catch(() => []);
  sheet(`<div class="form" style="max-height:72dvh;overflow:auto">
    <div class="row between" style="align-items:center">
      <h3 style="font-family:'Amiri',serif;font-size:20px">${esc(t('notifications'))}</h3>
      ${rows.some(r => !r.read_at) ? `<button class="link" id="read-all" type="button">${esc(t('mark_all_read'))}</button>` : ''}
    </div>
    <div class="list">
      ${rows.length ? rows.map(n => `<div class="item" style="${n.read_at ? '' : 'background:rgba(200,162,74,.08)'}">
        <span class="ic">${icon(n.kind === 'review' ? 'star' : n.kind === 'points' ? 'spark' : n.kind === 'message' ? 'list' : 'bell')}</span>
        <div class="tx"><b>${esc(n.title)}</b><span>${esc(n.body || '')} · ${esc(rel(n.created_at))}</span></div>
      </div>`).join('') : `<div class="empty">${icon('bell')}<b>${esc(t('no_notifications'))}</b></div>`}
    </div>
    <button class="btn btn-outline btn-block" type="button" data-close>${esc(t('close'))}</button>
  </div>`, (wrap, close) => {
    const ra = wrap.querySelector('#read-all');
    if (ra) ra.addEventListener('click', async () => {
      try { await api.rpc('notification_read', { token: S.token }); } catch (e) { }
      close(); refreshBell(); render();
    });
  });
}

/* ---------------- worker profile ---------------- */
export async function workerProfileView(params) {
  await loadMe();
  const w = await api.rpc('worker_public', { account_id: params.id }).catch(() => null);
  if (!w) return { html: `<div class="view no-nav">${topbar({ back: '/orders' })}<div class="empty">${icon('user')}<b>${esc(t('none'))}</b></div></div>` };
  const stars = (n) => '★'.repeat(Math.round(n || 0)) + '☆'.repeat(5 - Math.round(n || 0));
  const gal = [...(w.photos || []), ...((w.docs || []).flatMap(d => (d && d.photos) || []))].filter((u, i, a) => u && a.indexOf(u) === i);
  return {
    html: `<div class="view">
      ${topbar({ back: '/orders' })}
      <div class="hero" style="padding:20px 18px 22px">
        <div class="row">
          ${gal.length
        ? `<img src="${esc(gal[0])}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid rgba(200,162,74,.5)">`
        : `<div style="width:64px;height:64px;border-radius:50%;background:rgba(200,162,74,.16);border:1px solid rgba(200,162,74,.4);display:grid;place-items:center;color:var(--gold-2)">${icon('user')}</div>`}
          <div><b style="font-size:19px;color:#fff">${esc(w.name)}</b>${w.id_verified ? `<span class="chip ok" style="margin-inline-start:6px">${esc(isAr() ? 'موثقة' : 'Verified')}</span>` : ''}
            <div class="small" style="color:var(--gold-2)">${stars(w.rating)} <span style="color:rgba(255,255,255,.7)">${w.rating ? w.rating : ''} ${w.rating_count ? '(' + w.rating_count + ')' : ''}</span></div>
            ${w.price_note ? `<div class="tiny" style="color:rgba(255,255,255,.6)">${esc(w.price_note)}</div>` : ''}
          </div>
        </div>
      </div>
      ${w.bio ? `<div class="section"><div class="card card-pad"><p class="small" style="line-height:1.6">${esc(w.bio)}</p></div></div>` : ''}
      <div class="section">
        <div class="card card-pad">
          <div class="kv"><span>${esc(t('your_services'))}</span><b>${esc(w.services.map(svcName).join(' · '))}</b></div>
          <div class="kv"><span>${esc(t('your_areas'))}</span><b>${esc(w.areas.map(areaName).join(' · '))}</b></div>
          ${w.availability ? `<div class="kv"><span>${esc(t('availability'))}</span><b>${esc(w.availability)}</b></div>` : ''}
        </div>
      </div>
      ${gal.length > 1 ? `<div class="section"><div class="section-head"><h2 style="font-size:17px">${esc(t('photos'))}</h2></div>
        <div class="row" style="gap:8px;overflow:auto">${gal.map(u => `<img src="${esc(u)}" alt="" style="width:112px;height:112px;border-radius:14px;object-fit:cover;flex:0 0 auto">`).join('')}</div></div>` : ''}
      <div class="section">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('reviews'))}</h2></div>
        <div class="list">
          ${w.reviews && w.reviews.length ? w.reviews.map(r => `<div class="card card-pad">
            <div class="row between"><b>${esc(r.author || '')}</b><span style="color:var(--gold)">${'★'.repeat(r.rating)}</span></div>
            ${r.comment ? `<p class="small" style="margin-top:4px">${esc(r.comment)}</p>` : ''}
            <div class="tiny muted" style="margin-top:4px">${esc(fmtDateTime(r.at))}</div>
          </div>`).join('') : `<div class="empty">${icon('star')}<b>${esc(t('no_reviews'))}</b></div>`}
        </div>
      </div>
      ${tabbar('orders')}
    </div>`
  };
}

/* ---------------- ORDERS (customer) ---------------- */
export async function ordersView() {
  await loadMe();
  if (!ME) return {
    html: `<div class="view">${topbar()}
      <div class="empty">${icon('list')}<b>${esc(t('no_requests'))}</b>
        <p class="small" style="margin:8px 0 14px">${esc(t('login_p'))}</p>
        <a class="btn btn-gold" href="#/login?next=/orders">${esc(t('login'))}</a></div>
      ${tabbar('orders')}</div>`
  };
  const [reqs, orders] = await Promise.all([
    api.rpc('request_list', { token: S.token }).catch(() => []),
    api.rpc('order_list', { token: S.token }).catch(() => [])
  ]);
  const reqHtml = reqs.length ? reqs.map(r => `
    <a class="item" href="#/track/${esc(r.code)}">
      <span class="ic">${icon(svc(r.service).icon)}</span>
      <div class="tx"><b>${esc(svcName(r.service))}</b><span>${esc(r.code)} · ${esc(areaName(r.area))} · ${esc(fmtDate(r.date || r.created_at))}</span></div>
      <div class="end">${chip(r.status)}</div>
    </a>`).join('') : `<div class="empty">${icon('list')}<b>${esc(t('no_requests'))}</b><p class="small">${esc(t('book'))} →</p><a class="btn btn-gold btn-sm" href="#/" style="margin-top:12px">${esc(t('services'))}</a></div>`;

  const ordHtml = orders.length ? orders.map(o => `
    <div class="item">
      <span class="ic">${icon('box')}</span>
      <div class="tx"><b>${esc(o.product_title)}</b><span>${esc(o.code)} · ${esc(t('qty'))} ${o.qty} · ${esc(money(o.total))}</span></div>
      <div class="end">${chip(o.status)}<button class="tiny" data-ochat="${esc(o.id)}" style="color:var(--gold);font-weight:700">${esc(t('chat'))}</button>
        ${o.status === 'completed' ? `<button class="tiny" data-orate="${esc(o.id)}" data-oref="${esc(o.code)}" style="color:var(--coral);font-weight:700">${esc(t('rate_seller'))}</button>` : ''}</div>
    </div>`).join('') : `<div class="empty">${icon('box')}<b>${esc(t('none'))}</b><p class="small">${esc(t('shop_cta'))} →</p><a class="btn btn-gold btn-sm" href="#/shop" style="margin-top:12px">${esc(t('shop'))}</a></div>`;

  return {
    html: `<div class="view">${topbar()}
      <div style="padding:20px 16px 6px"><h1 style="font-family:'Amiri',serif;font-size:26px">${esc(t('my_orders'))}</h1></div>
      <div class="section" style="padding-top:10px">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('my_requests'))}</h2></div>
        <div class="list">${reqHtml}</div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('shop'))}</h2></div>
        <div class="list">${ordHtml}</div>
      </div>
      ${tabbar('orders')}
    </div>`,
    after() {
      document.querySelectorAll('[data-ochat]').forEach(b => b.addEventListener('click', (e) => {
        e.preventDefault();
        chatSheet('order', b.dataset.ochat, t('seller_orders'));
      }));
      document.querySelectorAll('[data-orate]').forEach(b => b.addEventListener('click', (e) => {
        e.preventDefault();
        ratingSheet('order', b.dataset.orate, b.dataset.oref, t('rate_seller'), () => render());
      }));
    }
  };
}

/* ---------------- SHOP ---------------- */
export async function shopView() {
  await loadMe();
  const products = await api.rpc('shop_list', {}).catch(() => []);
  const areasInUse = [...new Set(products.map(p => p.area))];
  const card = (p) => `
    <a class="prod" href="#/product/${esc(p.id)}" data-card data-title="${esc((p.title + ' ' + (p.seller_name || '')).toLowerCase())}" data-area="${esc(p.area)}" data-price="${p.price}" data-rating="${p.seller_rating || 0}" data-sold="${p.sold || 0}">
      <div class="ph">${p.photos && p.photos[0] ? `<img src="${esc(p.photos[0])}" alt="${esc(p.title)}" loading="lazy">` : icon('box')}</div>
      <div class="bd">
        <b>${esc(p.title)}</b>
        <span class="tiny muted">${esc(p.seller_name)} · ${esc(areaName(p.area))}</span>
        <span class="pr">${esc(money(p.price))} <small>${p.qty > 0 ? esc(t('qty_avail')) + ' ' + p.qty : esc(t('out_of_stock'))}</small></span>
      </div>
    </a>`;
  const svcCards = SERVICES.filter(x => !x.worker_only).map(x => `
    <a class="svc" href="#/service/${x.code}">
      <img class="ph" src="assets/img/${x.code}.webp" alt="" width="720" height="540" loading="lazy" decoding="async">
      <div class="tx">
        <b>${esc(L(x))}</b>
        <span>${esc(isAr() ? x.sub_ar : x.sub_en)}</span>
        ${svcPrice(x) ? `<em>${esc(svcPrice(x))}</em>` : ''}
      </div>
    </a>`).join('');
  const empty = `<div style="grid-column:1/-1">
    <div class="card card-pad" style="text-align:center;margin-bottom:14px">
      <div class="tiny muted">${esc(t('market_opening'))}</div>
      <b style="display:block;font-size:17px;margin:6px 0 4px">${esc(t('services_ready'))}</b>
      <p class="small muted" style="margin:0 0 12px">${esc(t('services_ready_p'))}</p>
      <a class="btn btn-gold btn-block" href="#/request/cleaning">${esc(t('book'))}</a>
      <a class="btn btn-outline btn-block" href="#/sell" style="margin-top:8px">${esc(t('become_seller'))}</a>
    </div>
    <div class="svc-grid">${svcCards}</div>
  </div>`;

  return {
    html: `<div class="view">${topbar()}
      <div style="padding:20px 16px 4px">
        <h1 style="font-family:'Amiri',serif;font-size:26px">${esc(t('shop'))}</h1>
        <p class="small muted" style="margin-top:2px">${esc(t('shop_p'))}</p>
      </div>
      <div class="section" style="padding-top:12px">
        <div style="position:relative">
          <input id="q" placeholder="${esc(t('search_products'))}" style="width:100%;border:1.5px solid var(--line);border-radius:14px;padding:12px 14px;font-family:inherit;font-size:14px;background:#fff">
        </div>
        <div class="chiprow" style="padding:10px 0 2px" id="area-chips">
          <button class="chip on" data-a="" style="border:1.5px solid var(--navy);background:var(--navy);color:#fff;padding:7px 12px;border-radius:18px;font-size:12px;font-weight:700;white-space:nowrap">${esc(t('all'))}</button>
          ${areasInUse.map(a => `<button data-a="${esc(a)}" style="border:1.5px solid var(--line);background:#fff;color:var(--muted);padding:7px 12px;border-radius:18px;font-size:12px;font-weight:700;white-space:nowrap">${esc(areaName(a))}</button>`).join('')}
        </div>
        <div class="chiprow" style="padding:2px 0 6px" id="sort-row">
          <button data-s="top" class="on" style="border:1.5px solid var(--navy);background:var(--navy);color:#fff;padding:5px 9px;border-radius:16px;font-size:11px;font-weight:700;white-space:nowrap">${esc(t('sort_top'))}</button>
          <button data-s="rating" style="border:1.5px solid var(--line);background:#fff;color:var(--muted);padding:5px 9px;border-radius:16px;font-size:11px;font-weight:700;white-space:nowrap">${esc(t('sort_rating'))}</button>
          <button data-s="low" style="border:1.5px solid var(--line);background:#fff;color:var(--muted);padding:5px 9px;border-radius:16px;font-size:11px;font-weight:700;white-space:nowrap">${esc(t('sort_price_low'))}</button>
          <button data-s="high" style="border:1.5px solid var(--line);background:#fff;color:var(--muted);padding:5px 9px;border-radius:16px;font-size:11px;font-weight:700;white-space:nowrap">${esc(t('sort_price_high'))}</button>
        </div>
      </div>
      <div class="section" style="padding-top:4px"><div class="prod-grid" id="grid">${products.length ? products.map(card).join('') : empty}</div></div>
      ${tabbar('shop')}
    </div>`,
    after() {
      const grid = document.getElementById('grid');
      const all = [...grid.querySelectorAll('[data-card]')];
      let area = '', sort = 'top', q = '';
      const apply = () => {
        const list = all.filter(c => (!area || c.dataset.area === area) && (!q || c.dataset.title.includes(q)));
        list.sort((a, b) => sort === 'low' ? a.dataset.price - b.dataset.price
          : sort === 'high' ? b.dataset.price - a.dataset.price
            : sort === 'rating' ? b.dataset.rating - a.dataset.rating
              : sort === 'top' ? b.dataset.sold - a.dataset.sold
                : 0);
        grid.innerHTML = list.length ? list.map(c => c.outerHTML).join('') : `<div class="empty" style="grid-column:1/-1">${icon('search')}<b>${esc(t('none'))}</b></div>`;
      };
      document.getElementById('q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); apply(); });
      const paint = (sel, el) => document.querySelectorAll(sel + ' [data-a],' + sel + ' [data-s]').forEach(b => {
        const on = b === el;
        b.style.borderColor = on ? 'var(--navy)' : 'var(--line)';
        b.style.background = on ? 'var(--navy)' : '#fff';
        b.style.color = on ? '#fff' : 'var(--muted)';
      });
      document.querySelectorAll('#area-chips [data-a]').forEach(b => b.addEventListener('click', () => { area = b.dataset.a; paint('#area-chips', b); apply(); }));
      document.querySelectorAll('#sort-row [data-s]').forEach(b => b.addEventListener('click', () => { sort = b.dataset.s; paint('#sort-row', b); apply(); }));
    }
  };
}

export async function productView(params) {
  await loadMe();
  const d = await api.rpc('product_get', { id: params.id });
  const p = d.product;
  const fee = d.settings.delivery_base;
  const photos = (p.photos && p.photos.length) ? p.photos : [];
  return {
    html: `<div class="view">
      ${topbar({ back: '/shop' })}
      ${photos.length > 1 ? `<div class="row" id="gal" style="gap:6px;overflow:auto;padding:10px 12px;background:#0A1B2F">${photos.map((u, i) => `<img src="${esc(u)}" alt="" data-i="${i}" style="width:100%;flex:0 0 100%;border-radius:14px;object-fit:cover;aspect-ratio:4/3">`).join('')}</div>`
      : `<div class="prod" style="border-radius:0;border:0;box-shadow:none"><div class="ph" style="aspect-ratio:4/3;border-radius:0">${photos[0] ? `<img src="${esc(photos[0])}" alt="">` : icon('box')}</div></div>`}
      <div class="card" style="border-radius:22px 22px 0 0;margin-top:-18px;position:relative;border-bottom:0">
        <div class="card-pad">
          <div class="row between" style="align-items:flex-start">
            <div>
              <h1 style="font-family:'Amiri',serif;font-size:24px">${esc(p.title)}</h1>
              <div class="small muted" style="margin-top:2px">${esc(p.seller_name)} · ${esc(areaName(p.area))}</div>
            </div>
            <div style="text-align:end"><div style="font-size:22px;font-weight:800">${esc(money(p.price))}</div>
              <div class="tiny muted">${p.qty > 0 ? p.qty + ' ' + esc(t('qty_avail')) : esc(t('out_of_stock'))}</div></div>
          </div>
          <p class="small" style="margin-top:12px;color:var(--muted);line-height:1.6">${esc(p.description || '')}</p>
        </div>
      </div>
      <div class="section">
        <div class="card card-pad" style="display:flex;flex-direction:column;gap:10px">
          <div class="field"><label>${esc(t('qty'))}</label>
            <div class="choice" id="qty">
              ${[1, 2, 3, 5].map((q, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-q="${q}">${q}</button>`).join('')}
            </div>
          </div>
          <div class="field"><label>${esc(t('payment'))}</label>
            <div class="choice grid" id="pay">
              <button type="button" class="on" data-p="cash">${icon('cash')} ${esc(t('cash'))}</button>
              <button type="button" data-p="transfer">${icon('doc')} ${esc(t('transfer'))}</button>
            </div>
          </div>
          <div class="field"><label>${esc(t('delivery'))}</label>
            <div class="choice grid" id="deliv">
              <button type="button" class="on" data-d="fleet">${icon('truck')} ${esc(t('fleet'))}</button>
              <button type="button" data-d="pickup">${icon('box')} ${esc(t('pickup'))}</button>
            </div>
          </div>
          <div class="field"><label>${esc(t('address'))}</label>
            <input id="addr" placeholder="${isAr() ? 'عنوان التوصيل بالتفصيل' : 'Delivery address'}">
          </div>
          <div class="card card-pad" style="box-shadow:none;background:var(--cream, #F8F5EF)">
            <div class="kv"><span>${esc(t('subtotal'))}</span><b id="sum-sub">${esc(money(p.price))}</b></div>
            <div class="kv"><span>${esc(t('delivery_cost'))}</span><b id="sum-fee">${fee == null ? esc(isAr() ? 'بيحددها المكتب' : 'set by office') : esc(money(fee))}</b></div>
            <div class="kv" style="border-top:1px solid var(--line);padding-top:8px;margin-top:4px"><span><b>${esc(t('total_to_pay'))}</b></span><b id="sum-total" style="font-size:18px">${esc(money(p.price))}</b></div>
            ${fee == null ? `<p class="tiny muted" style="margin-top:6px">${esc(t('delivery_unset'))}</p>` : ''}
          </div>
          <button class="btn btn-gold btn-block" id="buy" ${p.qty <= 0 ? 'disabled' : ''}>${esc(t('confirm_order'))}</button>
        </div>
      </div>
    </div>`,
    after() {
      let qty = 1, pay = 'cash', deliv = 'fleet';
      const money2 = (n) => (typeof money === 'function' ? money(n) : n);
      const refresh = () => {
        const sub = p.price * qty;
        const f = (deliv === 'fleet' && fee != null) ? Number(fee) : 0;
        const subEl = document.getElementById('sum-sub'); if (subEl) subEl.textContent = money2(sub);
        const feeEl = document.getElementById('sum-fee'); if (feeEl) feeEl.textContent = (deliv === 'pickup') ? money2(0) : (fee == null ? (isAr() ? 'بيحددها المكتب' : 'set by office') : money2(fee));
        const totEl = document.getElementById('sum-total'); if (totEl) totEl.textContent = money2(sub + f);
      };
      const pick = (sel, cb) => document.querySelectorAll(sel + ' button').forEach(b => b.addEventListener('click', () => {
        document.querySelectorAll(sel + ' button').forEach(x => x.classList.remove('on'));
        b.classList.add('on'); cb(b); refresh();
      }));
      pick('#qty', b => qty = Number(b.dataset.q));
      pick('#pay', b => pay = b.dataset.p);
      pick('#deliv', b => deliv = b.dataset.d);
      refresh();
      document.getElementById('buy').addEventListener('click', async () => {
        if (!needAuth('/product/' + params.id)) return;
        const addr = document.getElementById('addr').value.trim();
        if (!addr && deliv === 'fleet') return toast(t('required'), 'err');
        const btn = document.getElementById('buy'); btn.disabled = true; btn.textContent = t('loading');
        try {
          const r = await api.rpc('order_create', {
            token: S.token, product_id: p.id, qty, address: addr,
            payment_method: pay, delivery_mode: deliv
          });
          go('/order-done/' + r.code);
        } catch (e) {
          btn.disabled = false; btn.textContent = t('confirm_order');
          toast(e.message === 'out_of_stock' ? t('out_of_stock') : t('err_generic'), 'err');
        }
      });
    }
  };
}

export async function orderDone(params) {
  const orders = S.token ? await api.rpc('order_list', { token: S.token }).catch(() => []) : [];
  const o = orders.find(x => x.code === params.code);
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/orders' })}
      <div style="padding:36px 24px;text-align:center">
        <div style="width:74px;height:74px;border-radius:50%;background:var(--ok-soft);color:var(--ok);display:grid;place-items:center;margin:0 auto 16px">${icon('check')}</div>
        <h1 style="font-family:'Amiri',serif;font-size:26px">${esc(t('order_placed'))}</h1>
        <p class="small muted" style="margin:6px auto 0;max-width:28ch">${esc(t('order_placed_p'))}</p>
        ${o ? `<div class="card card-pad" style="margin:22px 0;text-align:start">
          <div class="kv"><span>${esc(t('request_code'))}</span><b>${esc(o.code)}</b></div>
          <div class="kv"><span>${esc(t('subtotal'))}</span><b>${esc(money(o.subtotal))}</b></div>
          <div class="kv"><span>${esc(t('delivery'))}</span><b>${esc(money(o.delivery_fee))}</b></div>
          <div class="kv"><span>${esc(t('total'))}</span><b>${esc(money(o.total))}</b></div>
          <div class="kv"><span>${esc(t('payment'))}</span><b>${esc(t(o.payment_method === 'cash' ? 'cash' : 'transfer'))}</b></div>
        </div>` : ''}
        <a class="btn btn-navy btn-block" href="#/orders">${esc(t('my_orders'))}</a>
      </div>
    </div>`
  };
}

/* ---------------- ACCOUNT ---------------- */
export async function accountView() {
  await loadMe();
  if (!ME) return {
    html: `<div class="view">${topbar()}
      <div style="padding:34px 24px;text-align:center">
        ${brandMark(52)}
        <h1 style="font-family:'Amiri',serif;font-size:25px;margin-top:12px">${esc(t('account'))}</h1>
        <p class="small muted" style="margin:6px 0 20px">${esc(t('login_p'))}</p>
        <a class="btn btn-gold btn-block" href="#/login?next=/account">${esc(t('login'))}</a>
        <a class="btn btn-outline btn-block" href="#/signup?next=/account" style="margin-top:10px">${esc(t('signup'))}</a>
      </div>
      ${tabbar('account')}</div>`
  };
  const a = ME.account;
  const modes = [
    ['customer', 'user', a.modes.customer, '/orders'],
    ['worker', 'lotus', a.modes.worker, '/work'],
    ['seller', 'shop', a.modes.seller, '/sell'],
  ];
  let ledger = { rows: [], net: 0 };
  if (a.modes.worker || a.modes.seller) ledger = await api.rpc('ledger_me', { token: S.token }).catch(() => ({ rows: [], net: 0 }));
  const pts = await api.rpc('points_me', { token: S.token }).catch(() => ({ total: 0, rows: [] }));
  const cfgA = await api.rpc('catalog').catch(() => null);
  const pRate = Number((cfgA && cfgA.settings && cfgA.settings.points_per_dollar) || 1);
  const ptsHint = isAr()
    ? (pRate === 1 ? 'كل دولار بتصرفه مع بيرانا بيجيبلك نقطة.' : 'كل دولار بتصرفه مع بيرانا بيجيبلك ' + pRate + ' نقطة.')
    : (pRate === 1 ? 'Every dollar you spend with Pirana earns a point.' : 'Every dollar you spend with Pirana earns ' + pRate + ' points.');

  return {
    html: `<div class="view">${topbar()}
      <div class="hero" style="padding:20px 18px 22px">
        <div class="row">
          <div style="width:56px;height:56px;border-radius:50%;background:rgba(200,162,74,.16);border:1px solid rgba(200,162,74,.4);display:grid;place-items:center;color:var(--gold-2)">${icon('user')}</div>
          <div><b style="font-size:18px;color:#fff">${esc(a.name || '')}</b>
            <div class="small" style="color:rgba(255,255,255,.6)">${esc(a.phone || a.login_id || '')}</div></div>
        </div>
      </div>
      <div class="section" style="padding-top:14px">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('modes'))}</h2></div>
        <div class="list">
          ${modes.map(([k, ic, on, href]) => `
            <a class="item" href="#${on ? href : (k === 'worker' ? '/work' : k === 'seller' ? '/sell' : '/orders')}">
              <span class="ic">${icon(ic)}</span>
              <div class="tx"><b>${esc(t(k + '_mode'))}</b><span>${on ? (isAr() ? 'مفعّل' : 'Active') : (isAr() ? 'اضغط للتفعيل' : 'Tap to enable')}</span></div>
              <div class="end">${on ? `<span class="chip ok">${icon('check')}</span>` : `<span class="chip plain">${icon('plus')}</span>`}</div>
            </a>`).join('')}
          ${a.modes.worker ? `<a class="item" href="#/work/id"><span class="ic">${icon('doc')}</span>
            <div class="tx"><b>${esc(isAr() ? 'توثيق الهوية' : 'Identity verification')}</b><span>${esc(isAr() ? 'اختيارية — بتزيد ثقتك وبتفتحلك شغل أكتر' : 'Optional — raises trust and brings more work')}</span></div>
            <div class="end"><span class="chip ${(ME.worker && ME.worker.id_verified) ? 'ok' : 'plain'}">${(ME.worker && ME.worker.id_verified) ? (isAr() ? 'موثقة' : 'Verified') : (isAr() ? 'اختياري' : 'Optional')}</span></div></a>` : ''}
          ${a.is_admin ? `<a class="item" href="#/admin"><span class="ic" style="background:rgba(10,27,47,.08)">${icon('spark')}</span>
            <div class="tx"><b>${esc(t('admin'))}</b><span>${esc(t('admin_p'))}</span></div>
            <div class="end"><span class="chip navy">${icon('arrow')}</span></div></a>` : ''}
        </div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('points_card'))}</h2></div>
        <div class="card card-pad" style="background:linear-gradient(120deg,#0F2743,#1B3E63);color:#fff;border-color:rgba(200,162,74,.35)">
          <div class="row between">
            <div><div class="latin" style="font-size:10px;color:var(--gold-2);letter-spacing:.2em">${esc(APP.brand.lat)}</div>
              <div style="font-size:34px;font-weight:800;line-height:1.1">${pts.total || 0}</div>
              <div class="small" style="color:rgba(255,255,255,.66)">${esc(t('points'))}</div></div>
            <span style="width:54px;height:54px;border-radius:50%;background:rgba(200,162,74,.18);display:grid;place-items:center;color:var(--gold-2)">${icon('star')}</span>
          </div>
          <p class="tiny" style="color:rgba(255,255,255,.6);margin-top:10px">${esc(ptsHint)}</p>
        </div>
        ${pts.rows && pts.rows.length ? `<div class="card card-pad" style="margin-top:8px">
          ${pts.rows.slice(0, 5).map(r => `<div class="kv"><span>${esc(r.reason === 'job' ? (isAr() ? 'خدمة' : 'Job') : r.reason === 'order' ? (isAr() ? 'طلب' : 'Order') : r.reason)} ${esc(r.ref || '')}</span><b style="color:var(--gold)">+${r.points}</b></div>`).join('')}
        </div>` : ''}
      </div>
      ${(a.modes.worker || a.modes.seller) ? `<div class="section">
        <div class="section-head"><h2 style="font-size:17px">${esc(t('ledger'))}</h2></div>
        <div class="card card-pad">
          <div class="row between"><span class="muted small">${esc(t('owed'))}</span><b style="font-size:20px">${esc(money(ledger.net))}</b></div>
          ${ledger.rows.length ? ledger.rows.slice(0, 6).map(r => `<div class="kv"><span>${esc(r.kind === 'job' ? (isAr() ? 'خدمة' : 'Job') : (isAr() ? 'طلب' : 'Order'))} ${esc(r.ref)}</span><b>${esc(money(r.net))}</b></div>`).join('') : `<p class="small muted" style="margin-top:8px">${esc(t('none'))}</p>`}
        </div>
      </div>` : ''}
      <div class="section">
        <button class="btn btn-outline btn-block" id="logout">${esc(t('logout'))}</button>
        <div class="small muted" style="text-align:center;margin-top:14px">${esc(APP.brand.ar)} · ${esc(APP.brand.lat)}</div>
      </div>
      ${tabbar('account')}
    </div>`,
    after() {
      document.getElementById('logout').addEventListener('click', () => {
        S.token = null; localStorage.removeItem('pirana_token'); ME = null; go('/'); render();
      });
    }
  };
}

/* ---------------- SERVICE PAGE ---------------- */
export async function serviceView(params) {
  const code = params.code;
  const s = svc(code);
  const c = SERVICE_CONTENT[code];
  if (!s || !c || s.worker_only) { go('/'); return { html: '' }; }
  const ar = isAr();
  const d = c[ar ? 'ar' : 'en'];
  const name = svcName(code);
  const price = svcPrice(s);
  const sec = {
    incl: ar ? 'شو مشمول بالخدمة' : 'What the service includes',
    how: ar ? 'كيف بتشتغل' : 'How it works',
    price: ar ? 'السعر وشو بيغطي' : 'Price and what it covers',
    areas: ar ? 'المناطق المغطاة' : 'Areas covered',
    faq: ar ? 'أسئلة بتتكرر' : 'Frequently asked'
  };
  const chips = AREAS.map((a) => `<span class="chip chip-static">${esc(ar ? a.ar : a.en)}</span>`).join('');
  const steps = d.steps.map((x, i) => `
      <li class="step-item">
        <span class="num">${i + 1}</span>
        <div><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div>
      </li>`).join('');
  const faq = d.faq.map((x) => `
      <details class="faq">
        <summary>${esc(x.q)}</summary>
        <p>${esc(x.a)}</p>
      </details>`).join('');
  return {
    html: `<div class="view svc-page">
      ${topbar({ back: '/' })}
      <div class="sp-hero">
        <img src="assets/img/${code}.webp" alt="${esc(name)}" width="720" height="540" fetchpriority="high">
        <div class="sp-hero-in">
          <h1>${esc(name)}</h1>
          <span class="sp-sub">${esc(ar ? s.sub_ar : s.sub_en)}</span>
          ${price ? `<span class="sp-price">${esc(price)}</span>` : ''}
        </div>
      </div>
      <div class="sp-body">
        <p class="sp-intro">${esc(d.intro)}</p>

        <h2 class="sp-h2">${esc(sec.incl)}</h2>
        <ul class="sp-list">${d.includes.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>

        <h2 class="sp-h2">${esc(sec.how)}</h2>
        <ol class="sp-steps">${steps}</ol>

        <h2 class="sp-h2">${esc(sec.price)}</h2>
        <div class="card card-pad sp-price-card">
          ${price ? `<div class="sp-price-big">${esc(price)}</div>` : ''}
          <p>${esc(d.price)}</p>
        </div>

        <h2 class="sp-h2">${esc(sec.areas)}</h2>
        <div class="chips-wrap">${chips}</div>
        <p class="small muted" style="margin-top:8px">${esc(d.areas_note)}</p>

        <h2 class="sp-h2">${esc(sec.faq)}</h2>
        <div class="sp-faq">${faq}</div>

        ${s.consult ? `<div class="card card-pad" style="margin-top:16px;box-shadow:none"><div class="small muted">${esc(ar ? 'الاستشارة رأي وتوجيه، ومش بديل عن زيارة الطبيب.' : 'A consultation is advice and guidance, not a substitute for seeing a doctor.')}</div></div>` : ''}
      </div>
      <div class="sp-cta">
        <a class="btn btn-gold btn-block" href="#/request/${code}">${icon('spark')} ${esc(ar ? 'اطلب هالخدمة' : 'Request this service')}</a>
      </div>
      ${tabbar('home')}
    </div>`
  };
}

/* ---------------- WORKER PAGE (explains the workforce side) ---------------- */
export async function joinView() {
  const ar = isAr();
  const d = WORKER_PAGE[ar ? 'ar' : 'en'];
  const rate = commissionRate();
  const jobCards = SERVICES.filter((x) => x.needs_worker).map((x) => {
    const p = Number(x.price_from) || 0;
    const net = split(p).net;
    return `<a class="jcard" href="#/signup?next=/work&mode=worker">
      <img src="assets/img/${esc(x.code)}.webp" alt="" width="720" height="540" loading="lazy" decoding="async">
      <div class="jcard-b">
        <b>${esc(ar ? x.ar : x.en)}</b>
        <div class="jcard-net">${esc(money(net))}<i>${esc(unitLabel(x.code))}</i></div>
        <div class="jcard-sub">${esc(ar ? `الزبونة بتدفع ${money(p)}` : `client pays ${money(p)}`)}</div>
      </div>
    </a>`;
  }).join('');
  const moneyRows = SERVICES.filter((x) => x.needs_worker && !x.custom && x.price_from > 0 && !x.centre_only).map((x) => {
    const sp = split(x.price_from);
    return `<div class="mline">
      <div class="mline-l"><b>${esc(ar ? x.ar : x.en)}</b><span>${esc(ar ? `من ${money(sp.total)} ${unitLabel(x.code)} · عمولة الشركة ${sp.rate}% (${money(sp.cut)})` : `from ${money(sp.total)} ${unitLabel(x.code)} · company ${sp.rate}% (${money(sp.cut)})`)}</span></div>
      <div class="mline-r">${esc(money(sp.net))}</div>
    </div>`;
  }).join('');
  const steps = d.steps.slice(0, 5).map((x, i) => `
      <li class="step-item"><span class="num">${i + 1}</span><div><b>${esc(x.t)}</b><span>${esc(x.d)}</span></div></li>`).join('');
  const faq = d.faq.slice(0, 6).map((x) => `
      <details class="faq"><summary>${esc(x.q)}</summary><p>${esc(x.a)}</p></details>`).join('');
  return {
    html: `<div class="view join-page">
      ${topbar({ back: '/' })}
      <div class="jhero">
        <img src="assets/img/workers-hero.webp" alt="" width="1200" height="675" fetchpriority="high" decoding="async">
        <div class="jhero-in">
          <span class="jhero-k">${esc(d.kicker)}</span>
          <h1>${esc(ar ? 'اشتغلي مع بيرانا' : 'Work with Pirana')}</h1>
          <p>${esc(ar ? 'سجّلي مرة، ومنبعتلك شغل بمنطقتك، وبتعرفي ربحك قبل ما تقبلي.' : 'Register once, get jobs in your area, and know your pay before you accept.')}</p>
          <a class="btn btn-gold btn-block" href="#/signup?next=/work&mode=worker">${icon('user')} ${esc(d.cta)}</a>
          <span class="jhero-n">${esc(ar ? 'التسجيل مجاني · ملفك بينشر بعد موافقة المكتب' : 'Free to register · your profile goes live after the office approves it')}</span>
        </div>
      </div>

      <div class="jsec">
        <div class="jsec-h"><h2>${esc(ar ? 'إعلانات الشغل' : 'Job ads')}</h2><span>${esc(ar ? 'اسحبي' : 'swipe')}</span></div>
        <div class="adstrip">${['clean', 'resto', 'online', 'nurse', 'maint', 'model', 'consult', 'invite'].map((k) => `<a class="adcard" href="#/signup?next=/work&mode=worker"><img src="assets/img/ads/ad-${k}.webp" alt="" width="1200" height="800" loading="lazy" decoding="async"></a>`).join('')}</div>
      </div>

      <div class="jsec">
        <div class="jsec-h"><h2>${esc(ar ? 'الشغل المتوفر' : 'Work available')}</h2><span>${esc(ar ? 'اسحبي' : 'swipe')}</span></div>
        <div class="jstrip">${jobCards}</div>
      </div>

      <div class="jsec">
        <div class="jsec-h"><h2>${esc(ar ? 'ربحك بكل وضوح' : 'Your pay, plainly')}</h2></div>
        <div class="mlines">${moneyRows}</div>
        <div class="mline mline-special"><div class="mline-l"><b>${esc(ar ? 'مساج' : 'Massage')}</b><span>${esc(ar ? 'الحجز مجاني على الزبونة، والجلسة من $40 وبتندفع بالمركز' : 'Booking free to the client, session from $40 paid at the centre')}</span></div><div class="mline-r">${esc(ar ? 'بالتنسيق' : 'set with us')}</div></div>
        <div class="mline mline-special"><div class="mline-l"><b>${esc(ar ? 'تسويق ملابس أونلاين' : 'Online clothes marketing')}</b><span>${esc(ar ? '10% من كل بيعة — نسبة الشركة من هالعمولة لسّا ما تحددت' : '10% of each sale — the company share of it is not set yet')}</span></div><div class="mline-r">10%</div></div>
        <p class="jnote">${esc(ar ? `الشركة بتاخد ${rate}%، وإنتي بتاخدي الباقي. الأرقام فوق مبدئية والمكتب بيثبّت السعر النهائي لكل طلب.` : `The company takes ${rate}% and you keep the rest. The figures above are starting prices; the office sets the final price for each request.`)}</p>
      </div>

      <div class="jsec">
        <div class="jsec-h"><h2>${esc(ar ? 'كيف بتسجّلي' : 'How to register')}</h2></div>
        <ol class="sp-steps">${steps}</ol>
      </div>

      <div class="jsec">
        <a class="idcard" href="#/work/id">
          <span class="idcard-ic">${icon('doc')}</span>
          <div><b>${esc(ar ? 'صورة الهوية اختيارية' : 'The ID photo is optional')}</b>
            <span>${esc(ar ? 'بتسجّلي وبتشتغلي بدونها. إذا رفعتيها وتأكّدت بيظهر شارة «موثقة» وبتجيبلك شغل أكتر.' : 'Register and work without it. If you add it and it is confirmed, a "Verified" badge helps you get more work.')}</span></div>
        </a>
      </div>

      <div class="jsec">
        <div class="jsec-h"><h2>${esc(ar ? 'أسئلة بتتكرر' : 'Questions')}</h2></div>
        <div class="sp-faq">${faq}</div>
      </div>
      <div style="height:96px"></div>
      <div class="sp-cta">
        <a class="btn btn-gold btn-block" href="#/signup?next=/work&mode=worker">${icon('user')} ${esc(d.cta)}</a>
      </div>
      ${tabbar('work')}
    </div>`
  };
}
