(function (D) {
  D.ekle({
    id: 'hal', sinif: 4, ders: 'Fen Bilimleri', ad: 'Buz, Su, Buhar',
    kapak: '<path fill="#e8eef0" d="M0 0h120v80H0z"/><path d="M34 22h52v42q0 6-6 6H40q-6 0-6-6z" fill="#fff" stroke="#48647a" stroke-width="3"/><path d="M36 42h48v22q0 4-4 4H40q-4 0-4-4z" fill="#58aee0"/><path d="M42 34h16v16H42zM62 38h15v15H62z" fill="#dff3fc" stroke="#8cc5e2" stroke-width="2"/><path d="M50 16q-6-6 0-12M64 16q-6-6 0-12M77 16q-6-6 0-12" fill="none" stroke="#8fa3af" stroke-width="3.5" stroke-linecap="round"/>',
    soru: 'Buz eridi, su oldu. Isıtmaya devam edersek suya ne olur?', secenekler: ['Hep su olarak kalır', 'Buhar olur, havaya karışır', 'Yeniden buz olur'], dogru: 1,
    gorev: 'Kabı ısıt ya da soğut. Termometreye de bak!',
    gozlemler: [['erime', 'Buzu tamamen erit.'], ['kaynama', 'Suyu kaynat.'], ['yogusma', 'Kaynarken soğuk kapağı koy. Kapakta ne oluyor?'], ['donma', 'Suyu yeniden dondur.']],
    sonuc: 'Isınan buz erir ve su olur, ısınan su buharlaşır. Soğuyan buhar yoğuşup yeniden su olur, soğuyan su donar.',
    konus: ['Buz erirken termometre neden bir süre 0’da kaldı?', 'Banyodaki ayna neden buğulanır?', 'Çamaşırlar kaynamadan nasıl kuruyor?'],
    gercek: 'Bir buz parçasını bardağa koyup her beş dakikada bir bakın ve not alın. Sonra içi buzlu bir bardağın dışını kurulayıp bekleyin: dışındaki damlalar nereden geldi?',
    dikkat: 'Su kaynatmayı yalnızca büyükler yapar. Buhar da sıcak su gibi yakar.',
    kazanim: 'FB.4.4.1. Maddelerin hâl değişimine yönelik bilimsel çıkarım yapabilme.',
    not: 'Su deniz düzeyinde 0 °C’ta erir ya da donar, 100 °C’ta kaynar; yüksek yerlerde daha düşük sıcaklıkta kaynar. Buharlaşma her sıcaklıkta olur, kaynama onun en hızlı hâlidir. Buhar görünmez: kabın üstünde gördüğümüz beyazlık, soğuyup küçük damlalara dönüşmüş sudur.',
    kur(m) {
      m.ciz(`<path fill="#e8eef0" d="M0 0h1000v560H0z"/><path fill="#c3ced3" d="M-600 500h2200v500H-600z"/>
        <g id="buhar" fill="#fff" stroke="#c9d6dc" stroke-width="2"></g>
        <g id="alev"><path d="M340 496q-14-34 14-60 4 22 18 28 2-34 28-50 0 30 22 44 8-12 6-26 34 30 16 64z" fill="#f08a24"/><path d="M366 496q-6-22 12-34 4 14 14 14 4-12 14-20 2 18 14 24-2 10-8 16z" fill="#ffd23f"/></g>
        <g id="buzluk"><rect x="250" y="420" width="280" height="80" rx="12" fill="#9cc9e4"/><path d="M270 430h44v30h-44zM330 446h40v30h-40zM390 428h44v32h-44zM450 444h50v34h-50z" fill="#e6f6fd" stroke="#8cc5e2" stroke-width="3"/></g>
        <path id="ayak" d="M262 420h256M290 420v80M490 420v80" stroke="#48647a" stroke-width="10" stroke-linecap="round"/>
        <rect id="su" x="284" width="212" fill="#58aee0"/><g id="kabarcik" fill="#d9f0fb"></g><g id="buz"></g>
        <path d="M280 150v232q0 28 28 28h164q28 0 28-28V150" fill="none" stroke="#48647a" stroke-width="8" stroke-linecap="round"/>
        <g id="kapak"><path d="M258 118h264v22H258z" fill="#6d8fa6"/><path d="M280 88h42v30h-42zM342 88h42v30h-42zM404 88h42v30h-42zM462 88h42v30h-42z" fill="#e6f6fd" stroke="#8cc5e2" stroke-width="3"/><g id="damlalar" fill="#2f7fd0"></g></g>
        <g transform="translate(640 0)"><rect x="-30" y="96" width="60" height="370" rx="30" fill="#fff" stroke="#48647a" stroke-width="5"/><rect id="civa" x="-7" width="14" fill="#c92a2e"/><circle cy="432" r="19" fill="#c92a2e"/><g font-size="24"><path d="M30 380h16M30 140h16" stroke="#48647a" stroke-width="4"/><text x="54" y="388">0</text><text x="54" y="148">100</text></g></g>
        <text id="isi" x="850" y="170" font-size="58" font-weight="700" text-anchor="middle"></text>
        <g transform="translate(850 260)" text-anchor="middle"><rect x="-120" y="-44" width="240" height="124" rx="18" fill="#10324a"/><text id="hal1" y="8" font-size="42" font-weight="700" style="fill:#fff"></text><text id="hal2" y="50" font-size="26" style="fill:#fff"></text></g>`, 'Isıtılan ve soğutulan bir kap');
      const k = m.kumanda(`${D.grup('Ocak', 'guc', [['1', 'Isıt'], ['0', 'Kapalı'], ['-1', 'Soğut']], '0')}<div class="grup"><button data-is="kapak" aria-pressed="false">Soğuk kapak</button><button data-is="bas">Baştan başla</button></div>`);
      const kum = D.dagit(16, 9);
      let T, buz, su, guc, kapak, blok, eridi, damla, kaynadi;
      const TABAN = 406, BOY = 170;
      function gucSec(x) { guc = x; D.grupSec(k, 'guc', x); }
      function kapakSec(x) { kapak = x; k.querySelector('[data-is=kapak]').setAttribute('aria-pressed', x); m.sec('#kapak').style.display = x ? '' : 'none'; }
      function bas() { T = -10; buz = 1; su = 1; blok = false; eridi = false; damla = 0; kaynadi = 0; gucSec(0); kapakSec(false); m.soyle('Kapta buz var. Isıtmayı dene.'); }
      function ilerle(dt) {
        if (!guc) return;
        if (guc > 0) {
          if (su <= 0.06) { gucSec(0); m.soyle('Suyun neredeyse hepsi buhar olup havaya karıştı! Yeniden başlayabilirsin.'); return; }
          if (buz > 0) {
            if (T < 0) { T = Math.min(0, T + 8 * dt); m.soyle('Buz ısınıyor ama daha erimedi.'); } else { buz = Math.max(0, buz - 0.22 * dt); m.soyle('Buz eriyor: katı hâlden sıvı hâle geçiyor.'); if (!buz) { eridi = true; blok = true; m.gor('erime'); } }
          } else if (T < 100) { T = Math.min(100, T + 15 * dt); m.soyle('Su ısınıyor. Sıcaklık yükseliyor.'); } else {
            kaynadi += dt;
            if (kaynadi > 0.8) m.gor('kaynama');
            if (kapak) { damla += dt; m.soyle(damla > 1.5 ? 'Buhar soğuk kapağa çarptı, yeniden su damlası oldu: yoğuşma!' : 'Buhar soğuk kapağa çarpıyor.'); if (damla > 1.5) m.gor('yogusma'); } else { su = Math.max(0.05, su - 0.05 * dt); m.soyle('Su kaynıyor: sıvı hâlden gaz hâline geçiyor. Kaptaki su azalıyor!'); }
          }
        } else if (buz < 1) {
          if (T > 0) { T = Math.max(0, T - 18 * dt); m.soyle('Su soğuyor.'); } else { blok = blok || buz === 0; buz = Math.min(1, buz + 0.22 * dt); m.soyle('Su donuyor: sıvı hâlden katı hâle geçiyor.'); if (buz === 1 && eridi) m.gor('donma'); }
        } else { T = Math.max(-20, T - 5 * dt); m.soyle(T > -20 ? 'Buz daha da soğuyor.' : 'Buz iyice soğudu.'); }
        if (T < 100) damla = Math.max(0, damla - dt * 0.4);
      }
      m.dongu((dt, z) => {
        ilerle(dt);
        const kaynar = guc > 0 && T >= 100 && !buz && su > 0.06, h = BOY * su * (blok ? 1 : 1 - buz * 0.98);
        const s = m.sec('#su'); s.setAttribute('y', TABAN - h); s.setAttribute('height', h);
        // İlk buz üç küp olarak erir; kapta donan su ise tek parça buz olur.
        m.sec('#buz').innerHTML = blok ? (buz ? `<rect x="284" y="${TABAN - h}" width="212" height="${h}" fill="#e6f6fd" opacity="${buz}"/>${buz > 0.5 ? `<path d="M310 ${TABAN - h * 0.8}l50 ${h * 0.3}M400 ${TABAN - h * 0.85}l-20 ${h * 0.4}M450 ${TABAN - h * 0.5}l24 ${h * 0.3}" stroke="#a9d6ec" stroke-width="5" stroke-linecap="round"/>` : ''}` : '')
          : [[325, 0], [455, 0], [390, 0], [350, 1], [425, 1]].map(([x, kat], i) => { const b = 62 * Math.cbrt(buz), y = Math.min(TABAN - 32 - kat * 64 * Math.cbrt(buz), TABAN - h + b * 0.2 + kat * -b * 0.8 + (1 - buz) * 14 + 40 * buz); return `<rect x="${x - b / 2}" y="${y - b / 2}" width="${b}" height="${b}" rx="9" fill="#e6f6fd" stroke="#8cc5e2" stroke-width="4" transform="rotate(${i * 7 - 12} ${x} ${y})"/>`; }).join('');
        m.sec('#kabarcik').innerHTML = kaynar || (guc > 0 && T > 70 && !buz) ? kum.map(([a, b, c]) => { const p = (z * (0.7 + c) + b) % 1; return `<circle cx="${298 + a * 184}" cy="${TABAN - 6 - p * (h - 10)}" r="${(kaynar ? 5 : 2.5) + c * 5}"/>`; }).join('') : '';
        const tavan = kapak ? 146 : 20, bas0 = TABAN - h;
        m.sec('#buhar').innerHTML = kaynar ? kum.slice(0, 11).map(([a, b, c]) => { const p = (z * (0.25 + c * 0.2) + b) % 1; return `<circle cx="${310 + a * 160 + Math.sin(z * 2 + b * 9) * 12}" cy="${D.karis(bas0 - 8, tavan, p)}" r="${10 + p * 16}" opacity="${0.75 * (1 - p)}"/>`; }).join('') : '';
        m.sec('#damlalar').innerHTML = damla > 0.4 ? kum.slice(0, 7).map(([, b], i) => { const p = damla > 1.5 ? (z * 0.6 + b) % 1 : 0, d = p < 0.7 ? 0 : (p - 0.7) / 0.3; return `<path transform="translate(${292 + i * 33} ${D.karis(150, bas0 - 8, d * d)}) scale(${Math.min(1, damla / 1.5) * (p < 0.7 ? 0.5 + p * 0.7 : 1)})" d="M0-10q12 16 0 22-12-6 0-22z"/>`; }).join('') : '';
        m.sec('#alev').style.display = guc > 0 ? '' : 'none'; m.sec('#alev').setAttribute('transform', `translate(${(1 - (1 + Math.sin(z * 14) * 0.03)) * 390} 0) scale(${1 + Math.sin(z * 14) * 0.03} 1)`);
        m.sec('#buzluk').style.display = guc < 0 ? '' : 'none'; m.sec('#ayak').style.display = guc < 0 ? 'none' : '';
        const cy = 380 - T * 2.4, c = m.sec('#civa'); c.setAttribute('y', cy); c.setAttribute('height', 432 - cy);
        m.sec('#isi').textContent = `${Math.round(T)} °C`.replace('-', '−');
        const [a, b] = kaynar ? ['Sıvı → Gaz', 'su kaynıyor'] : buz === 1 ? ['Katı', 'buz'] : buz > 0 ? [guc < 0 ? 'Sıvı → Katı' : 'Katı → Sıvı', guc < 0 ? 'su donuyor' : 'buz eriyor'] : ['Sıvı', 'su'];
        m.sec('#hal1').textContent = a; m.sec('#hal2').textContent = b;
      });
      k.addEventListener('click', e => {
        const v = e.target.closest('button')?.dataset;
        if (v?.guc) gucSec(Number(v.guc));
        else if (v?.is === 'kapak') { kapakSec(!kapak); if (kapak && T < 100) m.soyle('Kapak soğuk. Su kaynayınca altında ne olacak?'); } else if (v?.is === 'bas') bas();
      });
      bas();
    },
  });
})(globalThis.Deney);
