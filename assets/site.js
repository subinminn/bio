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
