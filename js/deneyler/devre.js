(function (D) {
  // Parçalar: devredeki yeri, tepsideki yeri, çizimi (0,0 merkezli)
  const PARCA = {
    ampul: { ad: 'Ampul', yer: [500, 130], ev: [95, 150], c: '<path d="M-62 34h34M28 34h34" stroke="#c46a35" stroke-width="10"/><circle class="isik" cy="-22" r="74" fill="#ffd23f" opacity="0"/><path class="cam" d="M-18 18q0-14-12-26a38 38 0 1 1 60 0q-12 12-12 26z" fill="#eef5f8" stroke="#48647a" stroke-width="4"/><path d="M-10 16-14-18l8 10 6-10 6 10 8-10-4 34" fill="none" stroke="#c46a35" stroke-width="4" stroke-linejoin="round"/><path d="M-19 18h38v24h-38z" fill="#8b99a3"/><path d="M-32 42h64v10h-64z" fill="#33383d"/>', dy: -34 },
    pil: { ad: 'Pil', yer: [500, 430], ev: [95, 400], c: '<path d="M-86 0h30M56 0h30" stroke="#c46a35" stroke-width="10"/><path d="M-60-28h104v56H-60z" fill="#2b2f33"/><path d="M10-28h34v56H10z" fill="#d98e32"/><path d="M44-12h12v24H44z" fill="#9aa4ab"/><path d="M-44 0h18M18 0h18M27-9V9" stroke="#fff" stroke-width="5"/>', dy: 0 },
    anahtar: { ad: 'Anahtar', yer: [750, 280], ev: [905, 150], c: '<path d="M0-72v32M0 40v32" stroke="#c46a35" stroke-width="10"/><rect x="-26" y="-56" width="52" height="112" rx="10" fill="#e8dcc6" stroke="#8a6236" stroke-width="4"/><circle cy="-36" r="9" fill="#737d85"/><circle cy="36" r="9" fill="#737d85"/><path class="kol" d="M0 36V-40" stroke="#c92a2e" stroke-width="12" stroke-linecap="round" transform="rotate(42 0 36)"/>', dy: 0 },
    kablo: { ad: 'Kablo', yer: [250, 280], ev: [905, 400], c: '<path d="M0-72v14M0 58v14" stroke="#c46a35" stroke-width="10"/><path d="M0-58q26 28 0 58t0 58" fill="none" stroke="#c92a2e" stroke-width="13" stroke-linecap="round"/>', dy: 0 },
  };
  D.ekle({
    id: 'devre', sinif: 4, ders: 'Fen Bilimleri', ad: 'Ampulü Yak',
    kapak: '<path fill="#d9e6ef" d="M0 0h120v80H0z"/><path d="M30 62h60V26H72M48 26H30v36" fill="none" stroke="#c92a2e" stroke-width="5"/><circle cx="60" cy="22" r="19" fill="#ffd23f"/><path d="M53 30h14v10H53z" fill="#8b99a3"/><path d="M42 54h30v16H42z" fill="#2b2f33"/><path d="M62 54h10v16H62z" fill="#d98e32"/>',
    soru: 'Ampul ne zaman yanar?', secenekler: ['Pilin bir ucuna tek kablo değince', 'Pilden çıkıp pile dönen yol kesiksiz olunca', 'Ampul pilin yanında durunca'], dogru: 1,
    gorev: 'Parçaları yerine sürükle ya da üstüne dokun. Ampulü yak!',
    gozlemler: [['tak', 'Dört parçayı boş yerlere tak.'], ['yak', 'Anahtara dokun, ampulü yak.'], ['kes', 'Ampul yanarken bir parçayı çıkar. Ne oldu?']],
    sonuc: 'Ampulün yanması için elektriğin yolu kesiksiz olmalıdır: pilden çıkar, ampulden geçer, pile döner. Yol bir yerden kesilirse ampul söner.',
    konus: ['Ampul yanmıyorsa nereleri kontrol ederiz?', 'Anahtar kapanınca ampul yandı. Peki anahtar aslında ne yapıyor?', 'Anahtar olmasaydı ne olurdu?'],
    gercek: '1,5 voltluk bir pil, küçük bir ampul, bir anahtar ve iki üç kabloyla aynı devreyi kurun. Yanmazsa yolu parmağınızla izleyip kesik yeri bulun.',
    dikkat: 'Prizlere asla dokunmayın ve hiçbir şey sokmayın. Deneyler yalnızca küçük pillerle yapılır. Pilin iki ucunu doğrudan kabloyla birleştirmeyin, ısınır.',
    kazanim: 'FB.4.6.1. Basit bir elektrik devresi kurmaya ilişkin bilimsel olarak sorgulayabilme.',
    not: 'Günlük dilin tersine, “anahtar kapalı” devrenin tamamlandığı, “anahtar açık” devrenin kesildiği durumdur. Kolun hareketini göstererek bu farkı konuşun.',
    kur(m) {
      m.ciz(`<path fill="#d9e6ef" d="M0 0h1000v560H0z"/><rect x="190" y="30" width="620" height="500" rx="26" fill="#fff"/><g fill="#eef4f7"><rect x="14" y="30" width="162" height="500" rx="20"/><rect x="824" y="30" width="162" height="500" rx="20"/></g>
        <path id="tel" d="M438 130H250V208M250 352V430H414M586 430H750V352M750 208V130H562" fill="none" stroke="#c92a2e" stroke-width="13" stroke-linejoin="round"/>
        
        ${Object.entries(PARCA).map(([k, p]) => `<g class="bos" data-k="${k}" transform="translate(${p.yer[0]} ${p.yer[1]})"><rect x="-68" y="-46" width="136" height="92" rx="14" fill="none" stroke="#8ba2b0" stroke-width="4" stroke-dasharray="10 9" ${k === 'anahtar' || k === 'kablo' ? 'transform="rotate(90)"' : ''}/><text y="8" font-size="20" text-anchor="middle">${p.ad}</text></g>`).join('')}
        <text id="durum" x="500" y="290" font-size="38" font-weight="700" text-anchor="middle"></text>
        <g>${Object.entries(PARCA).map(([k, p]) => `<g class="parca" data-k="${k}" aria-label="${p.ad}"><rect x="-70" y="-66" width="140" height="132" fill="transparent"/><g transform="translate(0 ${p.dy})">${p.c}</g><text class="ad" y="${k === 'anahtar' || k === 'kablo' ? 100 : 56}" font-size="24" text-anchor="middle">${p.ad}</text></g>`).join('')}</g><path id="akim" d="M586 430H750V130H250V222q26 28 0 58t0 58V430H414" fill="none" stroke="#ffd23f" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 26" pointer-events="none" opacity="0"/>`, 'Elektrik devresi');
      const k = m.kumanda('<div class="grup"><button class="ana" data-is="anahtar">Anahtarı kapat</button><button data-is="bas">Baştan başla</button></div>');
      const takili = new Set();
      let kapali = false, yaniyor = false, kayma = 0;
      const el = ad => m.sec(`.parca[data-k="${ad}"]`);
      function durum(soz) {
        const once = yaniyor;
        yaniyor = takili.size === 4 && kapali;
        for (const [ad] of Object.entries(PARCA)) { m.sec(`.bos[data-k="${ad}"]`).style.display = takili.has(ad) ? 'none' : ''; el(ad).querySelector('.ad').style.display = takili.has(ad) ? 'none' : ''; }
        m.sec('.kol').setAttribute('transform', kapali ? '' : 'rotate(42 0 36)');
        m.sec('.isik').setAttribute('opacity', yaniyor ? 0.55 : 0); m.sec('.cam').setAttribute('fill', yaniyor ? '#fff3a8' : '#eef5f8');
        m.sec('#akim').setAttribute('opacity', yaniyor ? 1 : 0);
        m.sec('#durum').textContent = yaniyor ? 'Yol tamam!' : '';
        const b = k.querySelector('[data-is=anahtar]');
        b.textContent = kapali ? 'Anahtarı aç' : 'Anahtarı kapat'; b.disabled = !takili.has('anahtar');
        if (takili.size === 4) m.gor('tak');
        if (yaniyor) { m.gor('yak'); m.soyle('Ampul yandı! Elektrik pilden çıkıp ampulden geçiyor ve pile dönüyor.'); return; }
        if (once && takili.size < 4) { m.gor('kes'); m.soyle('Yol kesildi, ampul söndü!'); return; }
        const eksik = Object.keys(PARCA).filter(x => !takili.has(x)).map(x => PARCA[x].ad.toLocaleLowerCase('tr'));
        m.soyle(soz || (!eksik.length ? 'Bütün parçalar yerinde ama anahtar açık: yol orada kesik. Anahtara dokun.' : eksik.length === 4 ? 'Bir parçayı boş yerine sürükle ya da parçaya dokun.' : `Yol hâlâ kesik. Eksik: ${eksik.join(', ')}.`));
      }
      const yerGoster = (ad, x) => { const r = m.sec(`.bos[data-k="${ad}"] rect`); r.setAttribute('fill', x ? '#ffe88a' : 'none'); r.setAttribute('stroke', x ? '#c92a2e' : '#8ba2b0'); };
      const cevir = () => { if (takili.has('anahtar')) { kapali = !kapali; durum(); } };
      const eve = ad => { takili.delete(ad); m.koy(el(ad), ...PARCA[ad].ev); if (ad === 'anahtar') kapali = false; };
      for (const [ad, p] of Object.entries(PARCA)) {
        const e = el(ad);
        m.koy(e, ...p.ev);
        m.surukle(e, {
          basla() { if (!takili.has(ad)) yerGoster(ad, true); },
          tasi(x, y) { m.koy(e, x, y); if (takili.has(ad) && Math.hypot(x - p.yer[0], y - p.yer[1]) > 45) { takili.delete(ad); durum(); } },
          birak(dokunus) {
            yerGoster(ad, false);
            // Dokununca tepsideki parça yerine gider, takılı parça tepsiye döner; anahtar açılıp kapanır.
            if (dokunus) {
              if (!takili.has(ad)) { takili.add(ad); m.koy(e, ...p.yer); durum(); } else if (ad === 'anahtar') { m.koy(e, ...p.yer); cevir(); } else { eve(ad); durum(); }
              return;
            }
            const { x, y } = e.konum, yakin = Object.entries(PARCA).find(([, q]) => Math.hypot(q.yer[0] - x, q.yer[1] - y) < 125);
            if (yakin?.[0] === ad) { takili.add(ad); m.koy(e, ...p.yer); durum(); } else { eve(ad); durum(yakin && `Burası ${PARCA[yakin[0]].ad.toLocaleLowerCase('tr')} yeri. ${p.ad} için başka boşluk var.`); }
          },
        });
      }
      k.addEventListener('click', e => { const is = e.target.closest('button')?.dataset.is; if (is === 'anahtar') cevir(); if (is === 'bas') { yaniyor = false; Object.keys(PARCA).forEach(eve); durum(); } });
      m.dongu(dt => { if (yaniyor) { kayma -= 90 * dt; m.sec('#akim').setAttribute('stroke-dashoffset', kayma); } });
      durum();
    },
  });
})(globalThis.Deney);
