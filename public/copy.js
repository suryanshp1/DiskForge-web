(function () {
  function attachCopyHandlers() {
    var buttons = document.querySelectorAll('[data-copy]');
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      if (btn.getAttribute('data-bound') === 'true') continue;
      btn.setAttribute('data-bound', 'true');
      btn.addEventListener('click', function () {
        var el = this;
        var text = el.getAttribute('data-copy') || '';
        if (!text || !navigator.clipboard) return;
        navigator.clipboard.writeText(text).then(
          function () {
            var orig = el.textContent;
            el.textContent = 'Copied';
            el.setAttribute('data-copied', 'true');
            window.setTimeout(function () {
              el.textContent = orig;
              el.removeAttribute('data-copied');
            }, 1600);
          },
          function () {
            el.textContent = 'Select';
          }
        );
      });
    }
  }

  function attachHeaderScrollState() {
    var header = document.getElementById('site-header');
    if (!header) return;
    function sync() {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  function init() {
    attachCopyHandlers();
    attachHeaderScrollState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();