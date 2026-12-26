// Public pages. Each function returns the HTML for one page.
const icon = {
  wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5l1.3-4.6A8.6 8.6 0 1 1 8.2 19.300z"/><path d="M9 8.200c-.6 3.200 3.300 7 6.700 6.600l.6-1.900-2.100-1-1 .9c-1-.5-1.700-1.200-2.200-2.200l.9-1-.9-2z" fill="currentColor" stroke="none"/></svg>'
};
const mark = (cls = '') => `<svg class="${cls}" viewBox="0 0 77 92" aria-hidden="true"><path fill-rule="evenodd" d="${LOGO_PLAIN}"/></svg>`;
const logo = () => `<svg viewBox="0 0 274 92" role="img" aria-label="Fine Arc Construction (Pvt) Ltd"><path fill="var(--brand)" fill-rule="evenodd" d="${LOGO_MARK}"/><path fill="var(--brand)" fill-rule="evenodd" d="${LOGO_TEXT}"/></svg>`;
const digits = s => String(s || '').replace(/\D/g, ''), tel = s => 'tel:+' + digits(s), waLink = c => 'https://wa.me/' + digits(c.whatsapp || c.phone);
const pic = (p, alt = '', par) => p ? `<img src="${esc(src(p))}" alt="${esc(alt)}"${par ? ' data-par' : ''}>` : `<div class="none">${mark()}</div>`;
const NAV = [['home', 'Home'], ['about', 'About'], ['services', 'Services'], ['projects', 'Projects'], ['calculator', 'Calculator'], ['blog', 'Blog'], ['contact', 'Contact']];
const socials = c => [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['twitter', 'X']].filter(([k]) => /^https:\/\//.test(c[k] || '')).map(([k, n]) => `<a href="${esc(c[k])}" target="_blank" rel="noopener">${n}</a>`).join('');
const shown = k => Store.list(k).filter(x => x.visible !== false);

const card = (p, i = 0) => `<a class="card" href="#project-${esc(p.id)}" data-r style="--d:${(i % 3) * .08}s"><div class="frame"><span class="tag ${/under/i.test(p.status) ? 'now' : ''}">${esc(p.status)}</span>${pic((p.photos || [])[0], p.title)}<span class="go" aria-hidden="true">→</span></div><h3>${esc(p.title)}</h3><p>${esc([p.location, p.date].filter(Boolean).join(' · '))}</p></a>`;
const mate = (m, i = 0) => `<div class="mate" data-r style="--d:${(i % 4) * .08}s"><div class="frame">${pic((m.photos || [])[0], m.name)}</div><h3>${esc(m.name)}</h3><strong>${esc(m.role)}</strong><p>${esc(m.bio)}</p></div>`;
const review = (r, i = 0) => { const n = Math.max(0, Math.min(5, parseFloat(r.stars) || 0)); return `<figure data-r style="--d:${i * .1}s"><span class="stars" role="img" aria-label="${n} out of 5 stars">★★★★★<b style="width:${n * 20}%">★★★★★</b></span><blockquote>${esc(r.text)}</blockquote><figcaption>${esc(r.name)}<span>${esc(r.role)}</span></figcaption></figure>`; };

const lines = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean);
const day = d => { const [y, m, n] = String(d || '').split('-').map(Number); return y && m && n ? new Date(y, m - 1, n).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; };
const mins = p => Math.max(1, Math.round(String(p.body || '').split(/\s+/).length / 200)) + ' min read';
const posts = () => shown('posts').sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
const post = (p, i = 0, big) => `<a class="post${big ? ' lead1' : ''}" href="#post-${esc(p.id)}" data-r style="--d:${(i % 3) * .08}s"><div class="frame">${pic((p.photos || [])[0], '')}</div><div><span class="meta">${esc([p.category, big ? day(p.date) : '', mins(p)].filter(Boolean).join(' · '))}</span><h3>${esc(p.title)}</h3><p>${esc(p.excerpt)}</p></div></a>`;
// Blog text: blank line between paragraphs, "## " for a heading, "- " for a list
const rich = t => String(t || '').split(/\n{2,}/).map(b => { let out = '', ul = []; const flush = () => { if (ul.length) out += `<ul>${ul.map(x => `<li>${x}</li>`).join('')}</ul>`; ul = []; }; let para = []; const pf = () => { if (para.length) out += `<p>${para.join('<br>')}</p>`; para = []; };
  for (const l of b.split('\n')) { if (/^## /.test(l)) { pf(); flush(); out += `<h2>${esc(l.slice(3))}</h2>`; } else if (/^- /.test(l)) { pf(); const m = l.slice(2).match(/^([^:]{1,40}):\s(.+)$/); ul.push(m ? `<strong>${esc(m[1])}:</strong> ${esc(m[2])}` : esc(l.slice(2))); } else if (l.trim()) { flush(); para.push(esc(l)); } } pf(); flush(); return out; }).join('');
const callBand = () => { const c = Store.doc('contact'); return `<section class="call"><img src="img/dusk.jpg" alt="Islamabad at dusk, seen from the Margalla Hills" data-drift><div class="wrap"><h2 data-r>Tell us what you want to build.</h2><a class="tel" href="${tel(c.phone)}" data-r>${esc(c.phone)}</a><div class="acts" data-r><a class="btn" href="#contact">Book a call</a><a class="btn glass" href="${esc(waLink(c))}" target="_blank" rel="noopener">WhatsApp us</a></div></div></section>`; };
const head = (t, s, img) => `<header class="head">${pic(img, '')}<div class="wrap"><h1>${esc(t)}</h1><p>${esc(s)}</p></div></header>`;
const steps = t => lines(t).map(l => { const k = l.indexOf(':'); return k < 0 ? ['', l] : [l.slice(0, k), l.slice(k + 1).trim()]; });
const PANES = [['farm-render', 'Homes', 'Residential', '52% 50%'], ['plaza', 'Plazas', 'Commercial', '50% 40%'], ['markaz', 'Mosques', 'Religious', '78% 50%']];

const Pages = {
  home() {
    const co = Store.doc('company'), ps = shown('projects').filter(p => p.featured), rs = shown('reviews'), sv = shown('services'), bl = posts().slice(0, 3);
    const figs = [['years', 'Years in business'], ['clients', 'Happy clients'], ['projects', 'Projects completed'], ['staff', 'Trained staff']].filter(([k]) => co[k]);
    return `<section class="hero"><div class="panes" id="panes">${PANES.map(([im, n, c, pos], i) => `<a href="#projects" class="hpane${i ? '' : ' on'}" data-act="cat" data-c="${c}" data-pane="${i}" style="--i:${i}"><img src="img/${im}.jpg" alt="${n} built by Fine Arc" style="object-position:${pos}"><span>${n}</span></a>`).join('')}</div>
<div class="wrap txt"><h1>${esc(co.headline)}</h1><p class="lead">${esc(co.intro)}</p><div class="acts"><a class="btn" href="#contact">Book a call</a><a class="btn glass" href="#calculator">Estimate your materials</a></div></div>
<dl class="wrap figs">${figs.map(([k, n]) => `<div><dt>${n}</dt><dd data-count>${esc(co[k])}</dd></div>`).join('')}</dl></section>
<section class="band say"><div class="wrap"><p class="words" data-words>${'We build homes, plazas and mosques in and around Islamabad, and we stay with each one from the first drawing to the day you get the keys.'.split(' ').map(w => `<span>${w}</span>`).join(' ')}</p><div class="duo"><div class="frame cutL" data-w>${pic('drawings', 'The team going over building drawings on site')}</div><div class="frame" data-w>${pic('site', 'The team praying together at the start of work on a new site')}</div></div></div></section>
<section class="recent"><div class="wrap headrow"><h2 data-r>Recent projects</h2><div class="arrows"><button data-act="rail" data-n="-1" aria-label="Previous projects">←</button><button data-act="rail" data-n="1" aria-label="Next projects">→</button></div></div><div class="rail" id="rail" tabindex="0" aria-label="Recent projects">${ps.map(card).join('')}</div><div class="wrap" style="margin-top:26px"><a class="more" href="#projects">All projects</a></div></section>
<section class="build"><div class="wrap in2"><div class="steps">${STEPS.map(s => `<div class="step"><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div><div class="stage"><div class="caps" aria-hidden="true">${STEPS.map((s, i) => `<div class="cap"><span>Step ${i + 1} of ${STEPS.length}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>${Building.html()}<div class="meter"><i></i></div></div></div></section>
<section class="tz"><div class="wrap tzg"><div class="tzc"><h2 data-r>How much material will your house need?</h2><p class="lead" data-r>Slide to your plot size. You get a planning estimate for a ground plus one gray structure.</p><div class="fld"><div class="top2"><label for="t-marla">Plot size</label><output id="tout">${Calc.size(Calc.s.marla)}</output></div><input type="range" id="t-marla" min="2" max="40" value="${Calc.s.marla}"></div><div id="tease">${Calc.tease()}</div><a class="btn" href="#calculator">Open the full calculator</a></div><svg id="iso" viewBox="0 0 640 420" role="img" aria-label="Drawing of a house on your plot"></svg></div></section>
<section class="band"><div class="wrap"><div class="headrow"><h2 data-r>What we build</h2><a class="more" href="#services">All services</a></div><div class="bento">${sv.map((s, i) => `<a href="#service-${esc(s.id)}" data-r style="--d:${(i % 4) * .06}s">${pic((s.photos || [])[0], '')}<h3>${esc(s.title)}</h3><p>${esc(s.short)}</p></a>`).join('')}</div></div></section>
${rs.length ? `<section class="band pale"><div class="wrap"><h2 data-r>What clients say</h2><div class="revs">${rs.map(review).join('')}</div></div></section>` : ''}
${bl.length ? `<section class="band"><div class="wrap"><div class="headrow"><h2 data-r>From the blog</h2><a class="more" href="#blog">All articles</a></div><div class="posts">${bl.map((p, i) => post(p, i)).join('')}</div></div></section>` : ''}${callBand()}`;
  },
  about() {
    const co = Store.doc('company');
    return `${head('About Fine Arc', 'Builders, planners and site teams based in PWD, Islamabad.', 'drawings')}
<section class="band"><div class="wrap split"><p class="quote" data-r>“${esc(co.mission)}”</p><div class="frame" data-w style="aspect-ratio:4/3">${pic('site', 'The team praying together at the start of work on a new site')}</div></div></section>
<section class="band pale"><div class="wrap"><h2 data-r>The team</h2><div class="team">${shown('team').map(mate).join('')}</div></div></section>
<section class="band"><div class="wrap"><h2 data-r>What you can count on</h2><ul class="why">${REASONS.map((r, i) => `<li data-r style="--d:${i * .07}s"><b>${r[0]}</b> ${r[1]}</li>`).join('')}</ul></div></section>${callBand()}`;
  },
  picker() {
    const [t, id, why, to, cta] = PICKER[UI.pick] || PICKER[0], s = Store.list('services').find(x => x.id == id) || {};
    return `<div class="plist" role="group" aria-label="Your situation">${PICKER.map((p, i) => `<button data-act="pick" data-i="${i}" aria-pressed="${i == UI.pick}">${p[0]}<span aria-hidden="true">→</span></button>`).join('')}</div><div class="pans" aria-live="polite"><div class="frame">${pic((s.photos || [])[0], '')}</div><div><h3>${esc(s.title)}</h3><p>${why}</p><div class="acts"><a class="btn" href="#${to}">${cta}</a><a class="btn glass" href="#service-${esc(id)}">About this service</a></div></div></div>`;
  },
  services() {
    const sv = shown('services');
    return `${head('Services', 'From a single roof to a multi-storey plaza, under one contractor.', 'bahria')}
<section class="pick"><div class="wrap"><h2 data-r>Where are you starting from?</h2><div class="pgrid" id="picker">${this.picker()}</div></div></section>
<section class="band"><div class="wrap"><h2 data-r style="margin-bottom:40px">Our services</h2><div class="stack">${sv.map((s, i) => `<article class="sheet s${i % 4}" style="--n:${i}"><div class="frame">${pic((s.photos || [])[0], '')}</div><div class="in"><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p><ul>${lines(s.items).slice(0, 6).map(x => `<li>${esc(x)}</li>`).join('')}</ul><a class="btn" href="#service-${esc(s.id)}">See how it works</a></div></article>`).join('')}</div></div></section>
<section class="band pale"><div class="wrap"><h2 data-r>Included in every project</h2><ul class="why">${REASONS.map((r, i) => `<li data-r style="--d:${i * .07}s"><b>${r[0]}</b> ${r[1]}</li>`).join('')}</ul></div></section>
<section class="band"><div class="wrap split top"><h2 data-r>Common questions</h2><div>${FAQ.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>${callBand()}`;
  },
  service(id) {
    const all = shown('services'), i = all.findIndex(s => s.id == id), s = all[i];
    if (!s) return `${head('Service not found', 'It may have been removed or hidden.')}<div class="wrap band"><a class="btn" href="#services">All services</a></div>`;
    const rel = shown('projects').filter(p => p.category == s.category).slice(0, 3), nx = [1, 2, 3].map(k => all[(i + k) % all.length]).filter((x, k, a) => x != s && a.indexOf(x) == k);
    return `${head(s.title, s.short, (s.photos || [])[0])}
<section class="band"><div class="wrap split top"><h2 data-r>What we can do</h2><ul class="ticks">${lines(s.items).map((x, k) => `<li data-r style="--d:${k * .04}s">${esc(x)}</li>`).join('')}</ul></div></section>
<section class="band dark"><div class="wrap"><h2 data-r>How it works</h2><ol class="flow">${steps(s.steps).map(([t, d], k) => `<li data-r style="--d:${k * .12}s"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}</ol></div></section>
${rel.length ? `<section class="band"><div class="wrap"><h2 data-r style="margin-bottom:36px">Work like this</h2><div class="grid ${rel.length == 1 ? 'one' : ''}">${rel.map(card).join('')}</div></div></section>` : ''}
<section class="band pale"><div class="wrap"><h2 data-r style="margin-bottom:30px">Other services</h2><div class="bento three">${nx.map(x => `<a href="#service-${esc(x.id)}" data-r>${pic((x.photos || [])[0], '')}<h3>${esc(x.title)}</h3><p>${esc(x.short)}</p></a>`).join('')}</div></div></section>${callBand()}`;
  },
  projects() {
    const all = shown('projects'), cats = ['All', ...new Set(all.map(p => p.category))]; if (!cats.includes(UI.cat)) UI.cat = 'All';
    const ps = all.filter(p => UI.cat == 'All' || p.category == UI.cat);
    return `${head('Projects', 'Homes, commercial buildings, mosques and waterproofing work across Islamabad.', 'farm-render')}
<section class="band"><div class="wrap"><div class="chips" role="group" aria-label="Filter projects">${cats.map(c => `<button data-act="cat" data-c="${esc(c)}" aria-pressed="${c == UI.cat}">${esc(c)}</button>`).join('')}</div><div class="grid ${ps.length > 3 ? 'wide' : ps.length == 1 ? 'one' : ''}">${ps.map(card).join('') || '<p>No projects here yet.</p>'}</div></div></section>${callBand()}`;
  },
  project(id) {
    const ps = shown('projects'), i = ps.findIndex(p => p.id == id), p = ps[i];
    if (!p) return `${head('Project not found', 'It may have been removed or hidden.')}<div class="wrap band"><a class="btn" href="#projects">All projects</a></div>`;
    const rows = [['Location', p.location], ['Status', [p.status, p.date].filter(Boolean).join(', ')], ...steps(p.specs)], nx = ps[(i + 1) % ps.length];
    return `<header class="head tall">${pic((p.photos || [])[0], p.title)}<div class="wrap"><h1>${esc(p.title)}</h1><p>${esc([p.category, p.location].filter(Boolean).join(' · '))}</p></div></header><section class="band"><div class="wrap"><div class="pinfo"><div><p class="quote">${esc(p.summary)}</p><div class="acts"><a class="btn" href="#contact">Ask about a similar project</a><a class="btn line" href="#projects">All projects</a></div></div><dl class="specs">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>${(p.photos || []).length > 1 ? `<div class="pics">${p.photos.slice(1).map(x => `<div class="frame" data-w>${pic(x, p.title)}</div>`).join('')}</div>` : ''}</div></section>${nx && nx != p ? `<section class="band pale"><div class="wrap split"><h2>Next project</h2>${card(nx)}</div></section>` : ''}`;
  },
  calculator() { return Calc.page(); },
  blog() {
    const all = posts(), cats = ['All', ...new Set(all.map(p => p.category).filter(Boolean))]; if (!cats.includes(UI.bcat)) UI.bcat = 'All';
    const q = UI.bq.trim().toLowerCase(), ps = all.filter(p => (UI.bcat == 'All' || p.category == UI.bcat) && (!q || (p.title + p.excerpt + p.body).toLowerCase().includes(q))), lead = UI.bcat == 'All' && !q;
    return `${head('Blog', 'Practical advice on land, materials and building in Pakistan.', 'dusk')}
<section class="band"><div class="wrap"><div class="bbar"><div class="chips" role="group" aria-label="Filter articles">${cats.map(c => `<button data-act="bcat" data-c="${esc(c)}" aria-pressed="${c == UI.bcat}">${esc(c)}</button>`).join('')}</div><input class="search" id="bq" type="search" placeholder="Search articles" aria-label="Search articles" value="${esc(UI.bq)}"></div>${lead && ps[0] ? post(ps[0], 0, 1) : ''}<div class="posts">${(lead ? ps.slice(1) : ps).map((p, i) => post(p, i)).join('') || (ps.length ? '' : '<p>No articles found.</p>')}</div></div></section>${callBand()}`;
  },
  post(id) {
    const all = posts(), p = all.find(x => x.id == id);
    if (!p) return `${head('Article not found', 'It may have been removed or hidden.')}<div class="wrap band"><a class="btn" href="#blog">All articles</a></div>`;
    const more = all.filter(x => x != p).slice(0, 3);
    return `<div class="read" id="read"></div><header class="head tall">${pic((p.photos || [])[0], '')}<div class="wrap"><h1>${esc(p.title)}</h1><p>${esc([p.category, day(p.date), mins(p)].filter(Boolean).join(' · '))}</p></div></header>
<article class="band"><div class="wrap art"><div class="prose">${rich(p.body)}</div><aside><h3>Planning a build?</h3><p>See how much material your plot needs.</p><a class="btn" href="#calculator">Open the calculator</a></aside></div></article>
${more.length ? `<section class="band pale"><div class="wrap"><h2 style="margin-bottom:32px">More articles</h2><div class="posts">${more.map((x, i) => post(x, i)).join('')}</div></div></section>` : ''}`;
  },
  credits() {
    return `${head('Photo credits', 'Project and team photos belong to Fine Arc Construction. These others are used under free licences.', 'faisal')}<section class="band"><div class="wrap posts">${CREDITS.map(([im, t, who, lic, u]) => `<div><div class="frame" style="aspect-ratio:3/2">${pic(im, t)}</div><h3 style="margin-top:14px">${t}</h3><p>By ${who}, <a href="${u}" target="_blank" rel="noopener">Wikimedia Commons</a>. ${LICENSES[lic] ? `<a href="${LICENSES[lic]}" target="_blank" rel="noopener">${lic}</a>` : lic}, resized and cropped.</p></div>`).join('')}</div></section>`;
  },
  contact() {
    const c = Store.doc('contact');
    return `${head('Contact', 'Tell us about your plot, building or repair and we will call you back.', 'faisal')}
<section class="band"><div class="wrap pinfo"><div>${UI.sent ? `<div class="ok"><h2 style="font-size:28px">Thank you, ${esc(UI.sent)}.</h2><p>Your message is now in the admin portal under Enquiries. This is a prototype, so no email was sent.</p><div class="acts"><button class="btn" data-act="again">Send another</button></div></div>` : `<form class="cform" id="cform" novalidate>
<div class="two"><label class="f">Your name<input id="c-name" name="name" autocomplete="name" value="${esc(UI.cf.name)}"></label><label class="f">Phone number<input id="c-phone" name="phone" type="tel" autocomplete="tel" value="${esc(UI.cf.phone)}"></label></div>
<label class="f">What do you need?<select id="c-service" name="service"><option value="">Choose a service</option>${shown('services').map(s => `<option${UI.cf.service == s.title ? ' selected' : ''}>${esc(s.title)}</option>`).join('')}</select></label>
<label class="f">About the project<textarea id="c-message" name="message">${esc(UI.cf.message)}</textarea></label><p class="err" id="cerr" role="alert"></p><div><button class="btn" type="submit">Send enquiry</button></div></form>`}</div>
<dl class="info"><div><dt>Call</dt><dd><a href="${tel(c.phone)}">${esc(c.phone)}</a></dd></div><div><dt>WhatsApp</dt><dd><a href="${esc(waLink(c))}" target="_blank" rel="noopener">Message us</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div><div><dt>Office</dt><dd>${esc(c.address)}<br><a class="more" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}" target="_blank" rel="noopener">Open in Google Maps</a></dd></div><div><dt>Hours</dt><dd>${esc(c.hours)}</dd></div></dl></div></section>`;
  },
  shell(page, body) {
    const c = Store.doc('contact'), cur = page.startsWith('project') ? 'projects' : page.startsWith('service') ? 'services' : page.startsWith('post') ? 'blog' : page;
    return `<a class="skip" href="#main" data-act="skip">Skip to content</a><header class="top" id="top"><div class="wrap"><a class="logo" href="#home">${logo()}</a><nav aria-label="Main">${NAV.map(([k, n]) => `<a href="#${k}"${k == cur ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav><a class="btn" href="#contact">Book a call</a><button class="burger" data-act="menu" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button></div></header>
<main id="main" tabindex="-1" style="outline:0">${body}</main>
<footer class="site"><div class="wrap cols"><div><div class="logo" style="margin-bottom:18px">${logo()}</div><p style="max-width:32ch">Residential, commercial and industrial construction in Islamabad.</p></div><div><h3>Pages</h3>${NAV.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}</div><div><h3>Services</h3>${shown('services').slice(0, 7).map(s => `<a href="#service-${esc(s.id)}">${esc(s.title)}</a>`).join('')}</div><div><h3>Contact</h3><a href="${tel(c.phone)}">${esc(c.phone)}</a><a href="mailto:${esc(c.email)}">${esc(c.email)}</a><p style="padding:7px 0">${esc(c.address)}</p><div class="soc">${socials(c)}</div></div></div><div class="wrap base"><span>© ${new Date().getFullYear()} Fine Arc Construction Pvt. Limited</span><span><a href="#credits">Photo credits</a> &nbsp; <a href="#admin">Admin portal</a></span></div></footer>
<a class="wa${/^(contact|calculator)$/.test(page) ? ' quiet' : ''}" href="${esc(waLink(c))}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon.wa}</a>`;
  }
};
