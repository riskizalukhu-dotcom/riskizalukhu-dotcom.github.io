/* Sinkron dari Z Company Hub: isi diambil dari data/profil.json (sumber yang sama dengan CV dan LinkedIn).
   Kalau file gagal dimuat, halaman tetap menampilkan isi statis bawaan. */
(function () {
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  fetch('data/profil.json', {cache: 'no-store'}).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.en || !d.en.ai) return;
    var ai = d.en.ai;
    var eb = document.querySelector('.hero .eyebrow'); if (eb && ai.headline) eb.textContent = ai.headline;
    var ol = document.querySelector('#experience ol');
    if (ol && ai.pengalaman && ai.pengalaman.length) {
      ol.innerHTML = '';
      ai.pengalaman.forEach(function (x, i) {
        var li = el('li', i === 0 ? 'core-role' : '');
        var sp = el('span'); var b = el('strong', '', x.judul); sp.appendChild(b);
        if (x.org) sp.appendChild(document.createTextNode(' · ' + x.org));
        if (x.poin && x.poin[0]) { sp.appendChild(document.createElement('br')); sp.appendChild(el('small', '', x.poin[0])); }
        li.appendChild(sp); li.appendChild(el('time', '', x.periode));
        ol.appendChild(li);
      });
    }
    // Tautan CV: dua versi (AI dan Riset & Museum), dua bahasa
    var dd = document.querySelector('#availability a[href="cv.pdf"]');
    if (dd) dd.textContent = 'AI Data Evaluator CV (PDF)';
    if (dd && !document.getElementById('cv-lain')) {
      var box = el('span', ''); box.id = 'cv-lain';
      [['cv-heritage.pdf', 'Research & Heritage CV'], ['cv-id.pdf', 'CV (Bahasa Indonesia)'], ['cv-heritage-id.pdf', 'CV Riset & Museum (ID)']].forEach(function (c) {
        box.appendChild(document.createElement('br'));
        var a = el('a', '', c[1]); a.href = c[0]; a.setAttribute('download', 'Riski_Syukri_Zalukhu_' + c[0].replace('.pdf', '') + '.pdf'); box.appendChild(a);
      });
      dd.parentNode.appendChild(box);
    }
    var upd = document.querySelector('#experience .intro');
    if (upd && d.diperbarui) upd.appendChild(document.createTextNode(' Last synced ' + d.diperbarui.slice(0, 10) + '.'));
  }).catch(function () {});
})();
