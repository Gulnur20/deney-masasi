// İki sahne: Dünya kendi çevresinde (24 saat) ve Güneş'in çevresinde (365 gün) döner.
// Dünya kuzey kutbunun üstünden görünür; iki dönüş de saat yönünün tersinedir. İlk sahnede Güneş soldadır.
(function (D) {
  D.ekle({
    id: 'gece', sinif: 4, ders: 'Fen Bilimleri', ad: 'Gece ve Gündüz',
    kapak: '<path fill="#12284c" d="M0 0h120v80H0z"/><circle cx="4" cy="40" r="24" fill="#ffc933"/><circle cx="76" cy="40" r="28" fill="#3b8fd6"/><path d="M62 28q10-8 16 0t-6 12-12-2zM80 46q12-4 14 6t-14 4z" fill="#4fa65b"/><path d="M76 12a28 28 0 0 1 0 56z" fill="#050d1f" opacity=".6"/>',
    soru: 'Gece ve gündüz neden oluşur?', secenekler: ['Güneş, Dünya’nın çevresinde döndüğü için', 'Dünya kendi çevresinde döndüğü için', 'Bulutlar Güneş’i kapattığı için'], dogru: 1,
    gorev: 'Dünya’yı parmağınla çevir. İki hareketini de dene!',
    gozlemler: [['gunduz', 'Türkiye’de öğle vakti olsun.'], ['gece', 'Türkiye’de gece yarısı olsun.'], ['tur', 'Dünya’yı bir tam tur döndür. Kaç saat geçti?'], ['yil', '“Güneş’in çevresinde”ye geç. Bir tam tur kaç gün?']],
    sonuc: 'Dünya kendi çevresinde döner. Güneş’e bakan yarısı gündüz, öbür yarısı gecedir. Bir tam dönüş 24 saat, yani bir gün sürer. Dünya aynı anda Güneş’in çevresinde de dolanır. O tur bir yıl sürer.',
    konus: ['Bizde öğle vakti iken Dünya’nın öbür yarısında ne oluyor?', 'Güneş her gün doğup batıyor gibi görünüyor. Aslında hareket eden kim?', 'Dünya dönmeseydi ne olurdu?'],
    gercek: 'Sınıfı karartın. Bir topa ya da küreye küçük bir kâğıt yapıştırın, fener Güneş olsun. Topu yavaşça çevirin: kâğıt ne zaman aydınlık, ne zaman karanlık?',
    dikkat: 'Feneri gözlere tutmayın.',
    kazanim: 'FB.4.3.3. Dünya’nın hareketlerini gözlemlerine dayanarak tahmin edebilme.',
    not: 'Büyüklük ve uzaklıklar gerçek değildir. Sahne gece ile gündüzün eşit olduğu günlerdeki gibidir; gerçekte sürelerin yıl içinde değişmesi eksen eğikliğindendir. Gece ile gündüzü oluşturan, Dünya’nın kendi çevresinde dönmesidir. Güneş’in çevresindeki tur yaklaşık 365 gün 6 saat sürer; bu turda Dünya kendi çevresinde sahnedekinden çok daha fazla döner. Saatler Güneş’in konumuna göre yaklaşıktır.',
    kur(m) {
      const k = m.kumanda('<div class="grup"><button data-kip="gun" aria-pressed="true">Kendi çevresinde</button><button data-kip="yil" aria-pressed="false">Güneş’in çevresinde</button></div><div class="grup"><button class="ana" data-is="don"></button><button data-is="bas">Baştan başla</button></div>');
      let doner = false, ileri, basa, hizi, yazi;
      const dur = () => { doner = false; k.querySelector('[data-is=don]').textContent = yazi; };
      const kara = '<circle r="165" fill="#3b8fd6"/><g fill="#4fa65b"><path d="M70-50q40-30 60 10t-10 80-60 40-40-50 50-80z"/><path d="M-20-150q50-10 70 20t-20 50-70-10 20-60z"/><path d="M-140-50q30-40 60-10t0 70-50 60-30-60z"/><path d="M-60 90q40-20 60 10t-10 50-60-10 10-50z"/></g><circle r="30" fill="#f4f8fb"/>';
      const uzay = `<path fill="#12284c" d="M0 0h1000v560H0z"/>${D.dagit(60, 31).map(([a, b, c]) => `<circle cx="${a * 1000}" cy="${b * 560}" r="${1 + c * 1.5}" fill="#fff" opacity="${0.25 + c * 0.5}"/>`).join('')}`;
      // Parmağın (ox, oy) çevresinde döndüğü açı kadar ilerletir; derece başına "oran" birim.
      function cevir(el, ox, oy, oran, tus) {
        let son = 0;
        const aci = n => (Math.atan2(n.y - oy, n.x - ox) * 180) / Math.PI;
        m.surukle(el, {
          one: false,
          basla: n => { dur(); son = aci(n); },
          tasi(x, y, n) {
            if (!n) { dur(); ileri(x > el.konum.x || y < el.konum.y ? tus : -tus); return; }
            let f = aci(n) - son; son += f;
            if (f > 180) f -= 360; if (f < -180) f += 360;
            ileri(-f * oran);
          },
        });
      }
      function gunKur() {
        m.ciz(`${uzay}
          <circle cx="-30" cy="290" r="150" fill="#ffc933"/><text x="56" y="300" font-size="30" font-weight="700" text-anchor="middle" style="fill:#12284c">Güneş</text>
          <g stroke="#ffc933" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 15" opacity=".8"><path d="M138 200h100M142 260h70M142 320h70M138 380h100"/></g>
          <g id="dunya">${kara}</g>
          <path d="M400 125a165 165 0 0 1 0 330z" fill="#050d1f" opacity=".62" pointer-events="none"/>
          <g id="igne" pointer-events="none"><circle cx="98" r="10" fill="#fff"/><circle cx="98" r="6" fill="#c92a2e"/><path d="M98 0h48" stroke="#c92a2e" stroke-width="7" stroke-linecap="round"/><circle cx="150" r="14" fill="#c92a2e"/></g>
          <path d="M330 82q70-34 140 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M346 64 328 83l25 9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <text id="turk" font-size="27" font-weight="700" text-anchor="middle" style="fill:#fff;paint-order:stroke;stroke:#12284c;stroke-width:7px">Türkiye</text>
          <clipPath id="pen"><rect x="650" y="90" width="320" height="300" rx="20"/></clipPath>
          <g clip-path="url(#pen)"><rect id="gok" x="650" y="90" width="320" height="300"/><g id="yildiz" fill="#fff">${D.dagit(34, 77).map(([a, b, c]) => `<circle cx="${650 + a * 320}" cy="${90 + b * 200}" r="${1.5 + c * 2}"/>`).join('')}</g><circle id="gun" r="26" fill="#ffd23f"/><path id="cim" d="M650 330q160-40 320 0v70H650z"/><path d="M770 268h86v66h-86z" fill="#f3e2c4"/><path d="M756 272l57-46 57 46z" fill="#b5441c"/><path id="kara" d="M650 330q160-40 320 0v70H650zM770 268h86v44h-86zM756 272l57-46 57 46z" fill="#050d1f"/><path id="isik" d="M786 288h22v22h-22zM820 288h22v22h-22z"/></g>
          <rect x="650" y="90" width="320" height="300" rx="20" fill="none" stroke="#fff" stroke-width="6"/>
          <text x="810" y="70" font-size="28" font-weight="700" text-anchor="middle" style="fill:#fff">Türkiye’de gökyüzü</text><text id="saat" x="810" y="450" font-size="44" font-weight="700" text-anchor="middle" style="fill:#fff"></text><text id="gecen" x="810" y="494" font-size="24" text-anchor="middle" style="fill:#fff"></text>`, 'Güneş, dönen Dünya ve Türkiye’nin gökyüzü');
        const dunya = m.sec('#dunya');
        dunya.konum = { x: 400, y: 290 };
        dunya.setAttribute('aria-label', 'Dünya');
        let t = 7, toplam = 0;
        function ciz() {
          const s = ((t % 24) + 24) % 24, a = 180 - (s - 12) * 15, r = (a * Math.PI) / 180, yuk = Math.sin(((s - 6) / 12) * Math.PI);
          dunya.setAttribute('transform', `translate(400 290) rotate(${a})`); m.sec('#igne').setAttribute('transform', `translate(400 290) rotate(${a})`);
          m.sec('#turk').setAttribute('x', 400 + 205 * Math.cos(r)); m.sec('#turk').setAttribute('y', 298 + 192 * Math.sin(r));
          m.sec('#gok').setAttribute('fill', yuk > 0.3 ? D.renk([140, 200, 240], [120, 200, 245], yuk) : yuk > 0 ? D.renk([240, 160, 96], [140, 200, 240], yuk / 0.3) : D.renk([240, 160, 96], [14, 26, 60], -yuk / 0.3));
          m.sec('#yildiz').setAttribute('opacity', D.kis(-yuk * 3, 0, 1));
          const y = m.sec('#gun'); y.setAttribute('cx', 810 - 145 * Math.cos(((s - 6) / 12) * Math.PI)); y.setAttribute('cy', 325 - 190 * yuk);
          m.sec('#cim').setAttribute('fill', '#6fb350'); m.sec('#kara').setAttribute('opacity', D.kis(-yuk * 2, 0, 0.55)); m.sec('#isik').setAttribute('fill', yuk < -0.05 ? '#ffd23f' : '#8fb7cc');
          m.sec('#saat').textContent = `Saat ${String(Math.floor(s)).padStart(2, '0')}.${String(Math.floor((s % 1) * 60)).padStart(2, '0')}`;
          const gecen = Math.floor(Math.abs(toplam) + 0.01);
          m.sec('#gecen').textContent = gecen >= 24 ? `${Math.floor(gecen / 24)} tam gün geçti` : `${gecen} saat döndü`;
          if (Math.abs(s - 12) < 0.8) m.gor('gunduz');
          if (s > 23.2 || s < 0.8) m.gor('gece');
          if (Math.abs(toplam) >= 24) m.gor('tur');
          m.soyle(yuk > 0.2 ? 'Türkiye Güneş’e bakıyor: gündüz.' : yuk < -0.2 ? 'Türkiye Güneş’e bakmıyor: gece.' : s < 12 ? 'Türkiye aydınlığa çıkıyor: sabah oluyor.' : 'Türkiye karanlığa giriyor: akşam oluyor.');
        }
        yazi = 'Dünya’yı döndür'; hizi = 1.6;
        ileri = x => { t += x; toplam += x; ciz(); };
        basa = () => { t = 7; toplam = 0; ciz(); };
        cevir(dunya, 400, 290, 1 / 15, 1);
        ciz();
      }
      function yilKur() {
        const GX = 350, GY = 285, R = 200, YIL = 365;
        m.ciz(`${uzay}
          <circle cx="${GX}" cy="${GY}" r="${R}" fill="none" stroke="#8fb0d6" stroke-width="4" stroke-dasharray="4 13" stroke-linecap="round"/>
          <path id="iz" fill="none" stroke="#ffd23f" stroke-width="8" stroke-linecap="round"/>
          <circle cx="${GX}" cy="${GY}" r="72" fill="#ffc933"/><text x="${GX}" y="${GY + 10}" font-size="28" font-weight="700" text-anchor="middle" style="fill:#12284c">Güneş</text>
          <path d="M${GX + 115} ${GY + 32}A120 120 0 0 0 ${GX + 115} ${GY - 32}m-19 14 17-20 20 17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <g id="dunya"><circle r="70" fill="transparent"/><g id="kure">${kara}<circle cx="98" r="24" fill="#c92a2e" stroke="#fff" stroke-width="8"/></g><path id="golge" d="M0-46a46 46 0 0 1 0 92z" fill="#050d1f" opacity=".62"/></g>
          <text x="800" y="150" font-size="28" text-anchor="middle" style="fill:#fff">Geçen süre</text><text id="gun" x="800" y="225" font-size="64" font-weight="700" text-anchor="middle" style="fill:#fff"></text><text id="yil" x="800" y="280" font-size="34" font-weight="700" text-anchor="middle" style="fill:#ffd23f"></text>
          <g font-size="24" text-anchor="middle"><text x="800" y="390" style="fill:#fff">Dünya dolanırken kendi</text><text x="800" y="422" style="fill:#fff">çevresinde de döner:</text><text x="800" y="454" style="fill:#fff">her gün bir kez.</text></g>`, 'Güneş’in çevresinde dolanan Dünya');
        const dunya = m.sec('#dunya');
        dunya.setAttribute('aria-label', 'Dünya');
        let gun = 0;
        function ciz() {
          const tur = gun / YIL, r = -tur * 2 * Math.PI, x = GX + R * Math.cos(r), y = GY + R * Math.sin(r);
          m.koy(dunya, x, y);
          // Gerçekte 365 dönüş gözle seçilemez; sahnede bir turda 24 kez döner.
          m.sec('#kure').setAttribute('transform', `scale(.28) rotate(${(-tur * 24 * 360) % 360})`);
          m.sec('#golge').setAttribute('transform', `rotate(${-tur * 360})`);
          const pay = D.kis(tur, 0, 1), u = -pay * 2 * Math.PI;
          m.sec('#iz').setAttribute('d', pay <= 0 ? '' : pay >= 1 ? `M${GX + R} ${GY}A${R} ${R} 0 1 0 ${GX - R} ${GY}A${R} ${R} 0 1 0 ${GX + R} ${GY}` : `M${GX + R} ${GY}A${R} ${R} 0 ${pay > 0.5 ? 1 : 0} 0 ${GX + R * Math.cos(u)} ${GY + R * Math.sin(u)}`);
          const tam = Math.floor(tur + 1e-6);
          m.sec('#gun').textContent = `${Math.max(0, Math.floor(gun + 0.01))} gün`;
          m.sec('#yil').textContent = tam >= 1 ? `${tam} yıl geçti!` : '';
          if (tam >= 1) m.gor('yil');
          m.soyle(gun < -5 ? 'Dünya ok yönünde dolanır. Öbür yöne çevir.' : tam >= 1 ? 'Dünya, Güneş’in çevresinde bir turu 365 günde tamamladı: bir yıl!' : 'Dünya’yı tut, ok yönünde Güneş’in çevresinde dolandır.');
        }
        yazi = 'Dünya’yı dolandır'; hizi = 30;
        ileri = x => { gun += x; ciz(); };
        basa = () => { gun = 0; ciz(); };
        cevir(dunya, GX, GY, YIL / 360, 5);
        ciz();
      }
      function kip(x) { D.grupSec(k, 'kip', x); if (x === 'gun') gunKur(); else yilKur(); dur(); }
      k.addEventListener('click', e => {
        const b = e.target.closest('button'), is = b?.dataset.is;
        if (b?.dataset.kip) kip(b.dataset.kip);
        if (is === 'don') { if (doner) dur(); else { doner = true; k.querySelector('[data-is=don]').textContent = 'Durdur'; } }
        if (is === 'bas') { dur(); basa(); }
      });
      m.dongu(dt => { if (doner) ileri(dt * hizi); });
      kip('gun');
    },
  });
})(globalThis.Deney);
