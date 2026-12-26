(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  const label = document.getElementById('theme-text');
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

  const isDark = () => root.dataset.theme
    ? root.dataset.theme === 'dark'
    : systemTheme.matches;

  function updateLabel() {
    const dark = isDark();
    button.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
    label.textContent = dark ? 'Светлая' : 'Тёмная';
  }

  button.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('ik-portal:theme:v1', theme);
    } catch {
      // При отключённом хранилище выбранная тема действует до перезагрузки.
    }
    updateLabel();
  });

  if (systemTheme.addEventListener) systemTheme.addEventListener('change', updateLabel);
  else systemTheme.addListener(updateLabel);
  updateLabel();
  button.hidden = false;
})();
