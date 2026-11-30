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
