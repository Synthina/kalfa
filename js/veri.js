/* Veri okuyucu: veri/*.js dosyalarındaki düz metni sayfalara çevirir. */
var SAYFA = [], TERIM = [], SSS = [], TABLO = [], KITAP = [], KOLAY = {};
const KATEGORI = {
  temel: ['Temel bilgi', 'Her tekniğin arkasındaki bilim. Önce burayı oku; diğer sayfalar buraya bağlanır.', '#f7d774'],
  bicak: ['Bıçak ve kasaplık', 'Kesim, bileme, parçalama ve verim.', '#c9d5d8'],
  isi: ['Isı teknikleri', 'Soteden wok’a, poşeden ağır pişirmeye.', '#f5ab86'],
  sos: ['Fond ve sos', 'Gövde, bağlama, emülsiyon ve bitiriş.', '#eec59a'],
  hamur: ['Hamur ve pastane', 'Gluten, maya, krema, şeker, çikolata.', '#f2dfb4'],
  ferment: ['Fermentasyon ve koruma', 'Tuz, asit, zaman ve canlı kültürler.', '#cfdb98'],
  modern: ['Modern teknikler', 'Sabit ısı, jel, köpük, vakum.', '#bcd2e8'],
  usta: ['Ustalık yolu', 'Hız, damak, tabaklama, menü, meslek.', '#ecbccb'],
  kolay: ['Kolay yollar', 'Aynı sonuca daha az emekle: kısa yollar, püf noktaları, akıllı alışkanlıklar.', '#d9cdf2'],
  mutfak: ['Dünya mutfakları', 'Her mutfağın dilbilgisi ve seviye basamakları.', '#f7d774']
};
const SEVIYE = ['', 'Temel', 'Orta', 'İleri', 'Usta'];
const parcala = (s, k) => { const i = s.indexOf(k); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + k.length).trim()]; };
function V(kat, metin) {
  metin.split(/\n(?=# )/).forEach(b => {
    const st = b.trim().split('\n').filter(Boolean); if (!st.length || st[0][0] !== '#') return;
    const [id, ad, tk, sv, ciz, ara, yeni] = st[0].slice(2).split('|').map(x => x.trim());
    const s = {id, ad, kat, takma: tk.split(',').map(x => x.trim()).filter(Boolean), sv: +sv, ciz, ara, yeni: yeni || '', oz: '', p: [], neden: [], olcu: [], isaret: [], hata: [], usta: [], dene: [], bolum: [], basamak: [], kolay: []};
    st.slice(1).forEach(l => { const m = l[0], t = l.slice(2).trim(), ikili = () => parcala(t, '::');
      if (m === '>') s.oz = t; else if (m === '~') s.neden.push(t); else if (m === '=') s.olcu.push(ikili()); else if (m === '+') s.isaret.push(t);
      else if (m === '-') s.hata.push(ikili()); else if (m === '!') s.usta.push(t); else if (m === '?') s.dene.push(t); else if (m === '@') s.bolum.push(ikili()); else if (m === '%') s.basamak.push(ikili()); else if (m === '*') s.kolay.push(ikili()); else s.p.push(l.trim()); });
    SAYFA.push(s);
  });
}
function SOZLUK(m) { m.trim().split('\n').forEach(l => { const [ad, tk, t] = l.split('|').map(x => x.trim()); TERIM.push({ad, takma: tk.split(',').map(x => x.trim()).filter(Boolean), oz: t}); }); }
function KOLAYLAR(m) { m.trim().split('\n').forEach(l => { const [id, t] = parcala(l, '|'); (KOLAY[id] ||= []).push(parcala(t, '::')); }); }
function SORU(m) { let s; m.trim().split('\n').forEach(l => { if (l.startsWith('S:')) s = l.slice(2).trim(); else SSS.push({s, c: l.slice(2).trim()}); }); }
