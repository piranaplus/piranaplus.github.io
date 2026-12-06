/* بيرانا بلس — worker, seller, admin */
import { t, S, esc, money, fmtDate, fmtDateTime, rel, icon, toast, sheet, go, topbar, tabbar, isAr, render } from './core.js';
import { api, uploadPhoto, SERVICES, AREAS, SHIP_STAGES, svc, areaOf, fieldsFor, split } from './db.js';
import { me, loadMe, moneyLines, unitLabel } from './views.js';

const L = (o) => isAr() ? o.ar : o.en;
const svcName = (c) => L(svc(c));
const areaName = (c) => L(areaOf(c));
const stLabel = (s) => t('st_' + s) === 'st_' + s ? s : t('st_' + s);
const SLOT = { morning: { ar: 'صباحاً (8–12)', en: 'Morning (8–12)' }, afternoon: { ar: 'بعد الظهر (12–4)', en: 'Afternoon (12–4)' }, evening: { ar: 'مساءً (4–8)', en: 'Evening (4–8)' }, asap: { ar: 'بأسرع وقت', en: 'As soon as possible' } };
const slotLabel = (s) => (SLOT[s] ? L(SLOT[s]) : (s || ''));
const CHIP = { new: 'plain', routing: 'warn', assigned: 'navy', accepted: 'navy', onway: 'warn', arrived: 'warn', working: 'navy', done: 'ok', cancelled: 'coral', placed: 'plain', confirmed: 'navy', delivered: 'warn', completed: 'ok', pending: 'warn', approved: 'ok', rejected: 'coral', active: 'ok', hidden: 'plain', in_transit: 'navy', open: 'warn', delivered_ok: 'ok' };
const chip = (s) => `<span class="chip ${CHIP[s] || 'plain'}">${esc(stLabel(s))}</span>`;

const needAuth = (next) => { if (!me()) { go('/login?next=' + encodeURIComponent(next)); return false; } return true; };

