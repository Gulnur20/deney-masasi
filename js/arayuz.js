// Ekranlar. Adresin # kısmı: #/ ana ekran, #/miknatis soru ve tahmin, #/miknatis/deney, #/miknatis/sonuc
(function (D) {
  const ekran = document.getElementById('ekran');
  const ADIM = [['', 'Tahmin et'], ['deney', 'Dene'], ['sonuc', 'Konuş']];
  // İşaretlenen gözlemler; hiçbir yere kaydedilmez.
  const gorulen = {};
  const gordu = d => gorulen[d.id] ??= new Set();
  let masa = null;

  const GERI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const LOGO = '<img src="simge.svg" alt="" width="64" height="64">';
  const SES = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const TIK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 5 5L20 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Türkçe ses yalnızca cihazda varsa kullanılır.
  const turkce = () => globalThis.speechSynthesis?.getVoices().find(v => v.lang.toLowerCase().startsWith('tr'));
  const dinle = metin => `<button class="dinle" data-oku="${metin.replace(/"/g, '&quot;')}" aria-label="Sesli oku" ${turkce() ? '' : 'hidden'}>${SES}</button>`;
  globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => { if (turkce()) document.querySelectorAll('.dinle').forEach(b => { b.hidden = false; }); });
  function oku(metin) {
    speechSynthesis.cancel();
    const s = new SpeechSynthesisUtterance(metin);
    s.voice = turkce(); s.lang = 'tr-TR'; s.rate = 0.9;
    speechSynthesis.speak(s);
  }

  function anaCiz() {
    document.title = 'Deney Masası';
    ekran.innerHTML = `<header class="giris"><h1 tabindex="-1">${LOGO}Deney Masası</h1><p>Önce tahmin et, sonra dene, sonunda konuş.</p></header>
      <div class="siniflar">${[1, 2, 3, 4].map(s => {
        const l = D.deneyler.filter(d => d.sinif === s);
        return `<section class="sinif s${s}"><h2><b>${s}</b>. sınıf <small>${l[0].ders}</small></h2><div class="kartlar">${l.map(d => `<a class="kart" href="#/${d.id}"><svg viewBox="0 0 120 80" aria-hidden="true">${d.kapak}</svg><span>${d.ad}</span></a>`).join('')}</div></section>`;
      }).join('')}</div>
      <details class="ogretmen"><summary>Öğretmenler için: nasıl kullanılır?</summary><ol><li><b>Tahmin et:</b> Soruyu okuyun. Çocuklar tahminini ve nedenini söylesin.</li><li><b>Dene:</b> Bir öğrenci tahtaya kalkıp deneyi yapsın. Sağdaki gözlemler yapıldıkça işaretlenir.</li><li><b>Konuş:</b> Tahminlerle sonucu karşılaştırın, soruları tartışın.</li></ol><p>Hiçbir bilgi kaydedilmez ve gönderilmez. Konular Türkiye Yüzyılı Maarif Modeli Hayat Bilgisi ve Fen Bilimleri programlarından seçildi; bu site Bakanlığın resmî bir yayını değildir.</p></details>`;
  }

  // Ok bir önceki adıma, ilk adımda ana ekrana götürür; logo hep ana ekrana.
  const onceki = (d, adim) => (adim === 'sonuc' ? `#/${d.id}/deney` : adim === 'deney' ? `#/${d.id}` : '#/');
  const ust = (d, adim) => `<header class="ust s${d.sinif}"><a class="geri" href="${onceki(d, adim)}" aria-label="Bir adım geri" title="Bir adım geri">${GERI}</a><a class="logo" href="#/" aria-label="Ana ekran" title="Ana ekran">${LOGO}<span>Ana ekran</span></a><h1 tabindex="-1">${d.ad} <small>${d.sinif}. sınıf</small></h1><nav aria-label="Adımlar">${ADIM.map(([a, y], i) => `<a href="#/${d.id}${a ? `/${a}` : ''}" ${a === adim ? 'aria-current="step"' : ''}><b>${i + 1}</b><span>${y}</span></a>`).join('')}</nav></header>`;

  function soruCiz(d) {
    ekran.innerHTML = `${ust(d, '')}<div class="soru"><h2>${d.soru} ${dinle(`${d.soru} ${d.secenekler.join('. ')}`)}</h2><p class="yonerge">Sence hangisi? Neden öyle düşünüyorsun?</p>
      <ul class="secenekler">${d.secenekler.map((s, i) => `<li><span class="harf">${'ABCD'[i]}</span><span class="yazi">${s}</span></li>`).join('')}</ul>
      <div class="dip"><a class="btn" href="#/${d.id}/deney">Hadi deneyelim</a></div></div>`;
  }

  function deneyCiz(d) {
    const g = gordu(d);
    g.clear();
    ekran.innerHTML = `${ust(d, 'deney')}<div class="deney"><div class="sahne-kutu"><div id="sahne"></div><p class="soz" id="soz" role="status"></p></div>
      <aside class="yan"><h2>${d.gorev} ${dinle(d.gorev)}</h2><ul class="gozlemler">${d.gozlemler.map(([k, y]) => `<li data-gozlem="${k}"><i>${TIK}</i><span>${y}</span></li>`).join('')}</ul><a class="btn" id="bitti" href="#/${d.id}/sonuc">Konuşalım</a></aside>
      <div class="kumanda" id="kumanda"></div></div>`;
    const soz = document.getElementById('soz');
    masa = D.masa(document.getElementById('sahne'), document.getElementById('kumanda'), {
      soyle(t) { if (soz.textContent !== t) soz.textContent = t; },
      gor(k) {
        if (g.has(k)) return;
        g.add(k);
        document.querySelector(`[data-gozlem="${k}"]`).classList.add('oldu');
        if (g.size === d.gozlemler.length) document.getElementById('bitti').classList.add('hazir');
      },
    });
    d.kur(masa);
  }

  function sonucCiz(d) {
    ekran.innerHTML = `${ust(d, 'sonuc')}<div class="sonuc"><section class="cevap"><h2>${d.sonuc} ${dinle(d.sonuc)}</h2>
        <p class="hatirla">${d.soru}</p><ul class="cevaplar">${d.secenekler.map((s, i) => `<li class="${i === d.dogru ? 'dogru' : ''}"><i>${i === d.dogru ? TIK : ''}</i>${s}</li>`).join('')}</ul></section>
      <section class="konus"><h3>Konuşalım</h3><ul>${d.konus.map(x => `<li>${x}</li>`).join('')}</ul></section>
      <section class="gercek"><h3>Gerçekten yapalım</h3><p>${d.gercek}</p>${d.dikkat ? `<p class="dikkat"><b>Dikkat:</b> ${d.dikkat}</p>` : ''}</section>
      <details class="ogretmen"><summary>Öğretmen için</summary><p><b>Öğrenme çıktısı:</b> ${d.kazanim}</p><p>${d.not}</p></details>
      <div class="dip"><a class="btn sade" href="#/${d.id}/deney">Yeniden dene</a><a class="btn" href="#/">Başka deney seç</a></div></div>`;
  }

  function yonlendir() {
    masa?.bitir();
    masa = null;
    globalThis.speechSynthesis?.cancel();
    const [id, adim = ''] = location.hash.replace(/^#\/?/, '').split('/'), d = D.bul(id);
    document.body.dataset.ekran = d ? adim || 'soru' : 'ana';
    if (d) document.title = `${d.ad} · Deney Masası`;
    if (!d) anaCiz(); else if (adim === 'deney') deneyCiz(d); else if (adim === 'sonuc') sonucCiz(d); else soruCiz(d);
    window.scrollTo(0, 0);
    ekran.querySelector('h1')?.focus({ preventScroll: true });
  }
  ekran.addEventListener('click', e => {
    const b = e.target.closest('[data-oku]');
    if (b) oku(b.dataset.oku);
  });
  window.addEventListener('hashchange', yonlendir);
  yonlendir();
})(globalThis.Deney);
