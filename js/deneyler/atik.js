(function (D) {
  const KUTU = { kagit: ['Kâğıt', '#2f6fc4'], plastik: ['Plastik', '#d99a00'], cam: ['Cam', '#2b8a4b'], metal: ['Metal', '#6d7780'], pil: ['Pil', '#c92a2e'], cop: ['Çöp', '#33383d'] };
  // [ad, kutu, ipucu, çizim]: çizimler 0,0 merkezli, yaklaşık 90x90
  const ATIK = [
    ['Gazete', 'kagit', 'Gazete kâğıttan yapılır.', '<path d="M-38-28h70v56h-70z" fill="#f4f2ec" stroke="#7a7f85" stroke-width="3"/><path d="M-30-17h54M-30 2h24M-30 11h24M-30 20h24" stroke="#7a7f85" stroke-width="4"/><path d="M0-2h24v22H0z" fill="#a9b3bb"/>'],
    ['Su şişesi', 'plastik', 'Su şişesi plastikten yapılmış.', '<path d="M-8-44H8v12q12 6 12 18v52q0 6-6 6h-28q-6 0-6-6v-52q0-12 12-18z" fill="#bfe3f5" stroke="#4d8fb0" stroke-width="3"/><path d="M-10-46h20v10h-20z" fill="#2f6fc4"/><path d="M-20-2h40v18h-40z" fill="#fff"/>'],
    ['Kavanoz', 'cam', 'Kavanoz camdan yapılmış.', '<path d="M-24-24h48q6 4 6 12v44q0 8-8 8h-44q-8 0-8-8v-44q0-8 6-12z" fill="#dcefe9" stroke="#5f9a89" stroke-width="3"/><path d="M-26-38h52v14h-52z" fill="#c9793b"/><path d="M-18-8v34" stroke="#fff" stroke-width="6" stroke-linecap="round"/>'],
    ['Konserve kutusu', 'metal', 'Konserve kutusu metalden yapılmış.', '<path d="M-28-30v60q28 14 56 0v-60z" fill="#b9c2c9" stroke="#6d7780" stroke-width="3"/><ellipse cy="-30" rx="28" ry="9" fill="#e2e7ea" stroke="#6d7780" stroke-width="3"/><path d="M-28-12q28 14 56 0v28q-28 14-56 0z" fill="#d9534f"/><circle cy="10" r="9" fill="#ffd23f"/>'],
    ['Pil', 'pil', 'Pilin içinde zararlı maddeler var. Onun ayrı kutusu olmalı.', '<path d="M-7-44H7v8H-7z" fill="#9aa4ab"/><path d="M-18-36h36v76h-36z" fill="#2b2f33"/><path d="M-18-36h36v24h-36z" fill="#d98e32"/><path d="M-6-24H6M0-30v12M-6 26H6" stroke="#fff" stroke-width="4"/>'],
    ['Kirli peçete', 'cop', 'Kirli peçete geri dönüştürülemez.', '<path d="M-36 12q-8-24 12-28 8-22 28-12 26-6 28 16 14 18-6 32-30 14-62-8z" fill="#fbfbf8" stroke="#a7a99f" stroke-width="3"/><path d="M-12-2q10 10 22-2M6 14q10 4 16-6" fill="none" stroke="#c0733d" stroke-width="7" stroke-linecap="round"/>'],
    ['Karton kutu', 'kagit', 'Karton da bir çeşit kâğıttır.', '<path d="M-36-14 0-28l36 14v36L0 38l-36-16z" fill="#c99a62" stroke="#8a6236" stroke-width="3" stroke-linejoin="round"/><path d="M-36-14 0 0l36-14M0 0v38" fill="none" stroke="#8a6236" stroke-width="3"/>'],
    ['Yoğurt kabı', 'plastik', 'Yoğurt kabı plastikten yapılmış.', '<path d="M-34-26h68l-8 58h-52z" fill="#fff" stroke="#8aa0ad" stroke-width="3"/><path d="M-38-34h76v10h-76z" fill="#3b8fd6"/><path d="M-20-6h40v20h-40z" fill="#cfe5f6"/>'],
    ['Cam şişe', 'cam', 'Bu şişe camdan yapılmış.', '<path d="M-7-46H7v24q13 8 13 22v36q0 6-6 6h-28q-6 0-6-6V0q0-14 13-22z" fill="#79b98c" stroke="#3a7d50" stroke-width="3"/><path d="M-12 4v26" stroke="#d6eedd" stroke-width="5" stroke-linecap="round"/>'],
    ['İçecek kutusu', 'metal', 'İçecek kutusu metalden yapılmış.', '<path d="M-20-32-16-40h32l4 8v64l-4 8h-32l-4-8z" fill="#e8a13a" stroke="#6d7780" stroke-width="3"/><path d="M-20-32h40M-20 32h40" stroke="#6d7780" stroke-width="3"/><path d="M-10 6q10-18 20 0-10 14-20 0z" fill="#fff"/>'],
    ['Defter yaprağı', 'kagit', 'Defter yaprağı kâğıttır.', '<path d="M-28-38h56v76h-56z" fill="#fff" stroke="#8aa0ad" stroke-width="3"/><path d="M-20-20h40M-20-6h40M-20 8h40M-20 22h24" stroke="#9cc3e0" stroke-width="3"/>'],
    ['Çiğnenmiş sakız', 'cop', 'Sakız geri dönüştürülemez.', '<path d="M-22 6q-6-22 14-24 14-10 24 6 14 8 4 22-16 16-30 6-10 2-12-10z" fill="#f2a0bd" stroke="#c96a8d" stroke-width="3"/>'],
  ];
  D.ekle({
    id: 'atik', sinif: 1, ders: 'Hayat Bilgisi', ad: 'Hangi kutuya?',
    kapak: '<path fill="#cfe8d6" d="M0 0h120v80H0z"/><path d="M12 34h28v38H12z" fill="#2f6fc4"/><path d="M46 34h28v38H46z" fill="#d99a00"/><path d="M80 34h28v38H80z" fill="#2b8a4b"/><path d="M8 28h36v7H8zM42 28h36v7H42zM76 28h36v7H76z" fill="#10324a"/><path d="M52 6h12v4q4 2 4 6v10H48V16q0-4 4-6z" fill="#fff" transform="rotate(14 58 16)"/>',
    soru: 'Hangisi geri dönüştürülemez?', secenekler: ['Gazete', 'Cam kavanoz', 'Kirli peçete'], dogru: 2,
    gorev: 'Atıkları doğru kutulara taşı.',
    gozlemler: [['ilk', 'Bir atığı doğru kutuya koy.'], ['pil', 'Pilin kutusunu bul.'], ['hepsi', 'Masayı tamamen temizle.']],
    sonuc: 'Kirli peçete geri dönüştürülemez. Kâğıt, plastik, cam, metal ve pil ayrı ayrı toplanırsa yeniden kullanılabilir.',
    konus: ['Atıkları neden ayırıyoruz? Hepsi aynı kutuda olsa ne olurdu?', 'Pili neden çöpe atmıyoruz?', 'Okulumuzda hangi kutular var?'],
    gercek: 'Evden temiz ve boş atıklar getirin: kâğıt, plastik kapak, metal kutu. Sınıfta kutulara etiket yapıştırıp birlikte ayırın.',
    dikkat: 'Kırık cama ve akmış pile dokunmayın, bir büyüğe haber verin.',
    kazanim: 'HB.1.5.4. Geri dönüştürülebilen atıkları sınıflandırabilme.',
    not: 'Kutu renkleri belediyeden belediyeye değişebilir; çocuklar renge değil, kutunun üstündeki yazıya baksın.',
    kur(m) {
      const kutular = Object.entries(KUTU).map(([k, [ad, renk]], i) => ({ k, ad, renk, x: 92 + i * 163, n: 0 }));
      m.ciz(`<path fill="#e6f2ea" d="M0 0h1000v560H0z"/><path fill="#c5dccc" d="M-600 500h2200v500H-600z"/>
        ${kutular.map(b => `<g id="b-${b.k}" transform="translate(${b.x} 400)"><path d="M-62-10H62L54 122H-54z" fill="${b.renk}"/><path d="M-70-26H70v20H-70z" fill="#10324a"/><path d="M-54 22H54v44H-54z" fill="#fff"/><text y="54" font-size="28" font-weight="700" text-anchor="middle">${b.ad}</text><text class="n" y="104" font-size="26" font-weight="700" text-anchor="middle" style="fill:#fff"></text></g>`).join('')}
        <g>${ATIK.map(([ad, , , c], i) => `<g class="atik" data-i="${i}" aria-label="${ad}"><g><rect x="-60" y="-55" width="120" height="122" fill="transparent"/><g transform="translate(0 -8)">${c}</g><text y="58" font-size="19" text-anchor="middle">${ad}</text></g></g>`).join('')}</g>`, 'Atıklar ve geri dönüşüm kutuları');
      let kalan = ATIK.length;
      m.soyle('Bir atığı tut, kutusuna sürükle.');
      m.svg.querySelectorAll('.atik').forEach(el => {
        const i = Number(el.dataset.i), [ad, kutu, ipucu] = ATIK[i], ev = [92 + (i % 6) * 163, 88 + Math.floor(i / 6) * 150];
        m.koy(el, ...ev);
        m.surukle(el, {
          tasi: (x, y) => m.koy(el, x, y),
          birak() {
            const { x, y } = el.konum, b = kutular.find(q => Math.abs(q.x - x) < 80 && y > 310);
            if (!b) { m.koy(el, ...ev); return; }
            if (b.k !== kutu) { m.koy(el, ...ev); m.soyle(`${ipucu} ${b.ad} kutusu olmaz, bir daha dene.`); return; }
            el.remove();
            m.sec(`#b-${b.k} .n`).textContent = ++b.n;
            m.gor('ilk');
            if (kutu === 'pil') m.gor('pil');
            m.soyle(--kalan ? `Doğru! ${ipucu}` : 'Masa tertemiz! Bütün atıklar kutusunda.');
            if (!kalan) m.gor('hepsi');
          },
        });
      });
    },
  });
})(globalThis.Deney);
