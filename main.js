// Routing, clicks, forms and animation.
const UI = { page: '', cat: 'All', in: false, tab: 'overview', q: '', draft: null, sent: '', pick: 0, bcat: 'All', bq: '', costOpen: false, cf: { name: '', phone: '', service: '', message: '' } };
const $ = s => document.querySelector(s), app = $('#app'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
let io = null, toastT = 0, wiping = false;
document.documentElement.classList.add('js');

function toast(msg, undo, link) {
  const t = $('#toast'); t.textContent = msg;
  if (link) { const a = document.createElement('a'); a.href = '#' + link; a.textContent = 'View on site'; t.append(a); }
  if (undo) { const b = document.createElement('button'); b.textContent = 'Undo'; b.onclick = async () => { t.classList.remove('on'); try { await undo(); render(true); } catch (e) { toast(e.message); } }; t.append(b); }
  t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 7000);
}
const route = () => { const h = decodeURIComponent(location.hash.slice(1)); return h == 'admin' || h == 'credits' || /^(project|service|post)-/.test(h) || NAV.some(n => n[0] == h) ? h : 'home'; };
function render(still) {
  const p = UI.page, y = scrollY, f = document.activeElement?.id, rail = $('#rail')?.scrollLeft;
  document.body.classList.toggle('still', !!still);
  app.innerHTML = p == 'admin' ? Admin.html() : Pages.shell(p, /^(project|service|post)-/.test(p) ? Pages[p.split('-')[0]](p.slice(p.indexOf('-') + 1)) : Pages[p]());
  if (still) { scrollTo(0, y); if ($('#rail')) $('#rail').scrollLeft = rail || 0; if (f) document.getElementById(f)?.focus({ preventScroll: true }); }
  document.body.classList.toggle('inadm', p == 'admin'); arm(still); if (p == 'admin') Admin.after(); onScroll(); Calc.shown = still ? Calc.shown : null; Calc.draw(); cycle();
  document.title = (p == 'admin' ? 'Admin portal' : $('main h1')?.textContent || 'Fine Arc') + ' | Fine Arc Construction';
}
let paneT = 0;
function cycle() {   // home page: the three slanted panes take turns until someone points at one
  clearInterval(paneT); const box = $('#panes'); if (!box || calm) return;
  paneT = setInterval(() => { if (!box.isConnected) return clearInterval(paneT); if (box.matches(':hover, :focus-within') || document.hidden) return; const ps = [...box.children], i = ps.findIndex(x => x.classList.contains('on')); pane((i + 1) % ps.length); }, 4200);
}
function pane(i) { $('#panes')?.querySelectorAll('.hpane').forEach((x, k) => x.classList.toggle('on', k == i)); }
function go(first) {
  const p = route(); if (p == UI.page && !first) return;
  const swap = () => { if (p != 'admin') leave(); UI.page = p; Admin.fx = true; if (p != 'admin') UI.draft = null; UI.sent = ''; document.body.classList.remove('open'); render(); scrollTo(0, 0); if (!first) $('#main')?.focus({ preventScroll: true }); };
  if (first || calm || p == 'admin' || UI.page == 'admin') return swap();
  const w = $('#wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); wiping = true;
  setTimeout(swap, 400); setTimeout(() => { w.classList.remove('go'); wiping = false; }, 1000);
}
function arm(still) {
  io?.disconnect();
  io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); if (e.target.hasAttribute('data-count') && !still && !calm) count(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
  app.querySelectorAll('[data-r],[data-w],[data-count]').forEach(n => still ? n.classList.add('in') : io.observe(n));
}
function count(n) {
  const s = n.textContent, m = s.match(/[\d.]+/); if (!m) return;
  const to = +m[0], dp = (m[0].split('.')[1] || '').length, t0 = performance.now();
  (function tick(t) { const k = Math.min(1, (t - t0) / 1300); n.textContent = s.replace(m[0], (to * (1 - (1 - k) ** 3)).toFixed(dp)); if (k < 1) requestAnimationFrame(tick); else n.textContent = s; })(t0);
}
let queued = false;
function onScroll() {
  queued = false; $('#top')?.classList.toggle('on', scrollY > 30);
  const hd = $('.head>img'); if (hd && !calm && scrollY < 900) hd.style.transform = `translateY(${scrollY * .22}px)`;
  const wd = $('[data-words]'); if (wd) { const b = wd.getBoundingClientRect(), k = calm ? 1 : Math.max(0, Math.min(1, (innerHeight * .85 - b.top) / (innerHeight * .45 + b.height))); [...wd.children].forEach((w, i, a) => w.classList.toggle('on', i / a.length < k)); }
  const rd = $('#read'); if (rd) rd.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, $('article').offsetTop + $('article').offsetHeight - innerHeight))})`;
  const wa = $('.wa'); if (wa) { if (Math.abs(scrollY - lastY) > 6) { wa.classList.toggle('away', innerWidth <= 760 && scrollY > lastY && scrollY > 200); lastY = scrollY; } }
  const svg = $('.stage svg'); if (!svg) return;
  const steps = [...app.querySelectorAll('.step')]; let t = 0;
  if (innerWidth <= 800) {   // phones: the scene is pinned, so progress is how far its section has scrolled past
    const box = $('.build .in2').getBoundingClientRect(), track = box.height - $('.stage').offsetHeight, lead = innerHeight * .45;
    t = 4.2 * (67 + lead - box.top) / (track + lead); t = Math.max(0, Math.min(4, t));
  } else steps.forEach((s, i) => { const r = s.getBoundingClientRect(), k = Math.max(0, Math.min(1, (innerHeight * .55 - r.top) / r.height)); if (k > 0) t = i + k; });
  if (calm) t = 4;
  build(svg, t);
}
// The house follows the scroll with a little easing, so quick swipes on a phone still look smooth.
let bNow = 0, bTo = 0, bRaf = 0, lastY = 0;
function build(svg, t) {
  bTo = t; if (!svg.dataset.on) { svg.dataset.on = 1; bNow = t; }
  const step = () => {
    bRaf = 0; if (!svg.isConnected) return;
    const d = bTo - bNow; bNow = Math.abs(d) < .004 || calm ? bTo : bNow + d * .14;
    Building.draw(svg, bNow * 1.06); $('.meter i').style.transform = `scaleX(${bNow / 4})`;
    const at = Math.min(3, Math.floor(bNow));
    app.querySelectorAll('.step').forEach((s, i) => s.classList.toggle('on', i == at));
    app.querySelectorAll('.cap').forEach((s, i) => { s.classList.toggle('on', i == at); s.classList.toggle('past', i < at); });
    if (bNow != bTo) bRaf = requestAnimationFrame(step);
  };
  if (!bRaf) step();
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll); addEventListener('hashchange', () => go());

for (const ev of ['pointerover', 'focusin']) app.addEventListener(ev, e => { const a = e.target.closest?.('[data-pane]'); if (a) pane(+a.dataset.pane); });

function live() {   // refresh the labels around a slider without replacing the slider being dragged
  const r = Calc.compute(), o = $('#kin').querySelectorAll('output'); o[0].textContent = Calc.size(Calc.s.marla); o[1].textContent = r.cover + '%'; $('#k-cover').value = r.cover; $('#k-area').value = '';
  $('#kin').querySelectorAll('[data-k=marla]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v == Calc.s.marla)); Calc.update();
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
async function act(fn, btn) { try { if (btn) btn.disabled = true; await fn(); } catch (e) { const p = $('#eerr') || $('#cerr'), m = /permission|denied|forbidden/i.test((e.code || '') + e.message) ? 'You do not have permission to save changes here.' : e.message || 'That did not save. Please try again.'; p ? p.textContent = m : toast(m); } finally { if (btn?.isConnected) btn.disabled = false; } }

// Admin helpers. fresh: draw a new admin screen with its entrance. leave: keep unsaved work recoverable. flip: slide cards from old place to new.
function fresh() { Admin.fx = true; render(true); scrollTo(0, 0); }
function leave() { if (!Admin.dirty()) return; const d = UI.draft, t = UI.tab; toast('Your changes were not saved.', () => { UI.tab = t; UI.draft = d; Admin.fx = true; if (route() != 'admin') location.hash = 'admin'; }); }
async function flip(fn) {
  const was = new Map([...app.querySelectorAll('[data-card]')].map(n => [n.dataset.card, n.getBoundingClientRect()])); await fn(); if (calm) return;
  app.querySelectorAll('[data-card]').forEach(n => { const a = was.get(n.dataset.card), b = n.getBoundingClientRect(); if (!a) n.animate([{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'ease-out' }); else if (a.left != b.left || a.top != b.top) n.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.2,.75,.2,1)' }); });
}
function mark1() { const b = $('#savebar'); if (b) b.classList.toggle('dirty', Admin.dirty()); }

const Acts = {
  menu(b) { const o = $('#top').classList.toggle('open'); b.setAttribute('aria-expanded', o); },
  skip(b, e) { e.preventDefault(); $('#main').focus(); },
  rail(b) { const r = $('#rail'); r.scrollBy({ left: b.dataset.n * r.clientWidth * .6, behavior: calm ? 'auto' : 'smooth' }); },
  cat(b) { UI.cat = b.dataset.c; if (UI.page == 'projects') { const y = scrollY; render(); scrollTo(0, y); $(`[data-c="${CSS.escape(UI.cat)}"]`)?.focus({ preventScroll: true }); } },
  pick(b) { UI.pick = +b.dataset.i; $('#picker').innerHTML = Pages.picker(); $(`[data-act=pick][data-i="${UI.pick}"]`).focus({ preventScroll: true }); },
  bcat(b) { UI.bcat = b.dataset.c; const y = scrollY; render(); scrollTo(0, y); },
  calc(b) { const { k, v } = b.dataset; Calc.s[k] = +v; if (k == 'marla') Calc.s.cover = 0; if (k != 'marla' || true) Calc.s.area = ''; Calc.update(true); app.querySelector(`[data-act=calc][data-k="${k}"][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  estimate() { UI.cf.message = Calc.summary(); UI.cf.service = Store.list('services').find(s => s.id == 'residential')?.title || ''; location.hash = 'contact'; },
  copyest() { navigator.clipboard?.writeText(Calc.summary()).then(() => toast('Estimate copied.'), () => toast('Copying is blocked here. Use WhatsApp or the contact form.')); },
  again() { UI.sent = ''; render(true); },
  enter() { UI.in = true; Admin.fx = true; Admin.y = null; render(); scrollTo(0, 0); },
  tab(b) { const t = b.dataset.t; leave(); UI.q = ''; UI.ac = 'All'; if (!FORMS[t]?.one && FORMS[t]) Admin.open(t); else { UI.tab = t; UI.draft = null; } fresh(); },
  edit(b) { const { k, id } = b.dataset; leave(); Admin.open(k, id); fresh(); },
  add(b) { const k = b.dataset.k; leave(); Admin.open(k); fresh(); $('#eform input')?.focus({ preventScroll: true }); },
  cancel() { const d = UI.draft; leave(); if (FORMS[d.k].one) { UI.draft = null; fresh(); } else { Admin.open(d.k); render(true); } },
  more() { const o = $('.adm').classList.toggle('showmore'); $('#b-more').setAttribute('aria-expanded', o); },
  mf(b) { UI.mf = b.dataset.f; flip(() => render(true)); },
  ac(b) { UI.ac = b.dataset.c; flip(() => render(true)); },
  cover(b) { const p = UI.draft.v.photos; p.unshift(p.splice(+b.dataset.i, 1)[0]); render(true); },
  unphoto(b) { UI.draft.v.photos.splice(+b.dataset.i, 1); render(true); },
  move(b) { act(async () => { const { k, id, n } = b.dataset, xs = Store.list(k), i = xs.findIndex(x => x.id == id), j = i + +n; if (!xs[j]) return; const a = { ...xs[i], order: xs[j].order }, c = { ...xs[j], order: xs[i].order }; await Store.save(k, a.id, a); await Store.save(k, c.id, c); await flip(() => render(true)); const nb = document.getElementById((n < 0 ? 'u-' : 'd-') + id); (nb?.disabled ? document.getElementById((n < 0 ? 'd-' : 'u-') + id) : nb)?.focus({ preventScroll: true }); }, b); },
  del(b) { act(async () => { const { k, id } = b.dataset, was = Store.raw(k, id), x = Store.list(k).find(v => v.id == id); await Store.save(k, id, { ...x, deleted: true }); await flip(() => render(true)); toast(`${x[FORMS[k].name]} deleted.`, () => Store.save(k, id, was)); }, b); },
  answered(b) { act(async () => { const e = Store.raw('enquiries', b.dataset.id); await Store.save('enquiries', b.dataset.id, { ...e, status: e.status == 'done' ? 'new' : 'done' }); await flip(() => render(true)); }, b); },
  delq(b) { act(async () => { const id = b.dataset.id, e = Store.raw('enquiries', id); await Store.save('enquiries', id, null); await flip(() => render(true)); toast('Enquiry deleted.', () => Store.save('enquiries', id, e)); }, b); }
};
app.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) Acts[b.dataset.act]?.(b, e); else if (e.target.closest('.top nav a')) { $('#top').classList.remove('open'); } if (e.target.closest('#prev a')) e.preventDefault(); });
$('#toast').addEventListener('click', e => { if (e.target.closest('a')) $('#toast').classList.remove('on'); });

