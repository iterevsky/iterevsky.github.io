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

  // Запомним карточку только в этой записи истории. Переход выполняет браузер.
  const projects = document.getElementById('projects');
  projects.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey) return;
    const card = event.target.closest('a[href]');
    if (card && !card.target) {
      history.replaceState({ ...history.state, ikCard: card.href }, '');
    }
  });

  window.addEventListener('pageshow', event => {
    const href = history.state?.ikCard;
    if (!href) return;
    if (!event.persisted && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') return;
    const card = Array.from(projects.querySelectorAll('a')).find(link => link.href === href);
    // Браузер может сначала вернуть фокус к якорю #projects.
    requestAnimationFrame(() => {
      if (document.activeElement === document.body || document.activeElement === projects) {
        card?.focus({ preventScroll: true });
      }
    });
  });
})();
