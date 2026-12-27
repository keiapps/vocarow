export const THEME_STORAGE_KEY = 'vocarow:theme';

/**
 * Runs in the document head before the first paint, so that the page does not flash in the wrong theme.
 * Follows the device until a theme is chosen, and stays in sync with other tabs.
 */
export const THEME_SCRIPT = `(() => {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    let theme = null;
    try {
      theme = localStorage.getItem('${THEME_STORAGE_KEY}');
    } catch {}
    const isDark = theme === 'dark' || (theme !== 'light' && media.matches);
    document.documentElement.classList.toggle('dark', isDark);
  };
  apply();
  media.addEventListener('change', apply);
  window.addEventListener('storage', apply);
})();`;

export const toggleTheme = () => {
  const isDark = document.documentElement.classList.toggle('dark');

  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch {
    // Storage can be blocked, and then the theme lasts until the page is reloaded
  }
};