app.addEventListener('input', e => {
  const t = e.target;
  if (t.id == 'k-marla' || t.id == 't-marla') { Calc.s.marla = +t.value; Calc.s.cover = 0; Calc.s.area = ''; if (t.id == 't-marla') { $('#tout').textContent = Calc.size(Calc.s.marla); Calc.update(); } else live(); return; }
  if (t.id == 'k-cover') { Calc.s.cover = +t.value; Calc.s.area = ''; live(); return; }
  if (t.id == 'k-area') { Calc.s.area = t.value; Calc.update(); return; }
  if (t.dataset.rate) { Calc.s.prices[t.dataset.rate] = t.value; $('#ksum').innerHTML = Calc.costLine(); return; }
  if (t.id == 'bq') { UI.bq = t.value; const at = t.selectionStart; render(true); $('#bq')?.setSelectionRange(at, at); return; }
  if (t.id == 'gq') { $('#gres').innerHTML = Admin.found(t.value); return; }
  if (t.id == 'q') { UI.q = t.value; const at = t.selectionStart; render(true); $('#q')?.setSelectionRange(at, at); return; }
  if (t.closest('#cform')) UI.cf[t.name] = t.value;
  if (t.closest('#eform') && t.name) { UI.draft.v[t.name] = t.type == 'checkbox' ? t.checked : t.value; $('#prev').innerHTML = Admin.preview(); mark1(); }
});
app.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.ck) act(async () => { await Store.save('site', 'checks', { ...Store.doc('checks'), [t.dataset.ck]: t.checked }); render(true); });
  if (t.dataset.vis) act(async () => { const { vis: k, id } = t.dataset, x = Store.list(k).find(v => v.id == id), was = Store.raw(k, id); await Store.save(k, id, { ...x, visible: t.checked }); render(true); toast(`${x[FORMS[k].name]} is now ${t.checked ? 'visible' : 'hidden'}.`, () => Store.save(k, id, was)); });
  if (t.type == 'file' && t.files.length) act(async () => {
    $('#eerr').textContent = 'Adding photo…'; const d = UI.draft, got = [];
    for (const f of t.files) got.push(await Store.photo(f));
    d.v.photos = t.dataset.type == 'photo1' ? got : [...(d.v.photos || []), ...got]; if (UI.draft == d) render(true);
  });
});
app.addEventListener('toggle', e => { if (e.target.id == 'costd') UI.costOpen = e.target.open; }, true);
app.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id == 'cform') return act(async () => {
    const f = UI.cf, err = $('#cerr'); err.textContent = '';
    if (!f.name.trim()) { err.textContent = 'Please add your name.'; $('#c-name').focus(); return; }
    if (digits(f.phone).length < 7) { err.textContent = 'Please add a phone number we can call.'; $('#c-phone').focus(); return; }
    await Store.save('enquiries', newId(), { ...f, at: Date.now(), status: 'new' });
    UI.sent = f.name.trim(); UI.cf = { name: '', phone: '', service: '', message: '' }; render(true); $('.ok')?.scrollIntoView({ block: 'center' });
  }, e.submitter);
  if (e.target.id == 'eform') act(async () => {
    const d = UI.draft, F = FORMS[d.k], err = $('#eerr'); err.textContent = '';
    const miss = F.fields.find(f => f[4] && !String(d.v[f[0]] || '').trim()); if (miss) { err.textContent = `Please fill in: ${miss[1]}.`; $('#e-' + miss[0]).focus(); return; }
    const bad = F.fields.find(f => f[2] == 'url' && d.v[f[0]] && !/^https:\/\/\S+\.\S+/.test(d.v[f[0]])); if (bad) { err.textContent = `${bad[1]} should start with https://`; $('#e-' + bad[0]).focus(); return; }
    if (d.v.email && !/^\S+@\S+\.\S+$/.test(d.v.email)) { err.textContent = 'That email address does not look right.'; $('#e-email').focus(); return; }
    if (!F.one) { const was = Store.raw('site', d.k); await Store.save('site', d.k, JSON.parse(JSON.stringify(d.v))); d.was = JSON.stringify(d.v); render(true); toast('Saved.', async () => { await Store.save('site', d.k, was); if (UI.draft?.k == d.k) Admin.open(d.k); }, d.k == 'contact' ? 'contact' : d.k == 'calc' ? 'calculator' : 'home'); return; }
    const id = d.id || newId(), was = Store.raw(d.k, id), xs = Store.list(d.k), v = { ...d.v, id, order: d.v.order ?? (xs.length ? xs[xs.length - 1].order + 10 : 10) };
    await Store.save(d.k, id, v); UI.draft = null; fresh(); toast('Saved.', () => Store.save(d.k, id, was), v.visible === false ? '' : F.page(v));
  }, e.submitter);
});

