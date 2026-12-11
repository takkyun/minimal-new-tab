const SETTINGS_DEFAULTS = { showClock: true, showBookmarks: true, theme: 'system' };

function loadSettings() {
  return chrome.storage.sync.get(SETTINGS_DEFAULTS);
}

// The new tab page reads this copy synchronously before its first paint (see theme.js).
// Both the new tab and the options page write it, so a tab opened right after the theme is
// changed does not start in the previous theme.
const THEME_CACHE_KEY = 'theme';

function cacheTheme(theme) {
  localStorage.setItem(THEME_CACHE_KEY, theme);
}
