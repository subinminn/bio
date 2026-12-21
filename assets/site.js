// "More news" toggle on the About page: the first 5 news items are always shown.
(function () {
  var news = document.getElementById('news');
  var btn = news && news.querySelector('.more-btn');
  if (!btn) return;
  if (news.querySelectorAll('.pub-item').length <= 5) { btn.hidden = true; return; }
  btn.addEventListener('click', function () {
    var open = news.classList.toggle('show-all');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? '− Show less' : '+ More news';
  });
})();

// Public visitor counter (GoatCounter). Stays hidden if the counts can't be loaded.
(function () {
  var el = document.getElementById('visits');
  if (!el || !window.fetch) return;
  var base = 'https://subinmin.goatcounter.com/counter/TOTAL.json';
  var d = new Date();
  var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function get(url) {
    return fetch(url).then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (j) { return j.count; });
  }
  Promise.all([get(base + '?start=' + today), get(base)]).then(function (c) {
    el.textContent = 'Visitors: ' + c[0] + ' today · ' + c[1] + ' total';
    el.hidden = false;
  }).catch(function () {});
})();

// CV page: render the PDF inline with PDF.js so the preview works on phones too.
(function () {
  var box = document.getElementById('cv-viewer');
  if (!box) return;
  var src = box.getAttribute('data-src');
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  function fail() {
    box.innerHTML = '<p class="cv-status">The preview could not be loaded. <a href="' + src + '" target="_blank" rel="noopener">Open the CV (PDF)</a>.</p>';
  }
  var s = document.createElement('script');
  s.src = PDFJS + 'pdf.min.js';
  s.onerror = fail;
  s.onload = function () {
    var lib = window.pdfjsLib;
    if (!lib) return fail();
    lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js';
    lib.getDocument(src).promise.then(function (pdf) {
      box.innerHTML = '';
      var width = box.clientWidth || 800;
      var ratio = Math.min(window.devicePixelRatio || 1, 2);
      var chain = Promise.resolve();
      for (var n = 1; n <= pdf.numPages; n++) {
        (function (n) {
          var canvas = document.createElement('canvas');
          canvas.setAttribute('aria-label', 'CV page ' + n);
          box.appendChild(canvas);
          chain = chain.then(function () { return pdf.getPage(n); }).then(function (page) {
            var vp = page.getViewport({ scale: 1 });
            var scale = (width / vp.width) * ratio;
            var v = page.getViewport({ scale: scale });
            canvas.width = Math.floor(v.width);
            canvas.height = Math.floor(v.height);
            return page.render({ canvasContext: canvas.getContext('2d'), viewport: v }).promise;
          });
        })(n);
      }
      return chain;
    }).catch(fail);
  };
  document.head.appendChild(s);
})();

// Footer copyright year: always show the current year (2026 stays in the HTML as a fallback).
(function () {
  var y = String(new Date().getFullYear());
  document.querySelectorAll('.foot .year').forEach(function (el) { el.textContent = y; });
})();
