(function (D) {
  const MEVSIM = {
    ilkbahar: { ad: 'İlkbahar', gok: '#bfe4f5', yer: '#8ecb6b', isi: 15, soz: 'İlkbaharda ağaçlar çiçek açar, hava ısınmaya başlar. Sık sık yağmur yağar.' },
    yaz: { ad: 'Yaz', gok: '#8fd3f7', yer: '#6fb350', isi: 30, soz: 'Yazın hava sıcaktır. Gökyüzü çoğunlukla açıktır.' },
    sonbahar: { ad: 'Sonbahar', gok: '#d9dfe0', yer: '#b9a552', isi: 14, soz: 'Sonbaharda yapraklar sararır. Hava serinler, rüzgâr ve yağmur artar.' },
    kis: { ad: 'Kış', gok: '#c4d0dc', yer: '#f7fafc', isi: 2, soz: 'Kışın hava soğuktur. Çoğu ağacın yaprağı yoktur. Kar yağabilir.' },
  };
  const HAVA = { gunes: 'Güneşli', yagmur: 'Yağmurlu', ruzgar: 'Rüzgârlı', kar: 'Karlı' };
  const yaprak = D.dagit(90, 23).map(([a, b, c]) => { const r = Math.sqrt(a) * 105, t = b * 6.283; return [300 + Math.cos(t) * r * 1.25, 205 + Math.sin(t) * r * 0.85, c]; });
  D.ekle({
    id: 'mevsim', sinif: 2, ders: 'Hayat Bilgisi', ad: 'Mevsim Penceresi',
    kapak: '<path fill="#8ecb6b" d="M0 0h60v40H0z"/><path fill="#8fd3f7" d="M60 0h60v40H60z"/><path fill="#e3a13c" d="M0 40h60v40H0z"/><path fill="#dbe6ee" d="M60 40h60v40H60z"/><g fill="#fff"><circle cx="24" cy="20" r="6"/><circle cx="36" cy="20" r="6"/><circle cx="30" cy="12" r="6"/><circle cx="30" cy="27" r="6"/></g><circle cx="30" cy="20" r="5" fill="#ffd23f"/><circle cx="90" cy="20" r="11" fill="#ffd23f"/><path d="M30 48q14 12 0 24-14-12 0-24z" fill="#b5441c"/><path d="M90 47v26M79 53l22 14M101 53 79 67" stroke="#3b7fb0" stroke-width="4" stroke-linecap="round"/>',
    soru: 'Yapraklar en çok hangi mevsimde sararıp dökülür?', secenekler: ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'], dogru: 2,
    gorev: 'Mevsimi ve havayı değiştir. Neler oluyor?',
    gozlemler: [['dort', 'Dört mevsimi de gör. Ağaç nasıl değişiyor?'], ['ruzgar', 'Sonbaharda rüzgâr estir.'], ['kar', 'Kar yağdır. Hangi mevsimde oldu?']],
    sonuc: 'Yapraklar en çok sonbaharda sararıp dökülür. Her mevsimde her hava görülmez: kar daha çok kışın, sıcak ve açık hava daha çok yazın olur.',
    konus: ['Bugün hangi mevsimdeyiz? Pencereden bakınca bunu nereden anlıyoruz?', 'Yazın kar yağmasını neden beklemeyiz?', 'Hangi mevsimde ne giyeriz?'],
    gercek: 'Bir hafta boyunca her gün aynı saatte pencereden bakın. Havayı küçük bir resimle takvime çizin. Hafta sonunda en çok hangi hava olmuş, sayın.',
    kazanim: 'HB.2.5.1. Hava olayları ve mevsimler arasındaki ilişkiyi çözümleyebilme.',
    not: 'Sahnedeki sıcaklıklar örnektir. Türkiye’nin her yerinde mevsimler aynı geçmez: kıyılarda kışın kar az görülür, yüksek yerlerde ilkbaharda da kar yağabilir. Yaşadığınız yerle karşılaştırın.',
    kur(m) {
      m.ciz(`<rect id="gok" x="-600" y="-400" width="2200" height="1400"/><g id="gunes"><circle cx="820" cy="105" r="52" fill="#ffd23f"/><g stroke="#ffd23f" stroke-width="9" stroke-linecap="round">${Array.from({ length: 10 }, (_, i) => `<path d="M820 34V18" transform="rotate(${i * 36} 820 105)"/>`).join('')}</g></g>
        <g id="bulut" fill="#8b99a6"><path d="M560 120q-34 0-34-30t36-30q12-38 56-34 38-20 66 14 44-4 46 34 0 46-50 46z"/><path d="M790 150q-28 0-28-26t30-26q10-32 48-28 32-16 56 12 36-4 38 28 0 40-42 40z"/></g>
        <path id="yer" d="M-600 430H0q250-60 520-20t480-20h600v700H-600z"/>
        <g><path d="M640 300h180v140H640z" fill="#f3e2c4"/><path id="cati" d="M620 305 730 215l110 90z"/><path d="M705 360h50v80h-50z" fill="#8a5a35"/><path d="M655 330h36v36h-36zM772 330h36v36h-36z" fill="#bfe4f5" stroke="#8a5a35" stroke-width="5"/></g>
        <path d="M282 450q12-90 4-170l-46-62M300 330l58-78M286 290l8-110M292 450h34q-14-90-8-170" fill="none" stroke="#7a5233" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <g id="yapraklar"></g><g id="yerdeki"></g>
        <g transform="translate(500 372)"><path id="semsiye" d="M-62-78Q0-150 62-78zM0-78V10" fill="#c92a2e" stroke="#10324a" stroke-width="4"/><path d="M-10 66v36M10 66v36" stroke="#35506b" stroke-width="13" stroke-linecap="round"/><path id="ust" d="M-24 10h48l8 62h-64z"/><path id="kol" d="M-24 18-42 52M24 18 42 52" stroke-width="13" stroke-linecap="round"/><circle cy="-18" r="27" fill="#f0c39a"/><path d="M-27-20q2-30 27-28t27 28q-26-14-54 0z" fill="#4a2f1f"/><path id="sapka" d=""/><path id="atki" d="M-22 6h44v12h-44z" fill="#ffd23f"/><circle cx="-9" cy="-16" r="3.2"/><circle cx="9" cy="-16" r="3.2"/><path d="M-9-5q9 8 18 0" fill="none" stroke="#10324a" stroke-width="3" stroke-linecap="round"/></g>
        <g id="yagan"></g>
        <g transform="translate(930 330)"><rect x="-46" y="-30" width="92" height="222" rx="16" fill="#fff"/><rect x="-7" y="-14" width="14" height="140" rx="7" fill="#dfe6ea"/><rect id="civa" x="-5" width="10" fill="#c92a2e"/><circle cy="132" r="15" fill="#c92a2e"/><text id="isi" y="178" font-size="25" font-weight="700" text-anchor="middle"></text></g>`, 'Mevsimlere göre değişen bir bahçe');
      const k = m.kumanda(D.grup('Mevsim', 'mevsim', Object.entries(MEVSIM).map(([a, b]) => [a, b.ad]), 'ilkbahar') + D.grup('Hava', 'hava', Object.entries(HAVA), 'gunes'));
      const gezilen = new Set(), tane = D.dagit(90, 5).map(([a, b, c]) => ({ x: a * 1000, y: b * 560, c }));
      let mevsim = 'ilkbahar', hava = 'gunes', isi = 15;
      const goster = (id, x) => { m.sec(id).style.display = x ? '' : 'none'; };
      function ciz() {
        const s = MEVSIM[mevsim], acik = hava === 'gunes';
        m.sec('#gok').setAttribute('fill', acik ? s.gok : '#b4c0c9');
        m.sec('#yer').setAttribute('fill', s.yer); m.sec('#cati').setAttribute('fill', mevsim === 'kis' ? '#f7fafc' : '#b5441c');
        goster('#gunes', acik); goster('#bulut', !acik); goster('#semsiye', hava === 'yagmur');
        const renk = { ilkbahar: ['#79c05a', '#9ad27a', '#ffc4d8'], yaz: ['#2f8a3e', '#419c4b', '#2f8a3e'], sonbahar: ['#e08a1e', '#c9541a', '#eab73a'], kis: [] }[mevsim];
        m.sec('#yapraklar').innerHTML = mevsim === 'kis' ? '' : yaprak.map(([x, y, c], i) => `<circle data-y="${i}" cx="${x}" cy="${y}" r="${mevsim === 'sonbahar' ? 12 : 20}" fill="${renk[i % 3]}" ${mevsim === 'sonbahar' && c > 0.72 ? 'opacity="0"' : ''}/>`).join('') + (mevsim === 'yaz' ? yaprak.slice(0, 11).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#d0312d"/>`).join('') : '');
        m.sec('#yerdeki').innerHTML = mevsim === 'sonbahar' ? yaprak.slice(0, 26).map(([x, , c], i) => `<ellipse cx="${150 + (x - 160) * 1.1}" cy="${440 + c * 55}" rx="11" ry="6" fill="${renk[i % 3]}"/>`).join('') : '';
        const soguk = mevsim === 'kis', giysi = { ilkbahar: '#3b8fd6', yaz: '#ffb02e', sonbahar: '#7a4fbf', kis: '#c92a2e' }[mevsim];
        m.sec('#ust').setAttribute('fill', giysi); m.sec('#kol').setAttribute('stroke', mevsim === 'yaz' ? '#f0c39a' : giysi);
        goster('#atki', soguk);
        const sapka = m.sec('#sapka');
        sapka.setAttribute('d', soguk ? 'M-29-22q0-34 29-34t29 34z' : mevsim === 'yaz' ? 'M-44-28h88l-20-6q-4-22-24-22t-24 22z' : ''); sapka.setAttribute('fill', soguk ? '#14659a' : '#f3d37a');
        m.sec('#yagan').innerHTML = hava === 'yagmur' ? tane.map(() => '<path d="M0 0l-5 20" stroke="#2f6fc4" stroke-width="3.5" stroke-linecap="round"/>').join('')
          : hava === 'kar' ? tane.map(t => `<circle r="${4 + t.c * 5}" fill="#fff"/>`).join('')
            : hava === 'ruzgar' ? tane.slice(0, 30).map((t, i) => (mevsim === 'sonbahar' && i < 24 ? `<ellipse rx="11" ry="6" fill="${renk[i % 3]}"/>` : '<path d="M0 0h70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>')).join('') : '';
      }
      function mevsimSec(x) {
        mevsim = x; hava = 'gunes'; gezilen.add(x);
        D.grupSec(k, 'mevsim', x); D.grupSec(k, 'hava', hava);
        ciz(); m.soyle(MEVSIM[x].soz);
        if (gezilen.size === 4) m.gor('dort');
      }
      k.addEventListener('click', e => {
        const v = e.target.closest('button')?.dataset;
        if (v?.mevsim) mevsimSec(v.mevsim);
        else if (v?.hava) {
          if (v.hava === 'kar' && mevsim !== 'kis') { m.soyle(mevsim === 'yaz' ? 'Yazın hava kar için çok sıcak. Kar yağmasını beklemeyiz.' : `${MEVSIM[mevsim].ad} mevsiminde kar ancak bazı soğuk yerlerde yağar. Başka mevsimi dene.`); return; }
          hava = v.hava; D.grupSec(k, 'hava', hava); ciz();
          if (hava === 'kar') m.gor('kar');
          if (hava === 'ruzgar' && mevsim === 'sonbahar') m.gor('ruzgar');
          m.soyle(hava === 'kar' ? 'Kış geldi, kar yağıyor! Sıkı giyinelim.' : hava === 'ruzgar' ? (mevsim === 'sonbahar' ? 'Rüzgâr esti, sararan yapraklar dökülüyor.' : 'Rüzgâr esiyor.') : hava === 'yagmur' ? (mevsim === 'yaz' ? 'Yazın yağmur çoğu yerde az yağar.' : 'Yağmur yağıyor, şemsiyeni aç.') : MEVSIM[mevsim].soz);
        }
      });
      m.dongu(dt => {
        isi += (MEVSIM[mevsim].isi - isi) * Math.min(1, dt * 4);
        const h = 20 + isi * 3.3, c = m.sec('#civa');
        c.setAttribute('y', 126 - h); c.setAttribute('height', h); m.sec('#isi').textContent = `${Math.round(isi)} °C`;
        const hiz = { yagmur: [-60, 520], kar: [18, 85], ruzgar: [330, 40] }[hava];
        if (!hiz) return;
        [...m.sec('#yagan').children].forEach((el, i) => {
          const t = tane[i];
          t.x = (t.x + hiz[0] * dt * (0.7 + t.c * 0.6) + 1000) % 1000; t.y = (t.y + hiz[1] * dt * (0.7 + t.c * 0.6)) % 560;
          el.setAttribute('transform', `translate(${t.x} ${t.y}) ${hava === 'ruzgar' ? `rotate(${el.tagName === 'ellipse' ? t.x : 0})` : ''}`);
        });
      });
      mevsimSec('ilkbahar');
    },
  });
})(globalThis.Deney);
