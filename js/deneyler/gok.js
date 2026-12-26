// Güneş, Dünya ve Ay'ın büyüklükleri gerçek orandadır (Ay 0,27; Dünya 1; Güneş 109). Uzaklıklar gerçek değildir.
(function (D) {
  const kara = '<path d="M-28-34q18-12 26 0t-8 16-10 18-14-4-10-16zM8 2q16-8 24 4t-8 26-14-4-2-26zM-34 14q10 0 10 10t-8 6z" fill="#4fa65b"/>';
  D.ekle({
    id: 'gok', sinif: 1, ders: 'Hayat Bilgisi', ad: 'Güneş, Dünya, Ay',
    kapak: `<path fill="#12284c" d="M0 0h120v80H0z"/><circle cx="6" cy="40" r="40" fill="#ffc933"/><g transform="translate(74 42) scale(.36)"><circle r="50" fill="#3b8fd6"/>${kara}</g><circle cx="105" cy="28" r="6" fill="#d5d8dd"/>`,
    soru: 'Hangisi en büyük?', secenekler: ['Güneş', 'Dünya', 'Ay'], dogru: 0,
    gorev: 'Üçünü yan yana koyduk. Şimdi yavaşça uzaklaş!',
    gozlemler: [['sekil', 'Dünya’ya, Ay’a ve Güneş’e dokun. Şekilleri nasıl?'], ['tam', 'Güneş’in tamamını görene kadar uzaklaş.'], ['bul', 'Şimdi Dünya’yı bul ve ona dokun.']],
    sonuc: 'En büyük Güneş’tir. Sonra Dünya gelir. En küçük Ay’dır. Üçü de top gibi yuvarlaktır.',
    konus: ['Güneş bu kadar büyükse gökyüzünde neden küçük görünür?', 'Üçü birbirine nasıl benziyor? Nasıl ayrılıyor?'],
    gercek: 'Büyük bir top Güneş olsun. Yanına bir toplu iğne başı koyun, o da Dünya olsun. Top 1 metre genişse Dünya 1 santimetreden küçük kalır.',
    dikkat: 'Güneş’e çıplak gözle bakmayın, gözünüze zarar verir.',
    kazanim: 'HB.1.5.2. Modeller üzerinden gök cisimlerini karşılaştırabilme.',
    not: 'Büyüklükler gerçek orandadır: Güneş’in çapı Dünya’nınkinin yaklaşık 109 katı, Ay’ınki dörtte birinden biraz fazladır. Uzaklıklar ekrana sığsın diye gerçek değildir. Program bu konuyu büyüklük ve şekille sınırlar.',
    kur(m) {
      // Uzaktan Dünya bir nokta kalır; yıldızla karışmasın diye çevresi boş.
      const yildiz = D.dagit(90, 11).filter(([a, b]) => a < 0.45 || Math.abs(b * 560 - 290) > 110).map(([a, b, c]) => `<circle cx="${a * 1000}" cy="${b * 560}" r="${1 + c * 1.6}" fill="#fff" opacity="${0.3 + c * 0.5}"/>`).join('');
      m.ciz(`<path fill="#12284c" d="M0 0h1000v560H0z"/>${yildiz}
        <g id="gunes"><circle r="1" fill="#ffc933"/><circle r=".94" fill="#ffdb63"/></g>
        <g id="dunya"><circle r="50" fill="#3b8fd6"/>${kara}</g>
        <g id="ay"><circle r="50" fill="#d5d8dd"/><g fill="#b3b8c0"><circle cx="-16" cy="-14" r="11"/><circle cx="17" cy="8" r="14"/><circle cx="-12" cy="24" r="7"/></g></g>
        <g font-size="30" font-weight="700" text-anchor="middle"><text id="yg" style="fill:#12284c">Güneş</text><text id="yd" style="fill:#fff">Dünya</text><text id="ya" style="fill:#fff">Ay</text></g>
        <g stroke="#fff" stroke-width="2"><path id="cd"/><path id="ca"/></g>
        <circle id="hd" r="60" fill="transparent"/><circle id="ha" r="60" fill="transparent"/>`, 'Güneş, Dünya ve Ay yan yana');
      const k = m.kumanda('<label class="surgu">Yakın<input type="range" id="uzak" min="0" max="1" step=".005" value="0" aria-label="Uzaklaş">Uzak</label>');
      const surgu = k.querySelector('#uzak'), dokunulan = new Set();
      let z = 0;
      function yerles() {
        z = Number(surgu.value);
        const s = 220 * (4.2 / 220) ** z, rg = s * 54.5, rd = s / 2, ra = s * 0.135, kenar = D.karis(130, 480, z), y = 290;
        const xd = kenar + D.karis(70, 130, z) + rd, xa = xd + rd + D.karis(110, 170, z) + ra;
        m.sec('#gunes').setAttribute('transform', `translate(${kenar - rg} ${y}) scale(${rg})`);
        m.sec('#dunya').setAttribute('transform', `translate(${xd} ${y}) scale(${rd / 50})`);
        m.sec('#ay').setAttribute('transform', `translate(${xa} ${y}) scale(${ra / 50})`);
        const yaz = (id, x, yy) => { const t = m.sec(id); t.setAttribute('x', x); t.setAttribute('y', yy); };
        yaz('#yg', Math.max(62, kenar - rg), y + 10);
        const yd = y - rd - 40, ya = y - ra - 40;
        yaz('#yd', xd, yd); yaz('#ya', xa, ya);
        m.sec('#cd').setAttribute('d', `M${xd} ${yd + 10}V${y - rd - 6}`); m.sec('#ca').setAttribute('d', `M${xa} ${ya + 10}V${y - ra - 6}`);
        for (const [id, x, r] of [['#hd', xd, rd], ['#ha', xa, ra]]) { const h = m.sec(id); h.setAttribute('cx', x); h.setAttribute('cy', y); h.setAttribute('r', Math.max(55, r)); }
        if (z > 0.96) { m.gor('tam'); m.soyle('İşte Güneş’in tamamı! Dünya bir nokta kadar kaldı.'); }
        else m.soyle(z < 0.05 ? 'Soldaki sarı duvar Güneş’in küçücük bir parçası. Ekrana sığmıyor!' : 'Uzaklaştıkça Güneş’in daha çoğunu görüyoruz.');
      }
      const bak = (ad, soz) => () => {
        dokunulan.add(ad);
        m.soyle(soz);
        if (dokunulan.size === 3) m.gor('sekil');
        if (ad === 'd' && z > 0.96) { m.gor('bul'); m.soyle('Buldun! Üzerinde yaşadığımız Dünya, Güneş’in yanında bu kadar küçük.'); }
      };
      m.dokun(m.sec('#gunes'), bak('g', 'Güneş: top gibi yuvarlak ve çok sıcak. Bize ışık ve ısı verir.'));
      m.dokun(m.sec('#hd'), bak('d', 'Dünya: top gibi yuvarlak. Biz burada yaşıyoruz.'));
      m.dokun(m.sec('#ha'), bak('a', 'Ay: o da top gibi yuvarlak. Dünya’dan küçük.'));
      m.sec('#gunes').setAttribute('aria-label', 'Güneş'); m.sec('#hd').setAttribute('aria-label', 'Dünya'); m.sec('#ha').setAttribute('aria-label', 'Ay');
      surgu.addEventListener('input', yerles);
      yerles();
    },
  });
})(globalThis.Deney);
