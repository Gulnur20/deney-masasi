// Deney Masası çekirdeği: deney listesi ve sahne araçları.
// Her deney kendini D.ekle ile tanıtır:
//   id, sinif, ders, ad, kapak             ana ekranda görünenler (kapak: 120x80 SVG içi)
//   soru, secenekler, dogru                tahmin adımı; dogru: doğru seçeneğin sırası
//   gorev, gozlemler: [[kimlik, yazı]]     deney adımı; sahne her gözlemi m.gor(kimlik) ile işaretler
//   sonuc, konus, gercek, dikkat           sonuç adımı
//   kazanim, not                           öğretmen için
//   kur(m)                                 sahneyi kurar; m: aşağıdaki masa
(function (D) {
  D.deneyler = [];
  D.ekle = x => { D.deneyler.push(x); };
  D.bul = id => D.deneyler.find(x => x.id === id);
  D.kis = (x, a, b) => Math.max(a, Math.min(b, x));
  D.karis = (a, b, t) => a + (b - a) * t;
  // İki rengin arası: [r, g, b] dizileri
  D.renk = (a, b, t) => `rgb(${a.map((x, i) => Math.round(D.karis(x, b[i], D.kis(t, 0, 1)))).join(',')})`;
  // Her açılışta aynı görünen dağınıklık (yaprak, yıldız yerleri)
  D.dagit = (n, tohum = 7) => Array.from({ length: n }, () => [0, 0, 0].map(() => { tohum = (tohum * 16807) % 2147483647; return tohum / 2147483647; }));

  // Sahneyi kurar. bitir() çağrılınca bütün hareketler durur.
  D.masa = function (kok, kumanda, { gor, soyle }) {
    let canli = true, cerceve = 0;
    const m = {
      gor, soyle, svg: null,
      ciz(ic, ad) {
        kok.innerHTML = `<svg class="sahne" viewBox="0 0 1000 560" role="group" aria-label="${ad}">${ic}</svg>`;
        m.svg = kok.firstChild;
        // Ekran sahneden uzun ya da geniş kalırsa kenarlar sahnenin zemin renginde görünsün.
        kok.style.background = /fill="(#\w+)"/.exec(ic)?.[1] ?? '';
        return m.svg;
      },
      sec: s => m.svg.querySelector(s),
      kumanda(html) { kumanda.innerHTML = html; return kumanda; },
      koy(el, x, y, ek = '') { el.konum = { x, y }; el.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) ${ek}`); },
      nokta(e) { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.svg.getScreenCTM().inverse()); return { x: p.x, y: p.y }; },
      // Parmak, fare ya da ok tuşlarıyla sürükleme. Enter bırakır.
      surukle(el, { basla, tasi, birak, one = true }) {
        let tut = null;
        el.classList.add('tut');
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
        // Telefonda parmak hareketi sayfayı kaydırmasın: touch-action SVG parçalarında tek başına yetmiyor.
        el.addEventListener('touchstart', e => { if (!el.dataset.kilit) e.preventDefault(); }, { passive: false });
        el.addEventListener('pointerdown', e => {
          if (tut || el.dataset.kilit) return;
          e.preventDefault();
          if (one && el.nextSibling) el.parentNode.appendChild(el);
          el.setPointerCapture(e.pointerId);
          const n = m.nokta(e);
          tut = { id: e.pointerId, dx: el.konum.x - n.x, dy: el.konum.y - n.y, x: e.clientX, y: e.clientY, yol: 0 };
          el.classList.add('tutuluyor');
          basla?.(n);
        });
        el.addEventListener('pointermove', e => {
          if (tut?.id !== e.pointerId) return;
          const n = m.nokta(e);
          tut.yol = Math.max(tut.yol, Math.hypot(e.clientX - tut.x, e.clientY - tut.y));
          tasi?.(D.kis(n.x + tut.dx, 0, 1000), D.kis(n.y + tut.dy, 0, 560), n);
        });
        const son = e => {
          if (tut?.id !== e.pointerId) return;
          const dokunus = tut.yol < 10; // ekran pikseli
          tut = null;
          el.classList.remove('tutuluyor');
          birak?.(dokunus);
        };
        el.addEventListener('pointerup', son);
        el.addEventListener('pointercancel', son);
        el.addEventListener('keydown', e => {
          if (el.dataset.kilit) return;
          const yon = { ArrowLeft: [-25, 0], ArrowRight: [25, 0], ArrowUp: [0, -25], ArrowDown: [0, 25] }[e.key];
          if (yon) { e.preventDefault(); tasi?.(D.kis(el.konum.x + yon[0], 0, 1000), D.kis(el.konum.y + yon[1], 0, 560), null); }
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); birak?.(false); }
        });
      },
      // Dokunulabilen parça: tıklama ve Enter
      dokun(el, is) {
        el.classList.add('dokun');
        el.setAttribute('tabindex', '0');
        el.setAttribute('role', 'button');
        el.addEventListener('click', is);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); is(); } });
      },
      dongu(is) {
        let once = performance.now();
        const don = simdi => {
          if (!canli) return;
          is(Math.min(0.05, (simdi - once) / 1000), simdi / 1000);
          once = simdi;
          cerceve = requestAnimationFrame(don);
        };
        cerceve = requestAnimationFrame(don);
      },
      bitir() { canli = false; cancelAnimationFrame(cerceve); },
    };
    return m;
  };
  // Birinin seçili olduğu düğme grubu
  D.grup = (ad, veri, liste, secili) => `<div class="grup" role="group" aria-label="${ad}"><span>${ad}</span>${liste.map(([k, y]) => `<button data-${veri}="${k}" aria-pressed="${k === secili}">${y}</button>`).join('')}</div>`;
  D.grupSec = (kok, veri, deger) => kok.querySelectorAll(`[data-${veri}]`).forEach(b => b.setAttribute('aria-pressed', b.dataset[veri] === String(deger)));
})(globalThis.Deney ??= {});