/* ---------------- WORKER ---------------- */
export async function workView() {
  await loadMe();
  if (!needAuth('/work')) return { html: '' };
  const m = me();
  const w = m.worker;

  if (!w || w.status === 'rejected') {
    return {
      html: `<div class="view no-nav">
        ${topbar({ back: '/account' })}
        <div style="padding:22px 18px 4px">
          <div class="latin" style="font-size:10px;color:var(--gold);letter-spacing:.2em">${esc(t('worker_mode'))}</div>
          <h1 style="font-family:'Amiri',serif;font-size:26px;margin-top:4px">${esc(t('become_worker'))}</h1>
          <p class="small muted" style="margin-top:4px">${esc(t('worker_apply_p'))}</p>
        </div>
        <form class="form" id="f-work">
          <div class="field"><label>${esc(t('your_services'))}</label>
            <div class="choice grid" id="svcs">
              ${SERVICES.filter(s => s.needs_worker).map(s => `<button type="button" data-v="${s.code}">${icon(s.icon)} ${esc(svcName(s.code))}</button>`).join('')}
            </div>
          </div>
          <div class="field"><label>${esc(t('your_areas'))}</label>
            <div class="choice" id="ars">
              ${AREAS.map(a => `<button type="button" data-v="${a.code}">${esc(L(a))}</button>`).join('')}
            </div>
          </div>
          <div id="cat-fields"></div>
          <div class="field"><label>${esc(t('price_note'))}</label>
            <input name="price_note" placeholder="${isAr() ? 'مثال: من 15$ بالساعة' : 'e.g. from $15/hour'}"></div>
          <div class="field"><label>${esc(t('availability'))}</label>
            <input name="availability" placeholder="${isAr() ? 'مثال: صباحاً، الاثنين للسبت' : 'e.g. mornings, Mon–Sat'}"></div>
          <div class="field"><label>${esc(isAr() ? 'صورة الهوية' : 'Photo of your ID')} <span class="muted">(${esc(t('optional'))})</span></label>
            <input type="file" name="id_doc" accept="image/*">
            <span class="hint">${esc(isAr() ? 'اختيارية: منطلبها بس لأنها بتزيد ثقة الزبونة وبتفتحلك شغل أكتر. فيك تسجّلي وتنقبلي وتشتغلي بدونها، وبتضيفيها بعدين من ملفك.' : 'Optional: we ask only because it raises client trust and brings more work. You can register, be approved and work without it, and add it later from your profile.')}</span></div>
          <div class="field" id="lic-box" style="display:none"><label>${esc(isAr() ? 'صورة الترخيص' : 'Licence photo')}</label>
            <input type="file" name="licence" accept="image/*,application/pdf">
            <span class="hint">${esc(isAr() ? 'مطلوبة للاستشارات الطبية والنفسية بس، لأن القانون بيطلب شخص مرخّص.' : 'Required only for medical and psychological consultations, because the law requires a licensed person.')}</span></div>
          <button class="btn btn-gold btn-block" type="submit">${esc(t('submit_application'))}</button>
        </form>
      </div>`,
      after() {
        const sel = { svcs: new Set(), ars: new Set() };
        const catBox = document.getElementById('cat-fields');
        const paintCat = () => {
          const svcs = [...sel.svcs].filter(c => fieldsFor(c));
          catBox.innerHTML = svcs.map(code => {
            const def = fieldsFor(code);
            return `<div class="card card-pad" style="box-shadow:none;margin-bottom:10px">
              <div class="tiny muted" style="margin-bottom:6px">${esc(svcName(code))} · ${esc(isAr() ? def.label_ar : def.label_en)}</div>
              ${def.fields.map(f => `<div class="field"><label>${esc(isAr() ? f.ar : f.en)}</label>
                ${f.type === 'photos'
        ? `<input type="file" accept="image/*" multiple data-photos="${code}">`
        : `<input name="f_${code}_${f.k}" ${f.type === 'number' ? 'inputmode="decimal"' : ''}>`}</div>`).join('')}
            </div>`;
          }).join('');
        };
        ['svcs', 'ars'].forEach(g => document.querySelectorAll('#' + g + ' button').forEach(b => b.addEventListener('click', () => {
          const v = b.dataset.v, set = sel[g];
          if (set.has(v)) { set.delete(v); b.classList.remove('on'); } else { set.add(v); b.classList.add('on'); }
          if (g === 'svcs') {
            paintCat();
            const lb = document.getElementById('lic-box');
            if (lb) lb.style.display = [...sel.svcs].some(c => (svc(c) || {}).licence_required) ? '' : 'none';
          }
        })));
        document.getElementById('f-work').addEventListener('submit', async (e) => {
          e.preventDefault();
          if (!sel.svcs.size) return toast(t('required'), 'err');
          if (!sel.ars.size) return toast(t('required'), 'err');
          const fd = new FormData(e.target);
          const licFile = fd.get('licence');
          const idFile = fd.get('id_doc');
          const docs = [];
          const btn0 = e.target.querySelector('button[type=submit]');
          const needsLicence = [...sel.svcs].some(c => (svc(c) || {}).licence_required);
          let licenceUrl = '';
          if (needsLicence) {
            if (!(licFile && licFile.size)) return toast(isAr() ? 'الاستشارة الطبية والنفسية بدها صورة الترخيص قبل النشر' : 'Medical and psychological consultations need the licence file before going live', 'err');
            try { licenceUrl = await uploadPhoto(licFile); } catch (err) { return toast(isAr() ? 'ما قدرنا نرفع الترخيص، جرّب مرة تانية' : 'Could not upload the licence, try again', 'err'); }
          }
          let idDoc = '';
          if (idFile && idFile.size) {
            if (idFile.size > 6 * 1024 * 1024) return toast(isAr() ? 'الصورة أكبر من 6 ميغا' : 'Image over 6 MB', 'err');
            btn0.disabled = true; btn0.textContent = t('uploading');
            try { idDoc = await uploadPhoto(idFile); } catch (err) { idDoc = ''; }
            btn0.textContent = t('submit_application');
          }
          btn0.disabled = true;
          for (const code of [...sel.svcs].filter(c => fieldsFor(c))) {
            const def = fieldsFor(code);
            const values = {};
            def.fields.forEach(f => { if (f.type !== 'photos') values[f.k] = String(fd.get('f_' + code + '_' + f.k) || '').trim(); });
            const photos = [];
            const inp = e.target.querySelector('input[data-photos="' + code + '"]');
            if (inp && inp.files && inp.files.length) {
              btn0.textContent = t('uploading');
              for (const f of [...inp.files].slice(0, 6)) { try { photos.push(await uploadPhoto(f)); } catch (err) { } }
              btn0.textContent = t('submit_application');
            }
            docs.push({ kind: 'profile', service: code, fields: values, photos, licence: (svc(code) || {}).licence_required ? licenceUrl : null });
          }
          try {
            await api.rpc('worker_apply', {
              token: S.token, services: [...sel.svcs], areas: [...sel.ars],
              price_note: fd.get('price_note'), availability: fd.get('availability'), docs,
              id_doc: idDoc || null
            });
            await loadMe();
            toast(t('application_sent'));
            render();
          } catch (err) { toast(t('err_generic'), 'err'); }
        });
      }
    };
  }

  if (w.status === 'pending') {
    return {
      html: `<div class="view no-nav">
        ${topbar({ back: '/account' })}
        <div style="padding:40px 24px;text-align:center">
          <div style="width:74px;height:74px;border-radius:50%;background:var(--warn-soft);color:var(--warn);display:grid;place-items:center;margin:0 auto 16px">${icon('clock')}</div>
          <h1 style="font-family:'Amiri',serif;font-size:24px">${esc(t('pending_review'))}</h1>
          <p class="small muted" style="margin-top:6px">${esc(t('application_sent_p'))}</p>
          <div class="card card-pad" style="margin-top:20px;text-align:start">
            <div class="kv"><span>${esc(t('your_services'))}</span><b>${esc(w.services.map(svcName).join('، '))}</b></div>
            <div class="kv"><span>${esc(t('your_areas'))}</span><b>${esc(w.areas.map(areaName).join('، '))}</b></div>
          </div>
        </div>
      </div>`
    };
  }

  // approved
  const [offers, jobs] = await Promise.all([
    api.rpc('worker_offers', { token: S.token }).catch(() => []),
    api.rpc('worker_jobs', { token: S.token }).catch(() => [])
  ]);
  const offerHtml = offers.length ? offers.map(o => `
    <div class="card card-pad" style="border-color:rgba(200,162,74,.4);padding:0;overflow:hidden">
      <img src="assets/img/${esc(o.service)}.webp" alt="" width="720" height="540" loading="lazy" decoding="async" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover">
      <div style="padding:12px">
      <div class="row between"><b>${esc(svcName(o.service))}</b><span class="chip warn">${icon('clock')} ${esc(rel(o.expires_at))}</span></div>
      <div class="small muted" style="margin:6px 0 10px">${esc(o.request_code)} · ${esc(areaName(o.area || (o.area_label && (o.area_label.code || o.area_label))))} · ${esc(fmtDate(o.date))} · ${esc(slotLabel(o.slot))}</div>
      <div class="small">${esc(o.address || (isAr() ? 'بمركز — الزبونة بتجي عالمكان' : 'At a centre — the client comes to the venue'))}</div>
      ${o.notes ? `<div class="small muted" style="margin-top:4px">${esc(o.notes)}</div>` : ''}
      ${(svc(o.service) || {}).centre_only || (svc(o.service) || {}).price_from === 0
        ? `<p class="small muted" style="margin-top:10px">${esc(isAr() ? 'الحجز مجاني على الزبونة، والدفع بينحدد مع المركز. المكتب بيثبّت معك المبلغ قبل الجلسة.' : 'The booking is free to the client and the payment is set with the centre. The office fixes the amount with you before the session.')}</p>`
        : moneyLines((svc(o.service) || {}).price_from || 0, {
            unit: unitLabel(o.service),
            note: isAr() ? 'السعر المبدئي — المكتب بيثبّت السعر النهائي بعد تفاصيل الشغل.' : 'The starting price — the office sets the final one once it has the details.'
          })}
      <div class="row" style="margin-top:12px;gap:8px">
        <button class="btn btn-gold btn-sm" style="flex:1" data-accept="${esc(o.id)}">${esc(t('accept'))}</button>
        <button class="btn btn-outline btn-sm" style="flex:1" data-decline="${esc(o.id)}">${esc(t('decline'))}</button>
      </div>
      </div>
    </div>`).join('') : `<div class="empty">${icon('clock')}<b>${esc(t('none'))}</b><p class="small">${esc(isAr() ? 'لما يوصل عرض شغل جديد بيظهر هون.' : 'New job offers appear here.')}</p></div>`;

  const jobHtml = jobs.length ? jobs.map(j => `
    <a class="item" href="#/track/${esc(j.code)}">
      <span class="ic">${icon(svc(j.service).icon)}</span>
      <div class="tx"><b>${esc(svcName(j.service))}</b><span>${esc(j.code)} · ${esc(areaName(j.area))} · ${esc(fmtDate(j.date || j.created_at))}</span>
        <span style="display:block;font-weight:700;color:var(--navy);margin-top:2px">${esc(isAr() ? 'بتاخدي' : 'You receive')} ${esc(money(split(j.price || (svc(j.service) || {}).price_from || 0).net))}</span></div>
      <div class="end">${chip(j.status)}</div>
    </a>`).join('') : `<div class="empty">${icon('list')}<b>${esc(t('none'))}</b></div>`;

  return {
    html: `<div class="view">
      ${topbar({ back: '/account' })}
      <div class="admin-head" style="padding-bottom:22px">
        <div class="latin" style="font-size:10px;color:var(--gold-2);letter-spacing:.2em">${esc(t('worker_mode'))}</div>
        <h1 style="font-size:23px;margin-top:2px">${esc(me().account.name)}</h1>
        <p>${esc(w.services.map(svcName).join(' · '))}</p>
        <div class="kpis">
          <div class="kpi"><b>${offers.length}</b><span>${esc(t('offers'))}</span></div>
          <div class="kpi"><b>${jobs.filter(j => j.status !== 'done').length}</b><span>${esc(t('my_jobs'))}</span></div>
          <div class="kpi"><b>${esc(String(w.rating || '—'))}</b><span>${isAr() ? 'تقييم' : 'Rating'}</span></div>
        </div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('my_profile'))}</h2></div>
        <div class="card card-pad">
          <div class="row" style="gap:10px;align-items:center">
            ${w.photos && w.photos[0] ? `<img src="${esc(w.photos[0])}" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover">` : `<span class="ic" style="width:48px;height:48px;border-radius:50%;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy)">${icon('user')}</span>`}
            <div style="flex:1"><b>${esc(me().account.name)}</b>
              <div class="small muted">${'★'.repeat(Math.round(w.rating || 0))} ${w.rating ? w.rating : ''}${w.rating_count ? ' · ' + w.rating_count + ' ' + esc(t(w.rating_count === 1 ? 'review_one' : 'review_many')) : ''}</div></div>
            <a class="btn btn-outline btn-sm" href="#/worker/${esc(me().account.id)}">${esc(t('view'))}</a>
          </div>
          <div class="field" style="margin-top:12px"><label>${esc(t('bio'))}</label>
            <textarea id="w-bio" placeholder="${isAr() ? 'عرّف عن حالك بخمس سطور' : 'A few lines about you'}">${esc(w.bio || '')}</textarea></div>
          <div class="field"><label>${esc(t('photos_mine'))}</label>
            <input type="file" id="w-photos" accept="image/*" multiple></div>
          <button class="btn btn-gold btn-block btn-sm" id="w-save">${esc(t('save_profile'))}</button>
        </div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('offers'))}</h2></div>
        <div class="list">${offerHtml}</div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('my_jobs'))}</h2></div>
        <div class="list">${jobHtml}</div>
      </div>
      <div class="section" style="padding-bottom:30px"></div>
      ${tabbar('account')}
    </div>`,
    after() {
      document.querySelectorAll('[data-accept]').forEach(b => b.addEventListener('click', async () => {
        try { const r = await api.rpc('worker_accept', { token: S.token, offer_id: b.dataset.accept }); toast(t('done')); go('/track/' + r.code); }
        catch (e) { toast(t('err_generic'), 'err'); }
      }));
      document.querySelectorAll('[data-decline]').forEach(b => b.addEventListener('click', async () => {
        try { await api.rpc('worker_decline', { token: S.token, offer_id: b.dataset.decline }); toast(t('done')); render(); }
        catch (e) { toast(t('err_generic'), 'err'); }
      }));
      const ws = document.getElementById('w-save');
      if (ws) ws.addEventListener('click', async () => {
        const bio = document.getElementById('w-bio').value.trim();
        const files = [...(document.getElementById('w-photos').files || [])].slice(0, 5);
        ws.disabled = true;
        if (files.length) ws.textContent = t('uploading');
        try {
          let photos = null;
          if (files.length) {
            photos = [...(w.photos || [])];
            for (const f of files) { try { photos.push(await uploadPhoto(f)); } catch (e) { } }
            photos = photos.slice(-6);
          }
          await api.rpc('worker_profile_save', { token: S.token, bio, photos });
          await loadMe(); toast(t('saved')); render();
        } catch (e) { ws.disabled = false; ws.textContent = t('save_profile'); toast(t('err_generic'), 'err'); }
      });
    }
  };
}

/* ---------------- SELLER ---------------- */
export async function sellView() {
  await loadMe();
  if (!needAuth('/sell')) return { html: '' };
  const m = me();
  if (!m.seller || m.seller.status === 'rejected') {
    return {
      html: `<div class="view no-nav">
        ${topbar({ back: '/account' })}
        <div style="padding:22px 18px 4px">
          <div class="latin" style="font-size:10px;color:var(--coral);letter-spacing:.2em">${esc(t('seller_mode'))}</div>
          <h1 style="font-family:'Amiri',serif;font-size:26px;margin-top:4px">${esc(t('become_seller'))}</h1>
          <p class="small muted" style="margin-top:4px">${esc(t('seller_apply_p'))}</p>
        </div>
        <form class="form" id="f-sell">
          <div class="field"><label>${esc(t('shop_name'))}</label><input name="shop_name" required></div>
          <div class="field"><label>${esc(t('area'))}</label>
            <select name="area">${AREAS.map(a => `<option value="${a.code}">${esc(L(a))}</option>`).join('')}</select></div>
          <button class="btn btn-gold btn-block" type="submit">${esc(t('submit_application'))}</button>
        </form>
      </div>`,
      after() {
        document.getElementById('f-sell').addEventListener('submit', async (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          try {
            await api.rpc('seller_apply', { token: S.token, shop_name: fd.get('shop_name'), area: fd.get('area') });
            await loadMe(); toast(t('application_sent')); render();
          } catch (err) { toast(t('err_generic'), 'err'); }
        });
      }
    };
  }
  const d = await api.rpc('seller_dash', { token: S.token });
  if (!d) { go('/sell'); return { html: '' }; }
  const pending = d.seller.status !== 'approved';
  const prodHtml = d.products.length ? d.products.map(p => `
    <div class="item">
      <span class="ic">${icon('box')}</span>
      <div class="tx"><b>${esc(p.title)}</b><span>${esc(money(p.price))} · ${p.qty} ${esc(t('qty_avail'))}</span></div>
      <div class="end">${chip(p.status)}</div>
    </div>`).join('') : `<div class="empty">${icon('box')}<b>${esc(t('none'))}</b></div>`;
  const ordHtml = d.orders.length ? d.orders.map(o => `
    <div class="card card-pad">
      <div class="row between"><b>${esc(o.product_title)}</b>${chip(o.status)}</div>
      <div class="small muted" style="margin-top:4px">${esc(o.code)} · ${esc(t('qty'))} ${o.qty} · ${esc(fmtDateTime(o.created_at))}</div>
      <div class="kv" style="margin-top:8px"><span>${esc(t('total'))}</span><b>${esc(money(o.total))}</b></div>
      <div class="kv"><span>${esc(t('commission'))} ${o.commission_rate == null ? '' : '(' + o.commission_rate + '%)'}</span><b>${esc(money(o.commission_amount))}</b></div>
      <div class="kv"><span>${esc(t('your_share'))}</span><b>${esc(money(o.seller_payout))}</b></div>
      ${o.status !== 'completed' && o.status !== 'cancelled' ? `<div class="row" style="gap:8px;margin-top:10px">
        ${o.status === 'placed' ? `<button class="btn btn-navy btn-sm" style="flex:1" data-ost="${esc(o.code)}" data-v="confirmed">${esc(t('confirm'))}</button>` : ''}
        ${o.status === 'confirmed' ? `<button class="btn btn-navy btn-sm" style="flex:1" data-ost="${esc(o.code)}" data-v="delivered">${esc(t('act_delivered'))}</button>` : ''}
        <button class="btn btn-outline btn-sm" data-ost="${esc(o.code)}" data-v="cancelled">${esc(t('cancel'))}</button>
      </div>` : ''}
    </div>`).join('') : `<div class="empty">${icon('shop')}<b>${esc(t('none'))}</b></div>`;

  return {
    html: `<div class="view">
      ${topbar({ back: '/account' })}
      <div class="admin-head">
        <div class="latin" style="font-size:10px;color:var(--coral);letter-spacing:.2em">${esc(t('seller_mode'))}</div>
        <h1 style="font-size:23px;margin-top:2px">${esc(d.seller.shop_name)}</h1>
        <p>${esc(areaName(d.seller.area))} ${pending ? '· ' + esc(t('pending_review')) : ''}</p>
        <div class="kpis">
          <div class="kpi"><b>${d.products.length}</b><span>${esc(t('my_products'))}</span></div>
          <div class="kpi"><b>${d.orders.length}</b><span>${esc(t('seller_orders'))}</span></div>
          <div class="kpi"><b>${d.shipments.length}</b><span>${esc(t('shipments'))}</span></div>
        </div>
      </div>
      ${pending ? `<div class="section"><div class="card card-pad" style="background:var(--warn-soft);border-color:rgba(181,118,31,.3)">
        <b style="font-size:14px">${esc(t('pending_review'))}</b>
        <p class="small muted" style="margin-top:2px">${esc(isAr() ? 'منراجع متجرك وبنجاوبك بسرعة. بتقدر تجهز منتجاتك من هلق.' : 'We are reviewing your shop. You can add products now.')}</p>
      </div></div>` : ''}
      <div class="section">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('my_products'))}</h2>
          <button class="link" id="add-prod">${icon('plus')} ${esc(t('add_product'))}</button></div>
        <div class="list">${prodHtml}</div>
      </div>
      <div class="section">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('seller_orders'))}</h2></div>
        <div class="list">${ordHtml}</div>
      </div>
      <div class="section" style="padding-bottom:34px">
        <div class="section-head"><h2 style="font-size:18px">${esc(t('shipments'))}</h2>
          <button class="link" id="ship-new">${icon('plus')} ${esc(t('import_shipment'))}</button></div>
        ${d.shipments.length ? d.shipments.map(s => `<div class="item"><span class="ic">${icon('ship')}</span>
          <div class="tx"><b>${esc(s.code)}</b><span>${esc(s.origin)} → ${esc(s.destination)} · ${esc(L({ ar: t(s.mode === 'sea' ? 'sea' : s.mode === 'air' ? 'air' : 'land'), en: s.mode }))}</span></div>
          <div class="end"><span class="chip navy">${esc((SHIP_STAGES[isAr() ? 'ar' : 'en'][s.stage_index] || ''))}</span></div></div>`).join('')
        : `<div class="empty">${icon('ship')}<b>${esc(t('none'))}</b></div>`}
      </div>
      ${tabbar('account')}
    </div>`,
    after() {
      document.querySelectorAll('[data-ost]').forEach(b => b.addEventListener('click', async () => {
        try { await api.rpc('seller_order_status', { token: S.token, order_code: b.dataset.ost, status: b.dataset.v }); toast(t('done')); render(); }
        catch (e) { toast(t('err_generic'), 'err'); }
      }));
      const ap = document.getElementById('add-prod');
      if (ap) ap.addEventListener('click', () => productSheet());
      const sn = document.getElementById('ship-new');
      if (sn) sn.addEventListener('click', () => shipmentSheet());
    }
  };
}

function productSheet() {
  sheet(`<form class="form" id="f-prod">
    <h3 style="font-family:'Amiri',serif;font-size:20px">${esc(t('add_product'))}</h3>
    <div class="field"><label>${esc(t('product_title'))}</label><input name="title" required></div>
    <div class="field"><label>${esc(t('description'))}</label><textarea name="description"></textarea></div>
    <div class="grid2">
      <div class="field"><label>${esc(t('price'))} ($)</label><input name="price" inputmode="decimal" required></div>
      <div class="field"><label>${esc(t('stock'))}</label><input name="qty" inputmode="numeric" value="1" required></div>
    </div>
    <div class="field"><label>${esc(t('area'))}</label>
      <select name="area">${AREAS.map(a => `<option value="${a.code}">${esc(L(a))}</option>`).join('')}</select></div>
    <div class="field"><label>${esc(t('photos'))}</label>
      <input type="file" name="photos" accept="image/*" multiple>
      <span class="hint">${isAr() ? 'بتقدر تختار أكتر من صورة. أول صورة بتصير صورة الغلاف.' : 'You can pick several. The first is the cover.'}</span></div>
    <button class="btn btn-gold btn-block" type="submit">${esc(t('save'))}</button>
    <button class="btn btn-outline btn-block" type="button" data-close>${esc(t('cancel'))}</button>
  </form>`, (wrap, close) => {
    wrap.querySelector('#f-prod').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        const files = [...(e.target.querySelector('input[name=photos]').files || [])].slice(0, 5);
        const photos = [];
        const btn = e.target.querySelector('button[type=submit]');
        if (files.length) { btn.disabled = true; btn.textContent = t('uploading'); }
        for (const f of files) {
          try { photos.push(await uploadPhoto(f)); } catch (err) { }
        }
        await api.rpc('product_save', {
          token: S.token, title: fd.get('title'), description: fd.get('description'),
          price: fd.get('price'), qty: fd.get('qty'), area: fd.get('area'), photos
        });
        close(); toast(t('saved')); render();
      } catch (err) { toast(t('err_generic'), 'err'); }
    });
  });
}

function shipmentSheet() {
  sheet(`<form class="form" id="f-ship">
    <h3 style="font-family:'Amiri',serif;font-size:20px">${esc(t('import_shipment'))}</h3>
    <div class="grid2">
      <div class="field"><label>${esc(t('origin'))}</label><input name="origin" placeholder="${isAr() ? 'مرفأ / بلد' : 'Port / country'}" required></div>
      <div class="field"><label>${esc(t('destination'))}</label><input name="destination" value="بيروت" required></div>
    </div>
    <div class="field"><label>${esc(t('mode'))}</label>
      <select name="mode"><option value="sea">${esc(t('sea'))}</option><option value="air">${esc(t('air'))}</option><option value="land">${esc(t('land'))}</option></select></div>
    <div class="grid2">
      <div class="field"><label>${esc(t('weight'))}</label><input name="weight" placeholder="kg / CBM"></div>
      <div class="field"><label>${esc(t('goods'))}</label><input name="goods"></div>
    </div>
    <div class="field"><label>${esc(t('address'))}</label><input name="pickup_address" placeholder="${isAr() ? 'عنوان الاستلام' : 'Pickup address'}"></div>
    <button class="btn btn-gold btn-block" type="submit">${esc(t('request_shipment'))}</button>
    <button class="btn btn-outline btn-block" type="button" data-close>${esc(t('cancel'))}</button>
  </form>`, (wrap, close) => {
    wrap.querySelector('#f-ship').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      try {
        await api.rpc('shipment_create', {
          token: S.token, origin: fd.get('origin'), destination: fd.get('destination'),
          mode: fd.get('mode'), weight: fd.get('weight'), goods: fd.get('goods'), pickup_address: fd.get('pickup_address')
        });
        close(); toast(t('done')); render();
      } catch (err) { toast(t('err_generic'), 'err'); }
    });
  });
}


/* ---------------- ADMIN SETUP (first run only) ---------------- */
function adminSetup() {
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/' })}
      <div style="padding:26px 20px 4px">
        <div class="latin" style="font-size:10px;color:var(--gold);letter-spacing:.2em">${esc(t('admin'))}</div>
        <h1 style="font-family:'Amiri',serif;font-size:25px;margin-top:4px">${isAr() ? 'إعداد حساب الإدارة' : 'Set up the admin account'}</h1>
        <p class="small muted" style="margin-top:4px">${isAr() ? 'هاد الحساب بيملك كل الطلبات والعاملات والبايعين والعمولات. بيتعمل مرة واحدة.' : 'This account owns every request, provider, seller and commission. It is created once.'}</p>
      </div>
      <form class="form" id="f-admin-setup">
        <div class="field"><label>${esc(t('name'))}</label><input name="name" placeholder="${isAr() ? 'اسم المسؤول' : 'Admin name'}" required></div>
        <div class="field"><label>${esc(t('username'))}</label><input name="login_id" autocapitalize="none" autocomplete="username" placeholder="${isAr() ? 'مثال: pirana.admin' : 'e.g. pirana.admin'}" required>
          <span class="hint">${isAr() ? 'اسم بتختاره إنت، بتدخل فيه بدل رقم الموبايل.' : 'A name you choose. You sign in with it instead of a phone number.'}</span></div>
        <div class="field"><label>${esc(t('pin'))}</label><input name="pin" inputmode="numeric" maxlength="6" placeholder="••••" required></div>
        <div class="field"><label>${isAr() ? 'رمز الإعداد' : 'Setup code'}</label><input name="code" placeholder="PRN-XXXX-XXXX" required>
          <span class="hint">${isAr() ? 'رمز لمرة واحدة، بينتهي بعد إنشاء الحساب.' : 'One-time code, it dies once the account exists.'}</span></div>
        <button class="btn btn-gold btn-block" type="submit">${esc(t('confirm'))}</button>
      </form>
    </div>`,
    after() {
      document.getElementById('f-admin-setup').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          await api.rpc('admin_bootstrap', { name: fd.get('name'), login_id: fd.get('login_id'), pin: fd.get('pin'), code: fd.get('code') });
          const r = await api.rpc('login', { login_id: fd.get('login_id'), pin: fd.get('pin') });
          S.token = r.token; localStorage.setItem('pirana_token', r.token);
          await loadMe(); toast(t('saved')); render();
        } catch (err) {
          const m = err.message || '';
          toast(m === 'bad_code' ? (isAr() ? 'رمز الإعداد غلط' : 'Wrong setup code')
            : m === 'admin already exists' ? (isAr() ? 'الإدارة معمولة من قبل' : 'Admin already exists')
            : m === 'login_taken' ? (isAr() ? 'اسم المستخدم مأخوذ، جرّب غيره' : 'That username is taken')
            : m === 'login_bad' ? (isAr() ? 'اسم المستخدم لازم ٣ أحرف على الأقل، حروف إنكليزية وأرقام' : 'Username needs 3+ letters or numbers')
            : m === 'pin_len' ? (isAr() ? 'الرمز لازم ٤ أرقام' : 'PIN must be 4 digits')
            : t('err_generic'), 'err');
        }
      });
    }
  };
}


