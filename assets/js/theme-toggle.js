(function () {
  var STORAGE_KEY = 'debuger-theme';
  var DARK  = 'dark';
  var LIGHT = 'light';

  function getStored() {
    try { return localStorage.getItem(STORAGE_KEY) || DARK; } catch (e) { return DARK; }
  }

  function applyTheme(theme) {
    var link   = document.getElementById('dark-theme-css');
    var icon   = document.getElementById('theme-icon');
    var toggle = document.getElementById('theme-toggle');

    if (!link) return;

    if (theme === DARK) {
      link.disabled = false;
      if (icon)   { icon.className = 'fas fa-moon'; }
      if (toggle) {
        toggle.classList.remove('is-light');
        toggle.classList.add('is-dark');
        toggle.title = 'Switch to light theme';
      }
    } else {
      link.disabled = true;
      if (icon)   { icon.className = 'fas fa-sun'; }
      if (toggle) {
        toggle.classList.remove('is-dark');
        toggle.classList.add('is-light');
        toggle.title = 'Switch to dark theme';
      }
    }

    try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) {}
  }

  function toggle() {
    applyTheme(getStored() === DARK ? LIGHT : DARK);
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyTheme(getStored());
    var btn = document.getElementById('theme-toggle');
    if (btn) btn.addEventListener('click', toggle);
  });
})();
