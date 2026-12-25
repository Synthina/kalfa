/* Kişisel kayıtlar. Her kayıt: {id, t, ...}
   t: 'not' (defter), 'durum' (hangi teknik okundu/denendi), 'kitaplar' (kitap durumları)
   Yerelde tarayıcı belleği; claude.ai üzerinde kişiye özel veritabanı. */
const LS = {al(k, y) { try { const v = localStorage.getItem('kalfa-' + k); return v ? JSON.parse(v) : y; } catch { return y; } }, koy(k, v) { try { localStorage.setItem('kalfa-' + k, JSON.stringify(v)); } catch {} }};
const Depo = {
  kayit: LS.al('kayit', {}), bekleyen: new Set(LS.al('bekleyen', [])), db: null, yol: '', dinle: [], hazir: false,
  duyur() { LS.koy('kayit', this.kayit); LS.koy('bekleyen', [...this.bekleyen]); this.dinle.forEach(f => f()); },
  al(id, y) { return this.kayit[id] || y; },
  notlar() { return Object.values(this.kayit).filter(k => k.t === 'not').sort((a, b) => b.zaman - a.zaman); },
  koy(k) { this.kayit[k.id] = k; this.bekleyen.add(k.id); this.duyur(); return this.yolla(k.id); },
  sil(id) { delete this.kayit[id]; this.bekleyen.delete(id); this.duyur(); if (this.db) this.db.doc(this.yol + '/' + id).delete().catch(() => bildir('Silme buluta ulaşmadı')); },
  sira: {},
  yolla(id) {
    if (!this.db || !this.hazir) return;
    return this.sira[id] = (this.sira[id] || Promise.resolve()).then(async () => {
      const k = this.kayit[id]; if (!k) return;
      try { await this.db.doc(this.yol + '/' + id).set(JSON.parse(JSON.stringify(k))); if (this.kayit[id] === k) { this.bekleyen.delete(id); LS.koy('bekleyen', [...this.bekleyen]); } }
      catch { bildir('Buluta yazılamadı, kayıt bu cihazda duruyor'); }
    });
  },
  async baglan() {
    if (!window.claude?.use) return;
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]).catch(() => []);
    const kim = db && user && await user.id(); if (!kim) return;
    this.db = db; this.yol = 'data/users/' + kim;
    db.collection(this.yol).onSnapshot(s => {
      if (s.metadata?.fromCache && !this.hazir) return;
      const yeni = {}; s.docs.forEach(d => { const v = d.data(); if (v?.id) yeni[v.id] = v; });
      this.bekleyen.forEach(id => { const y = this.kayit[id]; if (!y) return; yeni[id] = y.m && yeni[id]?.m ? {...yeni[id], ...y, m: {...yeni[id].m, ...y.m}} : y; });
      this.kayit = yeni; const ilk = !this.hazir; this.hazir = true; this.duyur();
      if (ilk) this.bekleyen.forEach(id => this.yolla(id));
    }, () => bildir('Bulut bağlantısı koptu, kayıtlar bu cihazda tutuluyor'));
  }
};
