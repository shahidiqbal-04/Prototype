// One place for reading and saving content. Uses the page's shared database when it has one, otherwise this browser only.
const Store = {
  over: { site: {}, projects: {}, team: {}, reviews: {}, services: {}, posts: {}, enquiries: {} },   // saved changes, by collection and id
  mode: 'wait', onchange: null, db: null, ready: null,
  doc(name) { return { ...BASE[name], ...(this.over.site[name] || {}) }; },
  list(kind) {
    const m = new Map();
    (BASE[kind] || []).forEach((x, i) => m.set(x.id, { order: (i + 1) * 10, ...x }));
    for (const [id, x] of Object.entries(this.over[kind])) m.set(id, { ...x, id });
    return [...m.values()].filter(x => !x.deleted).sort((a, b) => (a.order || 0) - (b.order || 0));
  },
  raw(coll, id) { return this.over[coll][id] || null; },
  async connect() {
    const LK = 'finearc-prototype-v1';
    this.local = () => { try { localStorage.setItem(LK, JSON.stringify(this.over)); } catch (e) { /* storage unavailable: changes last until reload */ } };
    const db = window.claude?.use ? await window.claude.use('db').catch(() => null) : null;
    if (!db) {
      this.mode = 'local';
      try { const s = JSON.parse(localStorage.getItem(LK) || 'null'); if (s) { for (const k in this.over) this.over[k] = s[k] || {}; this.onchange?.(); } } catch (e) { /* start fresh */ }
      return;
    }
    this.db = db; this.mode = 'db';
    for (const coll of Object.keys(this.over)) {
      db.collection(coll).onSnapshot(s => {
        const next = {}; s.docs.forEach(d => { next[d.id] = JSON.parse(JSON.stringify(d.data())); });
        if (JSON.stringify(next) !== JSON.stringify(this.over[coll])) { this.over[coll] = next; this.onchange?.(coll); }
      }, () => { /* no permission for this collection (enquiries, for visitors) */ });
    }
  },
  async save(coll, id, value) {   // value null removes the saved change
    const wait = new Promise((_, no) => setTimeout(() => no(new Error('Storage is not responding. Please try again.')), 12000));
    await Promise.race([this.ready, wait]);
    if (this.mode === 'db') {
      const ref = this.db.doc(coll + '/' + id);
      await Promise.race([value ? ref.set(value) : ref.delete(), wait]);
    }
    if (value) this.over[coll] = { ...this.over[coll], [id]: value }; else { const o = { ...this.over[coll] }; delete o[id]; this.over[coll] = o; }
    if (this.mode === 'local') this.local();
  },
  async photo(file) {
    if (!/^image\//.test(file.type)) throw new Error('Please choose an image file.');
    const bmp = await createImageBitmap(file).catch(() => { throw new Error('That image could not be read. Try a JPG or PNG.'); });
    const local = (await Promise.race([this.ready, new Promise(r => setTimeout(r, 8000))]), this.mode !== 'db');
    const k = Math.min(1, (local ? 900 : 1600) / Math.max(bmp.width, bmp.height)), c = document.createElement('canvas');
    c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
    if (local) return c.toDataURL('image/jpeg', .75);
    const assets = await window.claude.use('assets');
    if (!assets) throw new Error('Only people who can edit this page can upload photos.');
    const r = await assets.upload(await new Promise(ok => c.toBlob(ok, 'image/jpeg', .84)));
    return 'asset:' + r.id;
  }
};
const src = p => !p ? '' : p.startsWith('asset:') ? '/_blob/' + encodeURIComponent(p.slice(6)) : p.startsWith('data:image/') ? p : 'img/' + encodeURIComponent(p) + '.jpg';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