/* ---------------- ADMIN LOGIN (username + pin, no phone) ---------------- */
function adminLogin() {
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/' })}
      <div style="padding:26px 20px 4px">
        <div class="latin" style="font-size:10px;color:var(--gold);letter-spacing:.2em">${esc(t('admin'))}</div>
        <h1 style="font-family:'Amiri',serif;font-size:25px;margin-top:4px">${esc(t('admin_login'))}</h1>
        <p class="small muted" style="margin-top:4px">${isAr() ? 'اسم المستخدم والرمز السري.' : 'Your username and PIN.'}</p>
      </div>
      <form class="form" id="f-admin-login">
        <div class="field"><label>${esc(t('username'))}</label><input name="login_id" autocapitalize="none" autocomplete="username" required></div>
        <div class="field"><label>${esc(t('pin'))}</label><input name="pin" inputmode="numeric" maxlength="6" placeholder="••••" required></div>
        <button class="btn btn-gold btn-block" type="submit">${esc(t('login'))}</button>
      </form>
    </div>`,
    after() {
      document.getElementById('f-admin-login').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          const r = await api.rpc('login', { login_id: fd.get('login_id'), pin: fd.get('pin') });
          S.token = r.token; localStorage.setItem('pirana_token', r.token);
          await loadMe(); render();
        } catch (err) {
          const m = err.message || '';
          toast(m === 'locked' ? (isAr() ? 'الحساب مقفول مؤقتاً، جرّب بعد ربع ساعة' : 'Temporarily locked, try in 15 minutes')
            : (isAr() ? 'اسم المستخدم أو الرمز غلط' : 'Wrong username or PIN'), 'err');
        }
      });
    }
  };
}

/* ---------------- ADMIN ---------------- */
const adminTab = { v: 'requests' };
export async function adminView(params) {
  await loadMe();
  if (!S.token) {
    const st0 = await api.rpc('admin_status', {}).catch(() => ({ exists: true }));
    return st0.exists ? adminLogin() : adminSetup();
  }
  if (!needAuth('/admin')) return { html: '' };
  if (!me().account.is_admin) {
    const st = await api.rpc('admin_status', {}).catch(() => ({ exists: true }));
    if (!st.exists) return adminSetup();
    return { html: `<div class="view no-nav">${topbar({ back: '/' })}<div class="empty">${icon('alert')}<b>${esc(t('no_access'))}</b></div></div>` };
  }
  const tab = params.tab || adminTab.v;
  adminTab.v = tab;
  const ov = await api.rpc('admin_overview', { token: S.token });
  const stats = await api.rpc('admin_stats', { token: S.token }).catch(() => null);
  let body = '';

  if (tab === 'analytics') {
    const a = await api.rpc('admin_analytics', { token: S.token }).catch(() => null);
    body = a ? `
      <div class="card card-pad">
        <div class="row between" style="align-items:baseline"><b>${esc(t('visitors_today'))}</b><b style="font-size:24px;color:var(--navy)">${a.today_visitors}</b></div>
        <div class="kv"><span>${esc(t('page_views_today'))}</span><b>${a.today_views}</b></div>
        <div class="kv"><span>${esc(t('visitors_week'))}</span><b>${a.week_visitors}</b></div>
        <div class="kv"><span>${esc(t('page_views_week'))}</span><b>${a.week_views}</b></div>
        <div class="kv"><span>${esc(t('reached_signup'))}</span><b>${a.signup_views_week}</b></div>
        <div class="kv"><span>${esc(t('completed_signup'))}</span><b>${a.signups_week}</b></div>
        <div class="kv"><span>${esc(t('requests_today'))}</span><b>${a.requests_today}</b></div>
        <div class="kv"><span>${esc(t('total'))}</span><b>${a.total_views}</b></div>
      </div>
      <div class="card card-pad" style="margin-top:10px">
        <b>${esc(t('pages_opened'))}</b>
        ${(a.pages || []).length ? (a.pages || []).map(p => `<div class="kv"><span>${esc(p.path || '/')}</span><b>${p.views} · ${p.visitors}</b></div>`).join('') : `<div class="tiny muted" style="margin-top:6px">${esc(t('none'))}</div>`}
      </div>
      <div class="card card-pad" style="margin-top:10px">
        <b>${isAr() ? 'آخر 7 أيام' : 'Last 7 days'}</b>
        ${(a.daily || []).map(d => `<div class="kv"><span>${esc(d.d)}</span><b>${d.views} · ${d.visitors}</b></div>`).join('') || `<div class="tiny muted" style="margin-top:6px">${esc(t('none'))}</div>`}
      </div>` : `<div class="empty">${icon('alert')}<b>${esc(t('err_generic'))}</b></div>`;
  }

  if (tab === 'requests') {
    const rows = await api.rpc('admin_requests', { token: S.token });
    body = rows.length ? rows.map(r => `
      <div class="card card-pad">
        <div class="row between">
          <div><b style="font-size:15px">${esc(svcName(r.service))}</b>
            <div class="tiny muted">${esc(r.code)} · ${esc(r.customer_name || '')} · ${esc(r.customer_phone || '')}</div></div>
          ${chip(r.status)}
        </div>
        <div class="kv" style="margin-top:8px"><span>${esc(t('area'))}</span><b>${esc(areaName(r.area))}</b></div>
        <div class="kv"><span>${esc(t('date'))}</span><b>${esc(fmtDate(r.date))} · ${esc(slotLabel(r.slot))}</b></div>
        <div class="kv"><span>${esc(t('worker'))}</span><b>${r.worker_name ? esc(r.worker_name) : esc(t('unassigned'))}</b></div>
        ${r.price ? `<div class="kv"><span>${esc(t('price'))}</span><b>${esc(money(r.price))}</b></div>` : ''}
        <div class="row" style="gap:8px;margin-top:10px">
          <button class="btn btn-outline btn-sm" style="flex:1" data-assign="${esc(r.code)}">${esc(t('assign'))}</button>
          <button class="btn btn-navy btn-sm" style="flex:1" data-rstatus="${esc(r.code)}" data-rcur="${esc(r.status)}">${esc(t('status'))}</button>
          <button class="btn btn-outline btn-sm" data-rchat="${esc(r.id)}" data-rref="${esc(r.code)}">${esc(t('chat'))}</button>
        </div>
      </div>`).join('') : `<div class="empty">${icon('list')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'workers') {
    const rows = await api.rpc('admin_workers', { token: S.token });
    body = rows.length ? rows.map(w => `
      <div class="card card-pad">
        <div class="row" style="gap:10px;align-items:center">
          ${(w.photos && w.photos[0]) || (w.docs || []).flatMap(d => (d && d.photos) || [])[0] ? `<img src="${esc((w.photos && w.photos[0]) || (w.docs || []).flatMap(d => (d && d.photos) || [])[0])}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover;flex:0 0 auto">` : `<span class="ic" style="width:44px;height:44px;border-radius:50%;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy);flex:0 0 auto">${icon('user')}</span>`}
          <div style="flex:1;min-width:0"><b>${esc(w.name)}</b><div class="tiny muted">${esc(w.phone)}</div></div>
          ${chip(w.status)}
        </div>
        <div class="kv" style="margin-top:8px"><span>${esc(t('your_services'))}</span><b>${esc(w.services.map(svcName).join('، '))}</b></div>
        ${(() => { const lic = (w.docs || []).filter(d => d && d.licence); const need = (w.services || []).some(c => (svc(c) || {}).licence_required);
          if (!need) return '';
          return `<div class="kv"><span>${esc(isAr() ? 'الترخيص' : 'Licence')}</span><b style="color:${lic.length ? 'var(--ok)' : 'var(--coral)'}">${lic.length ? (isAr() ? 'مرفق — تأكّد منه قبل الموافقة' : 'Attached — check it before approving') : (isAr() ? 'غير مرفق' : 'Not attached')}</b></div>
            ${lic.map(d => `<a href="${esc(d.licence)}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="margin-top:6px;display:inline-block">${esc(isAr() ? 'افتح الترخيص' : 'Open licence')}</a>`).join('')}`; })()}
        <div class="kv"><span>${esc(isAr() ? 'الهوية' : 'ID')}</span><b style="color:${w.id_verified ? 'var(--ok)' : 'inherit'}">${esc(w.id_verified ? (isAr() ? 'موثّقة' : 'Verified') : (w.id_uploaded ? (isAr() ? 'مرفوعة — غير مؤكدة' : 'Uploaded — not confirmed') : (isAr() ? 'ما في هوية — اختياري' : 'No ID — optional')))}</b></div>
        <div class="row" style="gap:8px;margin-top:8px">
          ${w.id_verified
            ? `<button class="btn btn-outline btn-sm" data-wver="${esc(w.id)}" data-v="0">${esc(isAr() ? 'شيل التوثيق' : 'Remove verification')}</button>`
            : (w.id_uploaded ? `<button class="btn btn-outline btn-sm" data-wver="${esc(w.id)}" data-v="1">${esc(isAr() ? 'أكّد الهوية' : 'Confirm the ID')}</button>` : '')}
        </div>
        <div class="kv"><span>${esc(t('your_areas'))}</span><b>${esc(w.areas.map(areaName).join('، '))}</b></div>
        ${w.price_note ? `<div class="kv"><span>${esc(t('price_note'))}</span><b>${esc(w.price_note)}</b></div>` : ''}
        ${(w.docs || []).filter(d => d && d.kind === 'profile').map(d => {
          const def = fieldsFor(d.service) || { fields: [] };
          return `<div style="margin-top:8px;border-top:1px dashed var(--line);padding-top:8px">
            <div class="tiny muted">${esc(svcName(d.service))}</div>
            ${def.fields.filter(f => f.type !== 'photos').map(f => `<div class="kv"><span>${esc(isAr() ? f.ar : f.en)}</span><b>${esc((d.fields || {})[f.k] || '—')}</b></div>`).join('')}
            ${(d.photos && d.photos.length) ? `<div class="row" style="gap:6px;margin-top:6px;overflow:auto">${d.photos.map(u => `<img src="${esc(u)}" alt="" style="width:64px;height:64px;border-radius:10px;object-fit:cover;flex:0 0 auto">`).join('')}</div>` : ''}
          </div>`;
        }).join('')}
        <div class="row" style="gap:8px;margin-top:10px">
          ${w.status !== 'approved' ? `<button class="btn btn-gold btn-sm" style="flex:1" data-wdec="${esc(w.id)}" data-v="approved">${esc(t('approve'))}</button>` : ''}
          ${w.status !== 'rejected' ? `<button class="btn btn-outline btn-sm" style="flex:1" data-wdec="${esc(w.id)}" data-v="rejected">${w.status === 'approved' ? (isAr() ? 'إيقاف' : 'Suspend') : esc(t('reject'))}</button>` : ''}
        </div>
      </div>`).join('') : `<div class="empty">${icon('user')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'sellers') {
    const rows = await api.rpc('admin_sellers', { token: S.token });
    body = rows.length ? rows.map(s => `
      <div class="card card-pad">
        <div class="row between"><div><b>${esc(s.shop_name)}</b><div class="tiny muted">${esc(s.name)} · ${esc(s.phone)}</div></div>${chip(s.status)}</div>
        <div class="kv" style="margin-top:8px"><span>${esc(t('area'))}</span><b>${esc(areaName(s.area))}</b></div>
        <div class="kv"><span>${esc(t('commission'))}</span><b>${s.commission_rate == null ? esc(t('unassigned')) : s.commission_rate + '%'}</b></div>
        <div class="row" style="gap:8px;margin-top:10px">
          ${s.status !== 'approved' ? `<button class="btn btn-gold btn-sm" style="flex:1" data-sdec="${esc(s.id)}" data-v="approved">${esc(t('approve'))}</button>` : ''}
          ${s.status !== 'rejected' ? `<button class="btn btn-outline btn-sm" style="flex:1" data-sdec="${esc(s.id)}" data-v="rejected">${s.status === 'approved' ? (isAr() ? 'إيقاف' : 'Suspend') : esc(t('reject'))}</button>` : ''}
          <button class="btn btn-outline btn-sm" style="flex:1" data-srate="${esc(s.id)}">${esc(t('set_rate'))}</button>
        </div>
      </div>`).join('') : `<div class="empty">${icon('shop')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'orders') {
    const rows = await api.rpc('admin_orders', { token: S.token });
    body = rows.length ? rows.map(o => `
      <div class="card card-pad">
        <div class="row between"><b>${esc(o.product_title)}</b>${chip(o.status)}</div>
        <div class="tiny muted" style="margin-top:2px">${esc(o.code)} · ${esc(o.buyer_name || '')} · ${esc(fmtDateTime(o.created_at))}</div>
        <div class="kv" style="margin-top:8px"><span>${esc(t('total'))}</span><b>${esc(money(o.total))}</b></div>
        <div class="kv"><span>${esc(t('commission'))} ${o.commission_rate == null ? '' : '(' + o.commission_rate + '%)'}</span><b>${esc(money(o.commission_amount))}</b></div>
        <div class="kv"><span>${esc(t('payment'))}</span><b>${esc(t(o.payment_method === 'cash' ? 'cash' : 'transfer'))}</b></div>
        <div class="row" style="gap:8px;margin-top:10px">
          <button class="btn btn-navy btn-sm" style="flex:1" data-ost="${esc(o.code)}" data-v="completed">${esc(t('done'))}</button>
          <button class="btn btn-outline btn-sm" style="flex:1" data-ost="${esc(o.code)}" data-v="cancelled">${esc(t('cancel'))}</button>
        </div>
      </div>`).join('') : `<div class="empty">${icon('box')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'products') {
    const rows = await api.rpc('admin_products', { token: S.token });
    body = rows.length ? rows.map(pr => `
      <div class="card card-pad">
        <div class="row" style="gap:10px;align-items:center">
          ${pr.photos && pr.photos[0] ? `<img src="${esc(pr.photos[0])}" alt="" style="width:52px;height:52px;border-radius:12px;object-fit:cover;flex:0 0 auto">` : `<span class="ic" style="width:52px;height:52px;border-radius:12px;background:var(--gold-soft);display:grid;place-items:center;color:var(--navy);flex:0 0 auto">${icon('box')}</span>`}
          <div style="flex:1;min-width:0"><b>${esc(pr.title)}</b>
            <div class="tiny muted">${esc(pr.shop_name || '')} · ${esc(money(pr.price))}</div></div>
          ${chip(pr.status)}
        </div>
        <div class="row" style="gap:8px;margin-top:10px">
          <button class="btn btn-outline btn-sm" style="flex:1" data-pstatus="${esc(pr.id)}" data-v="${pr.status === 'active' ? 'hidden' : 'active'}">
            ${pr.status === 'active' ? (isAr() ? 'إخفاء من السوق' : 'Hide from market') : (isAr() ? 'إرجاع للسوق' : 'Show in market')}
          </button>
        </div>
      </div>`).join('') : `<div class="empty">${icon('box')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'shipments') {
    const rows = await api.rpc('admin_shipments', { token: S.token });
    body = rows.length ? rows.map(s => `
      <div class="card card-pad">
        <div class="row between"><b>${esc(s.code)}</b><span class="chip navy">${esc(SHIP_STAGES[isAr() ? 'ar' : 'en'][s.stage_index] || '')}</span></div>
        <div class="tiny muted" style="margin-top:2px">${esc(s.origin)} → ${esc(s.destination)} · ${esc(s.mode)}</div>
        <div class="timeline" style="margin-top:12px">
          ${SHIP_STAGES[isAr() ? 'ar' : 'en'].map((st, i) => `<div class="tl ${i < s.stage_index ? 'done' : i === s.stage_index ? 'on' : ''}"><b style="font-size:13px">${esc(st)}</b></div>`).join('')}
        </div>
        <div class="row" style="gap:8px;margin-top:10px">
          <button class="btn btn-navy btn-sm" style="flex:1" data-sstage="${esc(s.code)}">${isAr() ? 'المرحلة التالية' : 'Next stage'}</button>
        </div>
      </div>`).join('') : `<div class="empty">${icon('ship')}<b>${esc(t('none'))}</b></div>`;
  }

  if (tab === 'settings') {
    const st = ov.settings;
    body = `<form class="form" id="f-set">
      <div class="field"><label>${esc(t('commission_service'))}</label><input name="commission_service" inputmode="decimal" value="${st.commission_service ?? ''}" placeholder="${isAr() ? 'غير محدد' : 'not set'}"></div>
      <div class="field"><label>${esc(t('commission_product'))}</label><input name="commission_product" inputmode="decimal" value="${st.commission_product ?? ''}" placeholder="${isAr() ? 'غير محدد' : 'not set'}"></div>
      <div class="field"><label>${esc(t('delivery_base'))} ($)</label><input name="delivery_base" inputmode="decimal" value="${st.delivery_base ?? ''}" placeholder="${isAr() ? 'غير محدد' : 'not set'}"></div>
      <div class="field"><label>${esc(t('offer_window'))}</label><input name="offer_window" inputmode="numeric" value="${st.offer_window ?? 20}"></div>
      <button class="btn btn-gold btn-block" type="submit">${esc(t('save_settings'))}</button>
    </form>`;
  }

  const tabs = [['requests', 'list'], ['workers', 'user'], ['sellers', 'shop'], ['products', 'box'], ['orders', 'box'], ['shipments', 'ship'], ['analytics', 'pulse'], ['settings', 'spark']];
  return {
    html: `<div class="view">
      ${topbar({ back: '/account' })}
      <div class="admin-head">
        <div class="latin" style="font-size:10px;color:var(--gold-2);letter-spacing:.2em">${esc(t('admin'))}</div>
        <h1 style="font-size:23px;margin-top:2px">${esc(t('admin_p'))}</h1>
        <div class="kpis">
          <div class="kpi"><b>${ov.open_requests}</b><span>${esc(t('open_requests'))}</span></div>
          <div class="kpi"><b>${ov.pending_workers}</b><span>${esc(t('pending_workers'))}</span></div>
          <div class="kpi"><b>${ov.orders_today}</b><span>${esc(t('orders_today'))}</span></div>
        </div>
        <div style="margin-top:10px;font-size:12px;color:rgba(255,255,255,.65)">${esc(t('commission_due'))}: <b style="color:var(--gold-2)">${esc(money(ov.commission_due))}</b></div>
        ${ov.pending_workers > 0 ? `<a href="#/admin/workers" style="display:block;margin-top:8px;background:rgba(200,162,74,.18);border:1px solid rgba(200,162,74,.45);border-radius:12px;padding:9px 12px;color:var(--gold-2);font-size:12.5px;font-weight:700;text-decoration:none">${icon('clock')} ${isAr() ? 'في ' + ov.pending_workers + ' بانتظار موافقتك' : ov.pending_workers + ' waiting for your approval'}</a>` : ''}
      </div>
      <div class="segmented">
        ${tabs.map(([k, ic]) => `<a href="#/admin/${k}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:20px;border:1.5px solid ${tab === k ? 'var(--navy)' : 'var(--line)'};background:${tab === k ? 'var(--navy)' : '#fff'};color:${tab === k ? '#fff' : 'var(--muted)'};font-size:12.5px;font-weight:700;white-space:nowrap">${icon(ic)} ${esc(t(k === 'requests' ? 'open_requests' : k === 'workers' ? 'pending_workers' : k === 'sellers' ? 'seller_mode' : k === 'products' ? 'products_admin' : k === 'orders' ? 'seller_orders' : k === 'shipments' ? 'shipments' : k === 'analytics' ? 'analytics' : 'settings'))}</a>`).join('')}
      </div>
      ${stats ? `<div class="section" style="padding-top:10px">
        <div class="section-head"><h2 style="font-size:16px">${esc(t('most_requested'))}</h2></div>
        <div class="card card-pad">
          ${stats.top_services.length ? stats.top_services.map(x => `<div class="kv"><span>${esc(svcName(x.service))}</span><b>${x.count}</b></div>`).join('') : `<p class="small muted">${esc(t('none'))}</p>`}
        </div>
        <div class="section-head" style="margin-top:14px"><h2 style="font-size:16px">${esc(t('top_workers'))}</h2></div>
        <div class="card card-pad">
          ${stats.top_workers.length ? stats.top_workers.map(x => `<div class="kv"><span>${esc(x.name)} <span class="tiny muted">${x.rating ? '★ ' + x.rating : ''}</span></span><b>${x.jobs} ${esc(t('jobs_done'))}</b></div>`).join('') : `<p class="small muted">${esc(t('none'))}</p>`}
        </div>
        <div class="grid2" style="gap:8px;margin-top:12px">
          <div class="card card-pad"><div class="tiny muted">${esc(t('my_requests'))}</div><b style="font-size:20px">${stats.requests_done}/${stats.requests_total}</b></div>
          <div class="card card-pad"><div class="tiny muted">${esc(t('my_orders'))}</div><b style="font-size:20px">${stats.orders_completed}/${stats.orders_total}</b></div>
          <div class="card card-pad"><div class="tiny muted">${esc(t('total'))}</div><b style="font-size:20px">${esc(money(stats.gmv))}</b></div>
          <div class="card card-pad"><div class="tiny muted">${esc(t('worker_mode'))} / ${esc(t('seller_mode'))}</div><b style="font-size:20px">${stats.active_workers} / ${stats.active_sellers}</b></div>
        </div>
      </div>` : ''}
      <div class="section" style="padding-top:6px"><div class="list">${body}</div></div>
      <div style="height:30px"></div>
    </div>`,
    after() {
      const rpc = (n, p) => api.rpc(n, { token: S.token, ...p });
      document.querySelectorAll('[data-wdec]').forEach(b => b.addEventListener('click', async () => {
        await rpc('admin_worker_decide', { worker_id: b.dataset.wdec, status: b.dataset.v }); toast(t('saved')); render();
      }));
      document.querySelectorAll('[data-wver]').forEach(b => b.addEventListener('click', async () => {
        try {
          await rpc('admin_worker_verify', { worker_id: b.dataset.wver, verified: b.dataset.v === '1' });
          toast(t('saved')); render();
        } catch (err) { toast(isAr() ? 'ما في صورة هوية على الملف' : 'No ID on file to verify', 'err'); }
      }));
      document.querySelectorAll('[data-sdec]').forEach(b => b.addEventListener('click', async () => {
        await rpc('admin_seller_decide', { seller_id: b.dataset.sdec, status: b.dataset.v }); toast(t('saved')); render();
      }));
      document.querySelectorAll('[data-srate]').forEach(b => b.addEventListener('click', () => {
        sheet(`<form class="form" id="f-rate"><h3 style="font-family:'Amiri',serif;font-size:19px">${esc(t('set_rate'))}</h3>
          <div class="field"><label>%</label><input name="rate" inputmode="decimal" placeholder="10"></div>
          <button class="btn btn-gold btn-block">${esc(t('save'))}</button></form>`, (wrap, close) => {
          wrap.querySelector('#f-rate').addEventListener('submit', async (e) => {
            e.preventDefault();
            const v = new FormData(e.target).get('rate');
            await rpc('admin_seller_decide', { seller_id: b.dataset.srate, commission_rate: v });
            close(); toast(t('saved')); render();
          });
        });
      }));
      document.querySelectorAll('[data-ost]').forEach(b => b.addEventListener('click', async () => {
        await rpc('admin_order_status', { order_code: b.dataset.ost, status: b.dataset.v }); toast(t('saved')); render();
      }));
      document.querySelectorAll('[data-pstatus]').forEach(b => b.addEventListener('click', async () => {
        try { await rpc('admin_product_status', { product_id: b.dataset.pstatus, status: b.dataset.v }); toast(t('saved')); render(); }
        catch (e) { toast(t('err_generic'), 'err'); }
      }));
      document.querySelectorAll('[data-sstage]').forEach(b => b.addEventListener('click', async () => {
        const rows = await rpc('admin_shipments', {});
        const s = rows.find(x => x.code === b.dataset.sstage);
        await rpc('admin_shipment_stage', { shipment_code: s.code, stage_index: Math.min(5, s.stage_index + 1) });
        toast(t('saved')); render();
      }));
      document.querySelectorAll('[data-assign]').forEach(b => b.addEventListener('click', async () => {
        const workers = await rpc('admin_workers', { status: 'approved' });
        sheet(`<div class="form"><h3 style="font-family:'Amiri',serif;font-size:19px">${esc(t('choose_worker'))}</h3>
          <div class="list">${workers.map(w => `<button class="item" style="width:100%;text-align:start" data-pick="${esc(w.id)}">
            <span class="ic">${icon('user')}</span><div class="tx"><b>${esc(w.name)}</b><span>${esc(w.services.map(svcName).join('، '))}</span></div></button>`).join('')}</div>
          <button class="btn btn-outline btn-block" data-close>${esc(t('cancel'))}</button></div>`, (wrap, close) => {
          wrap.querySelectorAll('[data-pick]').forEach(p => p.addEventListener('click', async () => {
            await rpc('admin_assign', { request_code: b.dataset.assign, worker_id: p.dataset.pick });
            close(); toast(t('saved')); render();
          }));
        });
      }));
      document.querySelectorAll('[data-rchat]').forEach(b => b.addEventListener('click', () => {
        import('./views.js').then(m => m.chatSheet('request', b.dataset.rchat, b.dataset.rref));
      }));
      document.querySelectorAll('[data-rstatus]').forEach(b => b.addEventListener('click', () => {
        const opts = ['new', 'routing', 'assigned', 'accepted', 'onway', 'arrived', 'working', 'done', 'cancelled'];
        sheet(`<form class="form" id="f-rs"><h3 style="font-family:'Amiri',serif;font-size:19px">${esc(t('status'))}</h3>
          <div class="field"><label>${esc(t('status'))}</label><select name="status">${opts.map(o => `<option value="${o}"${o === (b.dataset.rcur || '') ? ' selected' : ''}>${esc(stLabel(o))}</option>`).join('')}</select></div>
          <div class="field"><label>${esc(t('set_price'))} ($)</label><input name="price" inputmode="decimal" placeholder="0"></div>
          <button class="btn btn-gold btn-block">${esc(t('save'))}</button></form>`, (wrap, close) => {
          wrap.querySelector('#f-rs').addEventListener('submit', async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            await rpc('admin_request_status', { request_code: b.dataset.rstatus, status: fd.get('status'), price: fd.get('price') });
            close(); toast(t('saved')); render();
          });
        });
      }));
      const fset = document.getElementById('f-set');
      if (fset) fset.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const num = (v) => v === '' ? null : Number(v);
        await rpc('admin_settings_set', {
          settings: {
            commission_service: num(fd.get('commission_service')),
            commission_product: num(fd.get('commission_product')),
            delivery_base: num(fd.get('delivery_base')),
            offer_window: num(fd.get('offer_window')) || 20
          }
        });
        toast(t('saved')); render();
      });
    }
  };
}

