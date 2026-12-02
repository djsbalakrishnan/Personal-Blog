(function () {
  'use strict';

  /* ---------- theme toggle ---------- */
  var root = document.documentElement;
  var btn = document.getElementById('themeBtn');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set) return set;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  if (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    // Leaving phone width: drop the open state so it isn't stuck on return.
    window.matchMedia('(max-width: 760px)').addEventListener('change', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });

    // Tapping a link closes the menu.
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- memento mori ----------
     The grid is rendered at build time, so the page is correct without JS.
     This re-checks it against today's date and corrects any drift. */
  var mm = document.getElementById('mm');
  if (mm) {
    var birth = new Date(mm.dataset.birth + 'T00:00:00');
    var cols = parseInt(mm.dataset.cols, 10);
    var rows = parseInt(mm.dataset.rows, 10);
    var total = cols * rows;
    var lived = Math.floor((Date.now() - birth.getTime()) / 604800000);

    if (lived >= 0 && lived <= total) {
      var cells = mm.children;
      for (var p = 0; p < cells.length; p++) {
        // Grid fills row by row, so column = year and row = week within it.
        var chron = (p % cols) * rows + Math.floor(p / cols);
        var want = chron < lived ? 'lived' : (chron === lived ? 'now' : '');
        if (cells[p].className !== want) cells[p].className = want;
      }

      var wk = document.getElementById('mmWeek');
      var pc = document.getElementById('mmPct');
      if (wk) wk.textContent = lived.toLocaleString('en-IN');
      if (pc) pc.textContent = ((lived / total) * 100).toFixed(1);
    }
  }
})();
