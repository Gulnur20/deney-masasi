(function (D) {
  const cubuk = (id, solN) => `<g id="${id}"><g class="ic"><path d="M0-32h-92q-8 0-8 8v48q0 8 8 8H0z" fill="${solN ? '#d8262c' : '#2563b8'}"/><path d="M0-32h92q8 0 8 8v48q0 8-8 8H0z" fill="${solN ? '#2563b8' : '#d8262c'}"/><text x="-66" y="14" font-size="40" font-weight="700" text-anchor="middle" style="fill:#fff">${solN ? 'N' : 'S'}</text><text x="66" y="14" font-size="40" font-weight="700" text-anchor="middle" style="fill:#fff">${solN ? 'S' : 'N'}</text></g></g>`;
  // [ad, çekilir mi, madde, çizim]
  const ESYA = [
    ['Demir çivi', true, 'demir', '<path d="M-34-9v18M-34 0H26l12 0" stroke="#737d85" stroke-width="9" stroke-linecap="round"/>'],
    ['Silgi', false, 'kauçuk', '<rect x="-30" y="-16" width="60" height="32" rx="6" fill="#f3a5b8"/><path d="M4-16h20q6 0 6 6v20q0 6-6 6H4z" fill="#4f86c6"/>'],
    ['Ataş', true, 'çelik', '<path d="M-26 8h40a10 10 0 0 0 0-20h-44a14 14 0 0 0 0 28h38" fill="none" stroke="#737d85" stroke-width="6" stroke-linecap="round"/>'],
    ['Alüminyum folyo', false, 'alüminyum', '<path d="M-32-18l22-6 20 8 24-6-4 20 6 16-26 8-18-8-24 4 4-18z" fill="#d7dde1" stroke="#98a3aa" stroke-width="3" stroke-linejoin="round"/><path d="M-14-14l8 14-10 12M12-10 6 6l14 8" fill="none" stroke="#98a3aa" stroke-width="2.5"/>'],
    ['Tahta kaşık', false, 'tahta', '<path d="M-2 0h42" stroke="#b9814b" stroke-width="10" stroke-linecap="round"/><ellipse cx="-18" rx="20" ry="14" fill="#c9935c"/>'],
    ['Çelik iğne', true, 'çelik', '<path d="M-22 0h58" stroke="#737d85" stroke-width="5" stroke-linecap="round"/><circle cx="-26" r="9" fill="#ffb02e"/>'],
    ['Bakır tel', false, 'bakır', '<path d="M-36 6q8-26 18 0t18 0 18 0 18-6" fill="none" stroke="#c46a35" stroke-width="7" stroke-linecap="round"/>'],
    ['Cam bilye', false, 'cam', '<circle r="19" fill="#8fd0d8"/><path d="M-10 8q8-20 20-14" fill="none" stroke="#2b7fa0" stroke-width="6"/><circle cx="-7" cy="-8" r="4" fill="#fff"/>'],
  ];
  D.ekle({
    id: 'miknatis', sinif: 4, ders: 'Fen Bilimleri', ad: 'Mıknatıs Neyi Çeker?',
    kapak: '<path fill="#f4e3c3" d="M0 0h120v80H0z"/><g transform="rotate(-14 60 40)"><path d="M14 28h36v24H14z" fill="#d8262c"/><path d="M50 28h36v24H50z" fill="#2563b8"/></g><path d="M92 20l16 8M94 34l18 2M88 50l16 10" stroke="#737d85" stroke-width="5" stroke-linecap="round"/>',
    soru: 'Mıknatıs hangilerini çeker?', secenekler: ['Her şeyi', 'Bütün metalleri', 'Demir gibi bazı metalleri'], dogru: 2,
    gorev: 'Mıknatısı eşyalara yaklaştır. Eşyaları da tutup taşıyabilirsin.',
    gozlemler: [['ceken', 'Mıknatısın çektiği üç eşyayı bul.'], ['cekmeyen', 'Çekilmeyen iki metal bul.'], ['zit', '“İki mıknatıs”a geç. Farklı kutupları yaklaştır.'], ['ayni', 'Birini ters çevir, aynı kutupları yaklaştır.']],
    sonuc: 'Mıknatıs bütün metalleri değil, demir ve çelik gibi bazılarını çeker. Aynı kutuplar birbirini iter, farklı kutuplar birbirini çeker.',
    konus: ['Alüminyum ve bakır da metal. Mıknatıs onları neden çekmedi?', 'Evde nerelerde mıknatıs var?', 'Kutuları karışmış iğne ve plastik düğmeleri nasıl ayırırsın?'],
    gercek: 'Her gruba bir mıknatıs verin. Önce sınıftaki on eşya için “çeker” ya da “çekmez” diye yazın, sonra deneyip tabloyu tamamlayın.',
    dikkat: 'Küçük mıknatısları ağzınıza almayın, yutmak çok tehlikelidir. Telefon ve banka kartlarından uzak tutun.',
    kazanim: 'FB.4.5.1. Mıknatısın kutupları ve birbirleriyle etkileşimleri ile ilgili tümevarımsal akıl yürütebilme. FB.4.5.2. Mıknatısın etki ettiği maddelere ilişkin bilimsel gözleme dayalı tahmin yapabilme.',
    not: 'Mıknatıs demir, nikel ve kobaltı belirgin çeker; çelik de demir içerir. Bazı paslanmaz çelikler ise çekilmez, denediğiniz kaşık şaşırtabilir. Sahnede kutuplar N (kuzey) ve S (güney) diye gösterilir.',
    kur(m) {
      const k = m.kumanda('<div class="grup"><button data-kip="esya" aria-pressed="true">Eşyalar</button><button data-kip="iki" aria-pressed="false">İki mıknatıs</button></div><div class="grup"><button data-is="esyaBas">Eşyaları geri koy</button><button data-is="cevir" hidden>Sağdaki mıknatısı ters çevir</button></div>');
      const dugme = is => k.querySelector(`[data-is="${is}"]`);
      const ceken = new Set(), metal = new Set();
      let adim = null;
      function esyaKur() {
        m.ciz(`<path fill="#f4e3c3" d="M0 0h1000v560H0z"/><path d="M0 140h1000M0 290h1000M0 440h1000" stroke="#e6cfa6" stroke-width="3"/>
          <g>${ESYA.map(([ad, , , c], i) => `<g class="esya" data-i="${i}" aria-label="${ad}"><rect x="-75" y="-45" width="150" height="105" fill="transparent"/><g class="sekil">${c}</g><text class="ad" y="50" font-size="22" text-anchor="middle">${ad}</text><g class="im" transform="translate(0 -46)"></g></g>`).join('')}</g><g>${cubuk('m1', true)}</g>`, 'Masadaki eşyalar ve bir mıknatıs');
        const esyalar = [...m.svg.querySelectorAll('.esya')].map((el, i) => {
          const e = { el, i, cek: ESYA[i][1], x: 170 + (i % 4) * 220, y: 100 + Math.floor(i / 4) * 170, kutup: 0, denendi: false, elde: null };
          m.koy(el, e.x, e.y);
          m.surukle(el, {
            // Yapışmış eşya tutulursa mıknatısla birlikte gelir.
            basla: () => { e.elde = e.kutup ? 'miknatis' : 'esya'; },
            tasi(x, y, n) {
              const ne = n ? e.elde : e.kutup ? 'miknatis' : 'esya';
              if (ne === 'miknatis') mkKoy(x - e.kutup * (100 + e.pay[0]), y - e.pay[1]);
              else if (ne === 'esya') { e.x = D.kis(x, 70, 930); e.y = D.kis(y, 50, 500); m.koy(el, e.x, e.y); }
            },
            birak: () => { e.elde = null; },
          });
          return e;
        });
        const mk = m.sec('#m1'), mkKoy = (x, y) => m.koy(mk, D.kis(x, 100, 900), D.kis(y, 40, 520)); let sira = [0, 0];
        mk.setAttribute('aria-label', 'Mıknatıs');
        m.koy(mk, 500, 470);
        m.surukle(mk, { tasi: mkKoy });
        m.soyle('Mıknatısı ya da bir eşyayı tut, birbirine yaklaştır.');
        const isaret = (e, ok) => {
          e.denendi = true;
          e.el.querySelector('.im').innerHTML = ok ? '' : '<circle r="15" fill="#48647a"/><path d="M-6-6 6 6M6-6-6 6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
          const [ad, , madde] = ESYA[e.i];
          m.soyle(ok ? `${ad} yapıştı! Maddesi: ${madde}.` : ['alüminyum', 'bakır'].includes(madde) ? `${ad} yapışmadı. Maddesi ${madde}: metal ama çekilmiyor!` : `${ad} yapışmadı. Maddesi: ${madde}.`);
          if (ok) { ceken.add(e.i); if (ceken.size === 3) m.gor('ceken'); } else if (['alüminyum', 'bakır'].includes(madde)) { metal.add(e.i); if (metal.size === 2) m.gor('cekmeyen'); }
        };
        adim = dt => {
          const { x, y } = mk.konum;
          for (const e of esyalar) {
            if (e.kutup) { m.koy(e.el, x + e.kutup * (100 + e.pay[0]), y + e.pay[1], `rotate(${e.pay[2]})`); continue; }
            const kutup = e.x < x ? -1 : 1, hx = x + kutup * 100, u = Math.hypot(hx - e.x, y - e.y);
            // Mıknatısın gövdesine olan uzaklık: çekilmeyen eşya da ancak değince denenmiş sayılır.
            const gx = Math.max(0, Math.abs(e.x - x) - 100), gy = Math.max(0, Math.abs(e.y - y) - 32), govde = Math.hypot(gx, gy);
            if (e.cek && u < (e.elde ? 100 : 150)) {
              e.elde = null; // Mıknatıs eşyayı elden çeker.
              const git = Math.min(u, (60 + 26000 / Math.max(u, 25)) * dt);
              if (u - git < 26) {
                const j = sira[kutup < 0 ? 0 : 1]++;
                e.kutup = kutup; e.pay = [18, [0, -26, 26][j % 3], [0, -24, 24][j % 3] * kutup];
                e.el.querySelector('.ad').style.display = 'none';
                isaret(e, true);
              } else { e.x += ((hx - e.x) / u) * git; e.y += ((y - e.y) / u) * git; m.koy(e.el, e.x, e.y); }
            } else if (!e.cek && !e.denendi && govde < 40) isaret(e, false);
          }
        };
      }
      function ikiKur() {
        m.ciz(`<path fill="#f4e3c3" d="M0 0h1000v560H0z"/><path d="M60 330h880" stroke="#d9bd8c" stroke-width="10" stroke-linecap="round"/><g id="oklar" stroke="#10324a" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><text id="durum" x="500" y="130" font-size="46" font-weight="700" text-anchor="middle"></text><g>${cubuk('m1', false)}</g><g>${cubuk('m2', false)}</g>`, 'Karşı karşıya iki mıknatıs');
        const a = m.sec('#m1'), b = m.sec('#m2'), ic = b.querySelector('.ic');
        // Soldakinin sağ ucu N. ters: sağdakinin sol ucu da N mi?
        let ters = false, hiz = 0, elde = 'a';
        const yer = { a: 200, b: 760 };
        const kur2 = () => { ic.setAttribute('transform', ''); ic.innerHTML = cubuk('x', ters).match(/<g class="ic">([\s\S]*)<\/g><\/g>$/)[1]; };
        kur2();
        a.setAttribute('aria-label', 'Soldaki mıknatıs');
        b.setAttribute('aria-label', 'Sağdaki mıknatıs');
        m.koy(a, yer.a, 290); m.koy(b, yer.b, 290);
        // Son tutulan mıknatıs elde sayılır, öbürü serbestçe kayar.
        const tut = (ad, x) => { if (elde !== ad) { elde = ad; hiz = 0; } if (x !== undefined) yer[ad] = ad === 'a' ? D.kis(x, 110, 660) : D.kis(x, 340, 890); };
        m.surukle(a, { basla: () => tut('a'), tasi: x => tut('a', x) });
        m.surukle(b, { basla: () => tut('b'), tasi: x => tut('b', x) });
        dugme('cevir').onclick = () => { ters = !ters; kur2(); m.soyle(ters ? 'Şimdi karşılıklı uçlar aynı: N ile N.' : 'Şimdi karşılıklı uçlar farklı: N ile S.'); };
        m.soyle('Mıknatıslardan birini tut, öbürüne yaklaştır.');
        adim = dt => {
          const ara = yer.b - yer.a - 200, [serbest, yon, duvar] = elde === 'a' ? ['b', 1, 890] : ['a', -1, 110];
          const guc = ara < 170 ? (ters ? 1 : -1) * Math.min(5200, 9e6 / Math.max(ara, 12) ** 2 + 260) : 0;
          hiz = (hiz + guc * dt) * Math.exp(-(guc ? 2 : 6) * dt);
          yer[serbest] += yon * hiz * dt;
          if (yon * (yer[serbest] - duvar) > 0) { yer[serbest] = duvar; hiz = 0; }
          // Yapışıkken eldekiyle birlikte gelir.
          if (yer.b - yer.a < 200 || (!ters && ara < 14)) { yer[serbest] = yer[elde] + yon * 200; hiz = 0; }
          m.koy(a, yer.a, 290); m.koy(b, yer.b, 290);
          const ax = yer.a, bx = yer.b, g = bx - ax - 200, etki = g < 170;
          m.sec('#durum').textContent = !etki ? '' : ters ? 'İtiyor!' : 'Çekiyor!';
          m.sec('#oklar').innerHTML = !etki ? '' : ters ? `<path d="M${ax + 80} 200h-80m22-20-22 20 22 20M${bx - 80} 200h80m-22-20 22 20-22 20"/>` : `<path d="M${ax} 200h70m-22-20 22 20-22 20M${bx} 200h-70m22-20-22 20 22 20"/>`;
          if (etki && ters) { m.gor('ayni'); m.soyle('N ile N: aynı kutuplar birbirini itiyor.'); }
          if (!ters && g < 1) { m.gor('zit'); m.soyle('N ile S: farklı kutuplar birbirini çekti ve yapıştı.'); }
        };
      }
      function kip(x) {
        D.grupSec(k, 'kip', x);
        dugme('esyaBas').hidden = x !== 'esya'; dugme('cevir').hidden = x !== 'iki';
        if (x === 'esya') esyaKur(); else ikiKur();
      }
      k.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.kip) kip(b.dataset.kip); else if (b?.dataset.is === 'esyaBas') esyaKur(); });
      kip('esya');
      m.dongu(dt => adim(dt));
    },
  });
})(globalThis.Deney);
