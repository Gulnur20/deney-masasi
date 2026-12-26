// Yukarıdan görünen bir bahçe: yukarısı kuzey. Güneş sabah doğuda, öğle güneyde, akşam batıda (Türkiye'deki gibi).
(function (D) {
  const cocuk = '<path d="M-20 2-86 2" stroke="#3b8fd6" stroke-width="24" stroke-linecap="round"/><path d="M20 2 86 2" stroke="#c92a2e" stroke-width="24" stroke-linecap="round"/><circle cx="-92" cy="2" r="13" fill="#f0c39a"/><circle cx="92" cy="2" r="13" fill="#f0c39a"/><ellipse rx="42" ry="25" fill="#ffd23f"/><path d="M-10-26 0-46l10 20z" fill="#f0c39a"/><circle r="28" fill="#4a2f1f"/>';
  D.ekle({
    id: 'yon', sinif: 2, ders: 'Hayat Bilgisi', ad: 'Güneşle Yön Bul',
    kapak: '<path fill="#9fd07f" d="M0 0h120v80H0z"/><circle cx="104" cy="40" r="13" fill="#ffd23f" stroke="#fff" stroke-width="3"/><g transform="translate(50 42) scale(.38)">' + cocuk + '</g><path d="M50 18V8m-6 5 6-7 6 7" fill="none" stroke="#10324a" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>',
    soru: 'Sabah Güneş’in doğduğu yer hangi yöndür?', secenekler: ['Kuzey', 'Doğu', 'Batı'], dogru: 1,
    gorev: 'Tabelalar kapalı. Yönleri Güneş’e bakarak bul!',
    gozlemler: [['dogu', 'Saati sabaha getir. Güneş nerede?'], ['bati', 'Saati akşama getir. Güneş şimdi nerede?'], ['kuzey', 'Sabah, kırmızı sağ kolu Güneş’e uzat. Önün neresi?'], ['golge', 'Öğle vakti gölge nereye düşüyor?']],
    sonuc: 'Güneş doğudan doğar, batıdan batar. Sabah sağ kolumuzu Güneş’e uzatırsak önümüz kuzey, arkamız güney olur.',
    konus: ['Sınıfımızın penceresi hangi yöne bakıyor? Güneş ne zaman giriyor?', 'Hava bulutluysa yönümüzü nasıl bulabiliriz?', 'Gece yönümüzü hangi yıldız gösterir?'],
    gercek: 'Güneşli bir sabah bahçeye çıkın. Sağ kolunuzu Güneş’in doğduğu yöne uzatın ve önünüzü tebeşirle “Kuzey” diye işaretleyin. Öğle vakti bir çubuğun gölgesiyle karşılaştırın.',
    dikkat: 'Güneş’e doğrudan bakmayın. Yönünü gölgenizden de anlayabilirsiniz.',
    kazanim: 'HB.2.5.2. Doğadan yararlanarak yönünü belirleyebilme.',
    not: 'Güneş tam doğudan yalnızca 21 Mart ve 23 Eylül dolaylarında doğar; öbür günlerde biraz kuzeye ya da güneye kayar. Bu yüzden yöntem yaklaşık sonuç verir. Gece Kutup Yıldızı kuzeyi gösterir.',
    kur(m) {
      const tabela = (id, ad, x, y) => `<g id="t-${id}" transform="translate(${x} ${y})"><rect x="-62" y="-25" width="124" height="50" rx="10" fill="#10324a"/><text y="10" font-size="28" font-weight="700" text-anchor="middle" style="fill:#fff" data-ad="${ad}">?</text></g>`;
      m.ciz(`<path fill="#9fd07f" d="M0 0h1000v560H0z"/><g fill="#8cc26c">${D.dagit(60, 3).map(([a, b, c]) => `<ellipse cx="${a * 1000}" cy="${b * 560}" rx="${10 + c * 16}" ry="5"/>`).join('')}</g><rect id="aksam" x="-600" y="-400" width="2200" height="1400" fill="#e0702a" opacity="0"/>
        <path d="M145 230A355 265 0 0 0 855 230" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 14" stroke-linecap="round"/>
        <path id="golge" stroke="#2c4a2a" stroke-width="22" stroke-linecap="round" opacity=".45"/>
        ${tabela('kuzey', 'Kuzey', 500, 40)}${tabela('guney', 'Güney', 500, 420)}${tabela('dogu', 'Doğu', 925, 140)}${tabela('bati', 'Batı', 75, 140)}
        <g id="cocuk">${cocuk}</g><g id="gunes"><circle r="42" fill="#ffd23f" stroke="#fff" stroke-width="6"/></g>
        <text id="saat" x="30" y="538" font-size="32" font-weight="700"></text>`, 'Yukarıdan görünen bahçe');
      const k = m.kumanda('<div class="grup"><button data-don="-90">↶ Sola dön</button><button data-don="90">Sağa dön ↷</button></div><label class="surgu">Sabah<input type="range" id="t" min="6" max="18" step=".25" value="9" aria-label="Günün saati">Akşam</label>');
      const surgu = k.querySelector('#t'), acik = new Set();
      let yon = 180, gorunen = 180;
      const ac = (id, ilk) => { if (acik.has(id)) return; acik.add(id); const t = m.sec(`#t-${id} text`); t.textContent = t.dataset.ad; if (ilk) m.gor(ilk); };
      function bak() {
        const t = Number(surgu.value), a = ((t - 6) / 12) * Math.PI, x = 500 + 355 * Math.cos(a), y = 230 + 265 * Math.sin(a);
        m.sec('#gunes').setAttribute('transform', `translate(${x} ${y})`);
        const boy = 75 + 95 * (Math.abs(t - 12) / 6), u = Math.hypot(x - 500, y - 230), gx = (500 - x) / u, gy = (230 - y) / u;
        m.sec('#golge').setAttribute('d', `M500 230l${gx * boy} ${gy * boy}`);
        m.sec('#aksam').setAttribute('opacity', Math.max(0, Math.abs(t - 12) - 3.5) * 0.09);
        m.sec('#saat').textContent = `Saat ${Math.floor(t)}.${String((t % 1) * 60).padStart(2, '0')}`;
        const y4 = ((yon % 360) + 360) % 360;
        if (t <= 7) {
          ac('dogu', 'dogu');
          if (y4 === 0) { ac('kuzey', 'kuzey'); ac('guney'); m.soyle('Sağ kolun doğuda: önün kuzey, arkan güney, sol kolun batı!'); } else m.soyle('Sabah: Güneş doğuyor. Burası doğu! Şimdi dön, kırmızı sağ kolunu Güneş’e uzat.');
        } else if (t >= 17) { ac('bati', 'bati'); m.soyle('Akşam: Güneş batıyor. Burası batı!'); }
        else if (Math.abs(t - 12) <= 0.5) { m.gor('golge'); m.soyle(`Öğle: gölge en kısa hâlinde. ${acik.has('kuzey') ? 'Güneş’in tam tersine, kuzeye düşüyor.' : 'Güneş’in tam tersine düşüyor. Orası hangi yön?'}`); }
        else m.soyle(t < 12 ? 'Güneş yükseliyor, gölge kısalıyor.' : 'Güneş alçalıyor, gölge uzuyor.');
      }
      surgu.addEventListener('input', bak);
      k.addEventListener('click', e => { const d = e.target.closest('[data-don]'); if (d) { yon += Number(d.dataset.don); bak(); } });
      m.dongu(dt => { gorunen += (yon - gorunen) * Math.min(1, dt * 9); m.sec('#cocuk').setAttribute('transform', `translate(500 230) rotate(${gorunen})`); });
      bak();
    },
  });
})(globalThis.Deney);
