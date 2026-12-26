// Material calculator: turns a plot into covered area, then into gray structure quantities.
const MATS = [   // key, name, unit, size of one block in the picture, label for that block, price unit
  ['bricks', 'Bricks', '', 5000, '5,000 bricks', 'per 1,000', 1000], ['cement', 'Cement', 'bags', 100, '100 bags', 'per bag', 1],
  ['steel', 'Steel', 'kg', 1000, '1 tonne', 'per kg', 1], ['sand', 'Sand', 'cu ft', 500, '500 cu ft', 'per cu ft', 1], ['crush', 'Crush', 'cu ft', 500, '500 cu ft', 'per cu ft', 1]
];
const fmt = n => Math.round(n).toLocaleString('en-US');
const near = n => { const p = n >= 1e4 ? 1000 : n >= 1000 ? 100 : 10; return fmt(Math.round(n / p) * p); };
const Calc = {
  s: { marla: 5, sq: 225, floors: 2, cover: 0, area: '', prices: {} }, shown: null, raf: 0,
  autoCover: m => m < 5 ? 80 : m < 10 ? 75 : m < 20 ? 70 : m < 40 ? 65 : 55,
  size: m => m >= 20 && m % 20 == 0 ? `${m / 20} Kanal` : m > 20 ? `${Math.floor(m / 20)} Kanal ${+(m % 20).toFixed(1)} Marla` : `${m} Marla`,
  cur() { return UI.page == 'home' ? { ...this.s, sq: 225, floors: 2, cover: 0, area: '' } : this.s; },   // the home page teaser is always ground plus one
  compute(s = this.cur()) {
    const R = Store.doc('calc'), n = k => parseFloat(R[k]) || 0, plot = s.marla * s.sq, cover = s.cover || this.autoCover(s.marla);
    const own = parseFloat(String(s.area).replace(/,/g, '')) || 0, area = own || plot * cover / 100 * s.floors;
    const f = Math.max(.8, Math.min(1, 1 - .2 * (area - 1700) / 4300));   // larger rooms need a little less wall per square foot
    const q = {}; let cost = 0, priced = 0;
    for (const [k, , , , , , per] of MATS) { const v = area * n(k) * f; q[k] = v >= 1e4 ? Math.round(v / 500) * 500 : v >= 1000 ? Math.round(v / 50) * 50 : Math.round(v / 5) * 5; const p = parseFloat(s.prices[k] ?? R['p_' + k]) || 0; if (p) { cost += q[k] / per * p; priced++; } }
    return { plot, cover, area, own: !!own, q, cost, priced, range: n('range') || 15, floors: s.floors, marla: s.marla };
  },
  summary() { const r = this.compute(), s = this.s; return `Plot: ${this.size(s.marla)} (${fmt(r.plot)} sq ft), ${s.floors} floor${s.floors > 1 ? 's' : ''}\nCovered area: ${fmt(r.area)} sq ft\nEstimate: ${MATS.map(([k, n, u]) => `${n} ${fmt(r.q[k])}${u ? ' ' + u : ''}`).join(', ')}`; },
  blocks(k, v, per) { const n = v / per, N = Math.min(90, Math.ceil(n)); return Array.from({ length: N }, (_, i) => `<i class="m-${k}"${i == N - 1 && n < 90 && n % 1 ? ` style="--p:${Math.max(.12, n % 1).toFixed(2)}"` : ''}></i>`).join(''); },
  controls() {
    const s = this.s, r = this.compute();
    const seg = (name, cur, opts) => `<div class="seg" role="group" aria-label="${name}">${opts.map(([v, l]) => `<button data-act="calc" data-k="${name}" data-v="${v}" aria-pressed="${v == cur}">${l}</button>`).join('')}</div>`;
    return `<div class="fld"><div class="top2"><label for="k-marla">Plot size</label><output>${this.size(s.marla)}</output></div><input type="range" id="k-marla" min="2" max="40" step="1" value="${s.marla}">${seg('marla', s.marla, [[3, '3 M'], [5, '5 M'], [7, '7 M'], [10, '10 M'], [20, '1 Kanal'], [40, '2 Kanal']])}</div>
<div class="fld"><strong>Floors</strong>${seg('floors', s.floors, [[1, 'Ground'], [2, 'Ground + 1'], [3, 'Ground + 2']])}</div>
<div class="fld"><strong>Size of one Marla</strong>${seg('sq', s.sq, [[225, '225 sq ft'], [250, '250'], [272.25, '272.25']])}<small>Many modern societies use 225. Check your plot papers.</small></div>
<div class="fld"><div class="top2"><label for="k-cover">Plot covered on each floor</label><output>${r.cover}%</output></div><input type="range" id="k-cover" min="40" max="90" step="5" value="${r.cover}"><small>Your society sets the limit. We start from a typical figure for this size.</small></div>
<div class="fld"><label for="k-area">Covered area from your drawings, if you have it</label><input id="k-area" inputmode="numeric" placeholder="Such as 2,400 sq ft" value="${esc(s.area)}"></div>`;
  },
  results() {
    const r = this.compute(), s = this.s, lo = 1 - r.range / 100, hi = 1 + r.range / 100, R = Store.doc('calc');
    return `<p class="big"><b>${fmt(r.area)}</b> sq ft covered area${r.own ? ', from your drawings' : ` on a ${fmt(r.plot)} sq ft plot`}</p>
<div class="mats">${MATS.map(([k, n, u, per, lab]) => `<div class="mat"><div class="mt"><h3>${n}</h3><p><b>${k == 'steel' && r.q[k] >= 1000 ? (r.q[k] / 1000).toFixed(1) : fmt(r.q[k])}</b> ${k == 'steel' && r.q[k] >= 1000 ? 'tonnes' : u}</p><small>${near(r.q[k] * lo)} to ${near(r.q[k] * hi)}${u ? ' ' + u : ''}</small></div><div class="blk" aria-hidden="true">${this.blocks(k, r.q[k], per)}</div><small class="key"><i class="m-${k}"></i> ${lab}</small></div>`).join('')}</div>`;
  },
  costs() {
    const R = Store.doc('calc');
    return `<details class="cost"${UI.costOpen ? ' open' : ''} id="costd"><summary>Add today’s rates to see the cost</summary><div class="rates">${MATS.map(([k, n, , , , per]) => `<label class="f">${n}, Rs ${per}<input id="r-${k}" data-rate="${k}" inputmode="decimal" value="${esc(this.s.prices[k] ?? R['p_' + k])}"></label>`).join('')}</div><p class="sum" id="ksum">${this.costLine()}</p></details>`;
  },
  costLine() { const r = this.compute(); return r.priced ? `Material cost: about <b>Rs ${fmt(Math.round(r.cost / 1000) * 1000)}</b>${r.priced < 5 ? `, from ${r.priced} of 5 rates` : ''}` : 'Enter the rates from your local supplier. Labour and finishing are not included.'; },
  // isometric drawing of the plot and house, eased towards the current numbers
  draw() {
    const svg = $('#iso'); if (!svg) return;
    const r = this.compute(), t = { a: r.plot, c: r.own ? Math.min(90, r.area / r.floors / r.plot * 100) : r.cover, f: r.floors };
    if (!this.shown || calm) this.shown = { ...t, f: calm ? t.f : 0 };
    cancelAnimationFrame(this.raf);
    const step = () => { let go = false; for (const k in t) { const d = t[k] - this.shown[k]; if (Math.abs(d) > Math.abs(t[k]) * .003 + .002) { this.shown[k] += d * .14; go = true; } else this.shown[k] = t[k]; } svg.innerHTML = this.iso(this.shown); if (go && svg.isConnected) this.raf = requestAnimationFrame(step); };
    step();
  },
  iso({ a, c, f }) {
    const W = Math.sqrt(a / 1.8), D = W * 1.8, g = W * .34, k = 600 / .866 / (W + D + 3.4 * g) * Math.pow(a / 9000, .11), cx = 320 - (W - D - .6 * g) * .433 * k, cy = 210 + 24 - (W + D + .6 * g) * .25 * k;
    const P = (x, y, z = 0) => `${(cx + (x - y) * .866 * k).toFixed(1)},${(cy + (x + y) * .5 * k - z * k).toFixed(1)}`;
    const poly = (pts, fill, extra = '') => `<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
    const box = (x, y, w, d, z, h, top, left, right) => poly([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], left) + poly([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)], right) + poly([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)], top);
    const cov = Math.max(.2, c / 100), hw = W * Math.min(.97, .72 + cov * .3), hd = Math.min(D * .97, W * D * cov / hw), hx = (W - hw) / 2, hy = (D - hd) * .35, H = 11;
    let o = poly([P(-g, -g * .4), P(W + g, -g * .4), P(W + g, D + g), P(-g, D + g)], '#dfe9f9') + poly([P(-g, D + g * .36), P(W + g, D + g * .36), P(W + g, D + g * .84), P(-g, D + g * .84)], '#c5d5ee');
    o += poly([P(0, 0), P(W, 0), P(W, D), P(0, D)], '#7fa3e4', 'fill-opacity=".55" stroke="var(--brand)" stroke-width="1.5"');
    o += poly([P(hx + hw * .55, hy + hd), P(hx + hw * .9, hy + hd), P(hx + hw * .9, D + g * .36), P(hx + hw * .55, D + g * .36)], '#ffffff');
    const full = Math.floor(f + .001), part = f - full;
    for (let i = 0; i < Math.ceil(f - .001); i++) {
      const h = H * (i < full ? 1 : part), z = i * H, dark = i % 2;
      o += box(hx, hy, hw, hd, z, h, '#ffffff', dark ? '#e3ebf8' : '#f2f6fd', dark ? '#a9bee2' : '#bfd0ec');
      if (h > H * .9) {
        const nx = Math.max(2, Math.round(hw / 13)), ny = Math.max(2, Math.round(hd / 15));
        for (let j = 0; j < nx; j++) { const x0 = hx + hw * (j + .2) / nx, x1 = hx + hw * (j + .8) / nx, door = i == 0 && j == nx - 1; o += poly([P(x0, hy + hd, z + (door ? 0 : 3.4)), P(x1, hy + hd, z + (door ? 0 : 3.4)), P(x1, hy + hd, z + 8.6), P(x0, hy + hd, z + 8.6)], door ? 'var(--brand)' : '#ffdf94'); }
        for (let j = 0; j < ny; j++) { const y0 = hy + hd * (j + .25) / ny, y1 = hy + hd * (j + .75) / ny; o += poly([P(hx + hw, y0, z + 3.4), P(hx + hw, y1, z + 3.4), P(hx + hw, y1, z + 8.6), P(hx + hw, y0, z + 8.6)], '#3a5698'); }
      }
      o += box(hx - .8, hy - .8, hw + 1.6, hd + 1.6, z + h, 1.1, '#fff', '#d3dff2', '#97aed8');
    }
    const top = f * (H + .15) + 1; if (f > .9) o += box(hx + hw * .1, hy + hd * .08, hw * .32, hd * .16, top, 7, '#fff', '#e3ebf8', '#a9bee2');
    return o;
  },
  page() {
    return `<header class="head slim">${pic('kiln', '')}<div class="wrap"><h1>Material calculator</h1><p>Enter your plot size and see the bricks, cement, steel, sand and crush for a gray structure.</p></div></header>
<section class="calc"><div class="wrap cgrid"><div class="cin" id="kin">${this.controls()}</div><div class="cout"><svg id="iso" viewBox="0 0 640 420" role="img" aria-label="Drawing of your plot with the house on it"></svg><div id="kout" aria-live="polite">${this.results()}</div>${this.costs()}<div class="acts"><button class="btn" data-act="estimate">Send this estimate to Fine Arc</button><a class="btn glass" id="kwa" target="_blank" rel="noopener" href="${this.wa()}">Send on WhatsApp</a><button class="btn glass" data-act="copyest">Copy</button></div></div></div></section>
<section class="band"><div class="wrap split top"><h2 data-r>How to use these numbers</h2><div class="prose" data-r><p>This is a planning estimate for a brick house with a concrete frame. Your real quantities come from the structural drawings.</p><ul><li>It covers the gray structure: foundations, walls, slabs and plaster.</li><li>It does not include a basement, boundary wall, finishing or labour.</li><li>The range allows for soil, design and wastage.</li><li>Larger houses need a little less per square foot, because the rooms are bigger.</li></ul><p><a class="more" href="#post-materials-5-marla">Read how the figures work</a></p></div></div></section>${callBand()}`;
  },
  wa() { const c = Store.doc('contact'); return esc(waLink(c) + '?text=' + encodeURIComponent('Hello Fine Arc, here is my estimate.\n' + this.summary())); },
  update(all) {
    if (all && $('#kin')) { const f = document.activeElement?.id; $('#kin').innerHTML = this.controls(); if (f) document.getElementById(f)?.focus({ preventScroll: true }); }
    if ($('#kout')) { $('#kout').innerHTML = this.results(); $('#ksum').innerHTML = this.costLine(); $('#kwa').href = this.wa().replace(/&amp;/g, '&'); }
    if ($('#tease')) $('#tease').innerHTML = this.tease(); this.draw();
  },
  tease() { const r = this.compute(); return `<div class="tnum">${MATS.map(([k, n, u]) => `<div><b>${fmt(r.q[k])}</b><span>${n}${u ? ', ' + u : ''}</span></div>`).join('')}</div>`; }
};