// Close the search results and menus when you click elsewhere or press Escape
const shut = () => { if ($('#gres')) $('#gres').innerHTML = ''; $('.addm')?.removeAttribute('open'); if ($('.adm.showmore')) Acts.more(); };
addEventListener('keydown', e => { if (e.key == 'Escape' && UI.page == 'admin') shut(); });
addEventListener('click', e => { if (UI.page != 'admin') return; if (!e.target.closest('.find') && $('#gres')) $('#gres').innerHTML = ''; if (!e.target.closest('.addm')) $('.addm')?.removeAttribute('open'); });
addEventListener('beforeunload', e => { if (Admin.dirty()) e.preventDefault(); });

let late = 0;
Store.onchange = coll => {
  const busy = !UI.page || wiping || performance.now() < 2600;   // let the opening animation finish first
  if (busy) { clearTimeout(late); late = setTimeout(() => Store.onchange(coll), Math.max(300, 2650 - performance.now())); return; }
  if (UI.draft || (coll == 'enquiries' && UI.page != 'admin') || document.activeElement?.closest?.('#cform, .calc, .tz')) return; render(true); };
function start(d) { if (d?.UI) { Object.assign(UI, d.UI, { page: '' }); if (d.calc) Object.assign(Calc.s, d.calc); } const dr = UI.draft; go(true); if (dr && UI.page == 'admin') { UI.draft = dr; render(true); } Store.ready = Store.connect(); }
window.claude?.hot?.snapshot?.(() => ({ UI: { cat: UI.cat, in: UI.in, tab: UI.tab, draft: UI.draft, cf: UI.cf }, calc: Calc.s }));
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
