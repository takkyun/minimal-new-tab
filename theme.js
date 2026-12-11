// chrome.storage can only be read asynchronously, so a page waiting for it would paint once
// in the system's colors and then switch. A copy of the theme kept in localStorage is read
// synchronously before the body is parsed, so the first paint already uses the chosen colors.
const THEME_CACHE_KEY = 'theme';

function applyTheme(theme) {
  const root = document.documentElement;
  if (theme === 'light' || theme === 'dark') {
    root.dataset.theme = theme;
  } else {
    delete root.dataset.theme;
  }
}

applyTheme(localStorage.getItem(THEME_CACHE_KEY));
