(function (D) {
  const YESIL = [58, 150, 62], SOLUK = [222, 214, 120], KURU = [150, 104, 58], GUN = 15;
  D.ekle({
    id: 'bitki', sinif: 3, ders: 'Fen Bilimleri', ad: 'Fasulye Büyüt',
    kapak: '<path fill="#fbe7b2" d="M0 0h120v80H0z"/><circle cx="100" cy="16" r="11" fill="#ffc933"/><path d="M60 54Q56 36 62 14" fill="none" stroke="#3a963e" stroke-width="4"/><path d="M59 42q-20 2-24-14 20-4 24 14zM60 30q18 0 24-14-20-4-24 14zM62 15q-12-2-12-12 12 0 12 12z" fill="#3a963e"/><path d="M42 54h36l-5 24H47z" fill="#c4683a"/><path d="M39 50h42v8H39z" fill="#a9532a"/>',
    soru: 'Fasulyeyi karanlık dolaba koyduk ama her gün suladık. Ne olur?', secenekler: ['Güneştekinden bile sağlıklı olur', 'İnce uzar, sararır ve zayıf kalır', 'Hiç değişmez'], dogru: 1,
    gorev: 'Üç saksının suyunu ve ışığını ayarla, sonra 15 gün bekle.',
    gozlemler: [['iyi', 'Sağlıklı, yeşil bir bitki yetiştir.'], ['karanlik', 'Işıksız ama sulanan bitkiye ne oldu?'], ['susuz', 'Susuz bitkiye ne oldu?']],
    sonuc: 'Bitkinin sağlıklı büyümesi için hem ışık hem de yeterli su gerekir. Karanlıkta ince uzar, rengi sararır ve zayıf kalır.',
    konus: ['Işığı merak ediyorsak iki saksının suyu neden aynı olmalı?', 'Çok su vermek neden iyi gelmedi?', 'Bitkinin ışık ve sudan başka neye ihtiyacı var?'],
    gercek: 'Üç bardağa pamuk ve fasulye koyun. Çimlenince biri pencerede sulansın, biri dolapta sulansın, biri pencerede susuz kalsın. İki hafta her gün boyunu ölçüp yazın.',
    kazanim: 'FB.3.7.2. Bir bitkinin yetişmesi için gerekenleri genelleyebilme.',
    not: 'Her seferinde yalnızca bir şeyi değiştirmek adil bir karşılaştırmanın temelidir. Hava, uygun sıcaklık ve toprak da gerekir; sahnede bunlar bütün saksılarda aynı kabul edildi. Gerçekte süre ve boy bitkiye göre değişir.',
    kur(m) {
      const S = [{ su: 'yeterli', isik: 'var' }, { su: 'yeterli', isik: 'yok' }, { su: 'yok', isik: 'var' }].map((a, i) => ({ ...a, x: 175 + i * 325 }));
      m.ciz(`<path fill="#f7efdc" d="M0 0h1000v560H0z"/><path fill="#b98a5a" d="M-600 500h2200v500H-600z"/>
        ${S.map((s, i) => `<g transform="translate(${s.x} 0)"><rect x="-145" y="24" width="290" height="476" rx="14" class="arka"/><g class="gunes"><circle cx="100" cy="72" r="28" fill="#ffc933"/><path d="M60 100 20 160M84 112 62 176" stroke="#ffc933" stroke-width="6" stroke-linecap="round"/></g><text class="dolap" y="66" font-size="24" text-anchor="middle" style="fill:#fff">Dolabın içi</text><g class="bitki"></g><path d="M-58 402H58L44 496H-44z" fill="#c4683a"/><path d="M-66 390H66v22H-66z" fill="#a9532a"/><text y="462" font-size="34" font-weight="700" text-anchor="middle" style="fill:#fff">${i + 1}</text><g class="damla" fill="#2f7fd0"></g></g>`).join('')}
        <g transform="translate(500 534)"><text id="gun" font-size="32" font-weight="700" text-anchor="middle" y="8" style="fill:#fff"></text></g>`, 'Üç fasulye saksısı');
      const k = m.kumanda(`<div class="saksilar">${S.map((s, i) => `<div data-saksi="${i}"><b>${i + 1}. saksı</b>${D.grup('Su', 'su', [['yok', 'Yok'], ['yeterli', 'Yeterli'], ['cok', 'Çok']], s.su)}${D.grup('Işık', 'isik', [['var', 'Var'], ['yok', 'Yok']], s.isik)}</div>`).join('')}</div><div class="grup"><button class="ana" data-is="bekle">15 gün bekle</button><button data-is="bas">Baştan başla</button></div>`);
      const kaplar = [...m.svg.querySelectorAll('.bitki')];
      let gun = 0, yuruyor = false;
      function ciz() {
        S.forEach((s, i) => {
          const g = kaplar[i].parentNode, dik = D.kis(s.can, 0, 1), egim = (1 - dik) * 70, tepeY = 396 - s.boy * (0.62 + 0.38 * dik), renk = D.renk(YESIL, s.kuru ? KURU : SOLUK, s.solma);
          g.querySelector('.arka').setAttribute('fill', s.isik === 'var' ? '#dff0f7' : '#4a4356');
          g.querySelector('.gunes').style.display = s.isik === 'var' ? '' : 'none'; g.querySelector('.dolap').style.display = s.isik === 'var' ? 'none' : '';
          g.querySelector('.damla').innerHTML = Array.from({ length: { yok: 0, yeterli: 1, cok: 3 }[s.su] }, (_, j) => `<path transform="translate(${88 + j * 20} 430)" d="M0-14q12 16 0 24-12-8 0-24z"/>`).join('');
          const nokta = t => [egim * t * t, D.karis(396, tepeY, t)], n = Math.max(1, Math.floor(s.boy / 36)), buyuk = (s.isik === 'yok' ? 0.55 : 1) * (0.65 + 0.35 * dik);
          const yaprak = Array.from({ length: n }, (_, j) => { const [x, y] = nokta((j + 1) / n), ab = 25 + (1 - dik) * 60; return [1, -1].map(q => `<path transform="translate(${x} ${y}) scale(${q * buyuk} ${buyuk}) rotate(${ab - 30})" d="M0 0q14-24 46-16-8 26-46 16z" fill="${renk}"/>`).join(''); }).join('');
          kaplar[i].innerHTML = `<path d="M0 396Q0 ${(396 + tepeY) / 2} ${egim} ${tepeY}" fill="none" stroke="${renk}" stroke-width="${s.isik === 'yok' ? 5 : 8}" stroke-linecap="round"/>${yaprak}`;
        });
        m.sec('#gun').textContent = gun ? `${Math.floor(gun)}. gün` : 'Başlangıç';
      }
      function bas() {
        gun = 0; yuruyor = false;
        S.forEach(s => Object.assign(s, { boy: 40, can: 1, solma: 0, kuru: false }));
        k.querySelectorAll('[data-saksi] button, [data-is=bekle]').forEach(b => { b.disabled = false; });
        m.soyle('1. saksı pencerede, 2. saksı dolapta, 3. saksı susuz. İstersen değiştir.');
        ciz();
      }
      // Bir günün (g) etkisi
      function buyu(s, g) {
        s.kuru = s.su === 'yok';
        if (s.su === 'yok') { s.boy += gun < 3 ? 4 * g : 0; s.can -= 0.075 * g; s.solma += 0.07 * g; }
        else if (s.su === 'cok') { s.boy += 4 * g; s.can -= 0.05 * g; s.solma += 0.055 * g; }
        else if (s.isik === 'yok') { s.boy += 15 * g; s.can -= 0.028 * g; s.solma += 0.065 * g; }
        else s.boy += 11 * g;
      }
      function bitti() {
        yuruyor = false;
        const iyi = S.some(s => s.su === 'yeterli' && s.isik === 'var'), kara = S.some(s => s.su === 'yeterli' && s.isik === 'yok'), kuru = S.some(s => s.su === 'yok');
        if (iyi) m.gor('iyi'); if (kara) m.gor('karanlik'); if (kuru) m.gor('susuz');
        m.soyle([iyi && 'Işık ve su alan bitki yeşil ve sağlam.', kara && 'Karanlıktaki uzadı ama sarı ve zayıf.', kuru && 'Susuz kalan kurudu.', !kuru && S.some(s => s.su === 'cok') && 'Çok su da zarar verdi.'].filter(Boolean).join(' '));
      }
      k.addEventListener('click', e => {
        const b = e.target.closest('button'), v = b?.dataset;
        if (!b) return;
        if (v.is === 'bas') bas();
        else if (v.is === 'bekle') { yuruyor = true; k.querySelectorAll('[data-saksi] button, [data-is=bekle]').forEach(x => { x.disabled = true; }); m.soyle('Günler geçiyor. Hangisi daha hızlı uzuyor?'); }
        else { const yer = b.closest('[data-saksi]'), s = S[yer.dataset.saksi], ad = v.su ? 'su' : 'isik'; s[ad] = v[ad]; D.grupSec(yer, ad, s[ad]); ciz(); }
      });
      m.dongu(dt => {
        if (!yuruyor) return;
        const g = Math.min(dt * 2, GUN - gun);
        S.forEach(s => buyu(s, g)); gun += g;
        if (gun >= GUN - 1e-6) { gun = GUN; ciz(); bitti(); } else ciz();
      });
      bas();
    },
  });
})(globalThis.Deney);