/* ---------------- WORKER: identity document (optional) ---------------- */
export async function idView() {
  await loadMe();
  if (!me()) { go('/login?next=/work/id'); return { html: '' }; }
  const w = me().worker;
  if (!w) { go('/work'); return { html: '' }; }
  const ar = isAr();
  const verified = !!w.id_verified;
  const uploaded = !!w.id_uploaded;
  const state = verified ? (ar ? 'موثقة' : 'Verified')
    : uploaded ? (ar ? 'مرفوعة — بانتظار تأكيد المكتب' : 'Uploaded — awaiting confirmation')
      : (ar ? 'ما في هوية مرفوعة' : 'No ID on file');
  return {
    html: `<div class="view no-nav">
      ${topbar({ back: '/work' })}
      <div style="padding:22px 18px 4px">
        <div class="latin" style="font-size:10px;color:var(--gold);letter-spacing:.2em">${esc(ar ? 'اختياري' : 'OPTIONAL')}</div>
        <h1 style="font-family:'Amiri',serif;font-size:25px;margin-top:4px">${esc(ar ? 'توثيق الهوية' : 'Identity verification')}</h1>
        <p class="small muted" style="margin-top:6px;line-height:1.65">${esc(ar
          ? 'ما في شي بالتطبيق بيتوقف على الهوية: بتسجّلي وبتنقبلي وبتشتغلي بدونها. منطلبها بس لأنها بتزيد ثقة الزبونة وبتفتحلك شغل أكتر. الصورة بتضل عند المكتب وما بتنعرض عاللائحة العامة ولا بلائحة العاملات — اللي بيظهر بس شارة «موثقة».'
          : 'Nothing in the app waits on the ID: you can register, be approved and take jobs without it. We ask only because it raises client trust and brings you more work. The photo stays with the office and is never shown in the public list or the admin list. Only a "Verified" badge shows.')}</p>
      </div>
      <div class="section">
        <div class="card card-pad">
          <div class="kv"><span>${esc(ar ? 'الحالة' : 'Status')}</span><b style="color:${verified ? 'var(--ok)' : 'inherit'}">${esc(state)}</b></div>
        </div>
        <form class="form" id="f-id" style="margin-top:12px">
          <div class="field"><label>${esc(ar ? 'صورة الهوية' : 'Photo of your ID')}</label>
            <input type="file" name="id_doc" accept="image/*">
            <span class="hint">${esc(ar ? 'صورة واضحة للوجه. ما بتنعرض عاللائحة العامة ولا بلائحة العاملات.' : 'A clear photo of the front. It is never shown in the public or admin lists.')}</span></div>
          <button class="btn btn-gold btn-block" type="submit">${esc(uploaded ? (ar ? 'استبدلي الصورة' : 'Replace the photo') : (ar ? 'ارفعي الصورة' : 'Upload the photo'))}</button>
          <a class="btn btn-outline btn-block" href="#/work" style="margin-top:10px">${esc(ar ? 'تخطّي — رجع لملفي' : 'Skip — back to my profile')}</a>
        </form>
      </div>
    </div>`,
    after() {
      const f = document.getElementById('f-id');
      f.addEventListener('submit', async (e) => {
        e.preventDefault();
        const file = new FormData(f).get('id_doc');
        if (!file || !file.size) return toast(ar ? 'اختاري صورة أولاً' : 'Choose a photo first', 'err');
        if (file.size > 6 * 1024 * 1024) return toast(ar ? 'الصورة أكبر من 6 ميغا' : 'Image over 6 MB', 'err');
        const b = f.querySelector('button[type=submit]');
        b.disabled = true; b.textContent = t('uploading');
        try {
          const url = await uploadPhoto(file);
          await api.rpc('worker_set_id', { token: S.token, id_doc: url });
          await loadMe();
          toast(ar ? 'وصلت الصورة، المكتب بيتأكد منها' : 'Uploaded. The office will confirm it.');
          render();
        } catch (err) {
          b.disabled = false; b.textContent = ar ? 'ارفعي الصورة' : 'Upload the photo';
          toast(t('err_generic'), 'err');
        }
      });
    }
  };
}
